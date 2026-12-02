"use client"

import { usePathname } from 'next/navigation'
import Header from './Header'
import Footer from './Footer'

export default function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAdminRoute = pathname?.startsWith('/admin')
  const isThankYou = pathname === '/thank-you'
  const isConnectRoute = pathname?.startsWith('/connect')
  const isStudyRoute = /^\/bible-study\/2027(\/|$)/.test(pathname ?? '')

  if (isAdminRoute || isThankYou || isConnectRoute || isStudyRoute) {
    // Admin, thank-you, connect (QR landing) and the hidden 2027 Bible study pages have no header/footer
    return <>{children}</>
  }

  // Public routes - show header and footer
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-0">
        {children}
      </main>
      <Footer />
    </div>
  )
}
