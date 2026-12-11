import { writeFile, chmod } from 'node:fs/promises'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.SUPABASE_SERVICE_ROLE_KEY
const output = process.argv[2]
if (!url || !key || !output) throw new Error('Set Supabase URL and service key, and pass a private output file path.')

const tables = {
  admin_users: ['id', 'email', 'created_at'],
  beat: ['id', 'created_at'],
  blog_amens: ['slug', 'count'],
  connect_submissions: ['id', 'form_type', 'submission_data', 'created_at'],
  event_responses: ['id', 'event_slug', 'response_data', 'created_at'],
  events: ['id', 'slug', 'title', 'subtitle', 'description', 'date_text', 'event_date', 'location', 'highlights', 'additional_sections', 'is_registration_open', 'form_fields', 'success_message', 'success_url', 'created_at', 'updated_at'],
}
const headers = { apikey: key, Authorization: `Bearer ${key}` }
const sqlValue = value => {
  if (value == null) return 'NULL'
  if (typeof value === 'boolean') return value ? '1' : '0'
  if (typeof value === 'number') return String(value)
  const text = typeof value === 'object' ? JSON.stringify(value) : String(value)
  if (text.includes('\0')) throw new Error('A source value contains a null byte; export stopped.')
  return `'${text.replaceAll("'", "''")}'`
}
const statements = ['PRAGMA foreign_keys = ON;']
for (const [table, columns] of Object.entries(tables)) {
  let count = 0
  for (let offset = 0; ; offset += 500) {
    const request = new URL(`/rest/v1/${table}`, url)
    request.searchParams.set('select', columns.join(','))
    request.searchParams.set('order', 'id')
    if (table === 'blog_amens') request.searchParams.set('order', 'slug')
    request.searchParams.set('offset', String(offset))
    request.searchParams.set('limit', '500')
    const response = await fetch(request, { headers })
    if (!response.ok) throw new Error(`Could not read ${table}: HTTP ${response.status}`)
    const rows = await response.json()
    for (const row of rows) statements.push(`INSERT INTO "${table}" (${columns.map(column => `"${column}"`).join(', ')}) VALUES (${columns.map(column => sqlValue(row[column])).join(', ')});`)
    count += rows.length
    if (rows.length < 500) break
  }
  console.log(`${table}: ${count} rows`)
}
await writeFile(output, statements.join('\n') + '\n', { mode: 0o600, flag: 'wx' })
await chmod(output, 0o600)
console.log('Export created. It contains private information; keep it out of the repository.')
