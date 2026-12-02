const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const Module = require('node:module')
const ts = require('typescript')

// Load the same TypeScript modules used by the server without a separate test dependency.
const resolveFilename = Module._resolveFilename
Module._resolveFilename = function (request, parent, ...options) {
  if (request.startsWith('@/')) request = path.join(process.cwd(), 'src', request.slice(2))
  return resolveFilename.call(this, request, parent, ...options)
}
require.extensions['.ts'] = function (module, filename) {
  const source = fs.readFileSync(filename, 'utf8')
  const result = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } })
  module._compile(result.outputText, filename)
}

const { blogPosts, getPublishedBlogPostBySlug, getPublishedBlogPosts, isBlogPostPublished } = require('../src/lib/blogs.config.ts')
const { peace2027Posts } = require('../src/lib/peace-2027-posts.ts')

test('each 2027 article and its approved flyer are registered once', () => {
  assert.equal(peace2027Posts.length, 12)
  assert.equal(new Set(blogPosts.map((post) => post.slug)).size, blogPosts.length)
  peace2027Posts.forEach((post, index) => {
    assert.equal(post.date, `2027-${String(index + 1).padStart(2, '0')}-01`)
    assert.ok(fs.existsSync(path.join(process.cwd(), 'public', post.imagePath)))
  })
})

test('each article becomes available at midnight in Atlanta, including daylight saving time', () => {
  const utcHours = [5, 5, 5, 4, 4, 4, 4, 4, 4, 4, 4, 5]
  peace2027Posts.forEach((post, index) => {
    const at = new Date(Date.UTC(2027, index, 1, utcHours[index]))
    const before = new Date(at.getTime() - 1)
    assert.equal(isBlogPostPublished(post, before), false, `${post.slug} before midnight`)
    assert.equal(isBlogPostPublished(post, at), true, `${post.slug} at midnight`)
    assert.equal(getPublishedBlogPostBySlug(post.slug, before), undefined)
    assert.equal(getPublishedBlogPostBySlug(post.slug, at)?.slug, post.slug)
    assert.equal(getPublishedBlogPosts(before).filter((item) => item.date.startsWith('2027-')).length, index)
    assert.equal(getPublishedBlogPosts(at).filter((item) => item.date.startsWith('2027-')).length, index + 1)
  })
})

test('past posts remain visible and manually unpublished posts remain hidden', () => {
  const now = new Date('2028-01-01T12:00:00Z')
  assert.ok(getPublishedBlogPostBySlug('december-2026-legacy', now))
  assert.equal(isBlogPostPublished({ ...peace2027Posts[0], published: false }, now), false)
  assert.equal(getPublishedBlogPosts(now).filter((post) => post.date.startsWith('2027-')).length, 12)
})
