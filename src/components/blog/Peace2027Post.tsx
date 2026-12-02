import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { AmenButton } from '@/components/blog/AmenButton'
import type { PeacePost } from '@/lib/peace-2027-posts'

export function Peace2027Post({ post }: { post: PeacePost }) {
  return (
    <article className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <Link href="/blogs" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-grm-primary transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blogs
        </Link>
      </div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl ring-1 ring-black/5 bg-[#213c3b]">
          <Image src={post.imagePath} alt={`${post.month} 2027 ${post.title.split(': ')[1]} theme banner`} fill className="object-contain" sizes="(max-width: 1024px) 100vw, 960px" priority />
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <header className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-grm-primary mb-3">{post.month} 2027 · Our Year of Peace</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight tracking-tight">{post.title.split(': ')[1]}</h1>
          <p className="mt-4 text-xl text-gray-600 leading-relaxed">{post.subtitle}</p>
          <p className="mt-4 text-sm font-semibold text-amber-800">Scripture: {post.scripture}</p>
        </header>
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-2xl font-bold text-gray-900 mt-16 mb-6">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph} className="text-gray-600 leading-relaxed mb-5">{paragraph}</p>)}
          </section>
        ))}
        <section className="mt-14 border-l-4 border-amber-500 pl-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Reflect</h2>
          <p className="text-gray-600 leading-relaxed">{post.reflection}</p>
        </section>
        <section className="mt-10">
          <h2 className="text-xl font-bold text-gray-900 mb-3">A Prayer for This Month</h2>
          <p className="text-gray-600 leading-relaxed">{post.prayer}</p>
        </section>
        <AmenButton slug={post.slug} />
        <div className="mt-12 pt-8 border-t border-gray-200 text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Join Us in This Season</h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">Whether you are just starting your journey or looking for a place to grow, we invite you to be part of what God is doing at GRM.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-grm-primary hover:bg-grm-secondary transition-colors">Plan Your Visit</Link>
            <Link href="/live" className="inline-flex items-center justify-center px-6 py-3 border-2 border-grm-primary text-base font-medium rounded-md text-grm-primary bg-white hover:bg-grm-blue-50 transition-colors">Watch Online</Link>
          </div>
        </div>
      </div>
    </article>
  )
}
