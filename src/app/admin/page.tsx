import { redirect } from 'next/navigation'
import { getAdminUser } from '@/lib/auth'
import AdminDashboard from '@/components/AdminDashboard'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  if (!await getAdminUser()) redirect('/admin/login')
  return <AdminDashboard />
}
