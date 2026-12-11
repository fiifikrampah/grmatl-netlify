export interface Query {
  bind(...values: unknown[]): Query
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>
  first<T = Record<string, unknown>>(): Promise<T | null>
  run(): Promise<unknown>
}
export interface Database {
  prepare(sql: string): Query
  batch<T = Record<string, unknown>>(queries: Query[]): Promise<{ results: T[] }[]>
}

export async function getD1(): Promise<Database | null> {
  if (process.env.DATA_BACKEND !== 'd1') return null
  const { env } = await import(/* webpackIgnore: true */ 'cloudflare:workers')
  if (!env.DB) throw new Error('Database binding is missing')
  return env.DB
}

export function decodeJsonRows<T extends Record<string, unknown>>(rows: T[], field: string): T[] {
  return rows.map(row => ({ ...row, [field]: typeof row[field] === 'string' ? JSON.parse(row[field] as string) : row[field] }))
}
