import type { Metadata } from 'next'
import MembershipForm from './MembershipForm'

export const metadata: Metadata = {
  title: 'Membership | Great Redemption Ministries',
  description: 'Membership form for Great Redemption Ministries.',
  robots: { index: false, follow: false },
}

export default function MemberPage() {
  return <main className="min-h-screen bg-[#f5f7fa] pb-20 text-[#142b45]">
    <div className="bg-[#102e50] px-5 pb-24 pt-32 sm:px-8 sm:pb-28 sm:pt-40">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#b8d1ee]">Great Redemption Ministries · Atlanta</p>
        <h1 className="mt-5 font-[family-name:var(--font-fraunces)] text-4xl leading-tight text-white sm:text-5xl">There’s a place for you here.</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[#d9e6f3]">We’re grateful you’re interested in becoming part of our church family. Tell us a little about yourself and how you’d like to serve.</p>
      </div>
    </div>
    <div className="relative mx-auto -mt-14 max-w-4xl px-4 sm:px-8"><MembershipForm /></div>
  </main>
}
