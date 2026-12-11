export const dynamic = 'force-dynamic'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-gradient-to-br from-grm-blue-50 via-white to-grm-blue-50">{children}</div>
}
