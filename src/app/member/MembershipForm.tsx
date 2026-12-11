'use client'

import { useState, type FormEvent } from 'react'
import { MINISTRIES } from '@/lib/membership'

const input = 'mt-2 w-full min-h-12 rounded-lg border border-[#c8d4df] bg-white px-4 py-3 text-base text-[#142b45] outline-none transition focus:border-[#1B5299] focus:ring-2 focus:ring-[#1B5299]/20'
const label = 'block text-sm font-semibold text-[#1c3854]'

export default function MembershipForm() {
  const [baptized, setBaptized] = useState('')
  const [ministryCount, setMinistryCount] = useState(0)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [complete, setComplete] = useState(false)
  const [memberId, setMemberId] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!ministryCount) { setError('Please select at least one ministry where you would like to serve.'); return }
    setError(''); setBusy(true)
    const form = new FormData(event.currentTarget)
    const data = { ...Object.fromEntries(form.entries()), ministries: form.getAll('ministries') }
    try {
      const response = await fetch('/api/membership', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      const body = await response.json()
      if (!response.ok) throw new Error(body.error || 'Please try again.')
      setMemberId(body.member_id || ''); setComplete(true); window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) { setError(err instanceof Error ? err.message : 'Please try again.') }
    finally { setBusy(false) }
  }

  if (complete) return <div role="status" className="rounded-2xl border border-[#dce5ee] bg-white px-6 py-14 text-center shadow-xl sm:p-16"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B5299]">Form received</p><h2 className="mt-4 font-[family-name:var(--font-fraunces)] text-3xl">Thank you for sharing with us.</h2><p className="mx-auto mt-4 max-w-md leading-7 text-[#536779]">We’ve received your membership form and look forward to connecting with you.</p>{memberId && <div className="mx-auto mt-7 max-w-xs rounded-xl border border-[#dce5ee] bg-[#f5f9fd] px-5 py-4"><p className="text-xs font-semibold uppercase tracking-wider text-[#536779]">Your member ID</p><p className="mt-1 text-2xl font-bold tabular-nums text-[#1B5299]">{memberId}</p></div>}</div>

  return <form onSubmit={submit} className="rounded-2xl border border-[#dce5ee] bg-white p-6 shadow-[0_18px_60px_rgba(16,46,80,0.09)] sm:p-10" aria-busy={busy}>
    <div className="mb-8 border-b border-[#e5ebf1] pb-7"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1B5299]">Membership form</p><h2 className="mt-2 font-[family-name:var(--font-fraunces)] text-3xl">Let’s get to know you</h2><p className="mt-3 text-sm leading-6 text-[#586d80]">Fields marked * are required.</p></div>
    <fieldset><legend className="text-lg font-bold">Your information</legend><div className="mt-5 grid gap-5 sm:grid-cols-2">
      <label className={label}>First &amp; last name *<input className={input} name="full_name" autoComplete="name" required maxLength={200} /></label>
      <label className={label}>Cell phone *<input className={input} name="cell_phone" type="tel" autoComplete="tel" required maxLength={50} /></label>
      <label className={label}>Date of birth *<input className={input} name="date_of_birth" type="date" required /></label>
      <label className={label}>Hometown &amp; country *<input className={input} name="hometown_country" required maxLength={200} /></label>
      <label className={`${label} sm:col-span-2`}>Address *<input className={input} name="address" autoComplete="street-address" required maxLength={300} /></label>
    </div></fieldset>
    <fieldset className="mt-10 border-t border-[#e5ebf1] pt-8"><legend className="sr-only">Family information</legend><h3 className="text-lg font-bold">Family information</h3><p className="mt-1 text-sm text-[#586d80]">These fields are optional.</p><div className="mt-5 grid gap-5 sm:grid-cols-2">
      <label className={label}>Spouse’s name <span className="font-normal text-[#66788a]">(if married)</span><input className={input} name="spouse_name" maxLength={200} /></label>
      <label className={label}>Name(s) of children<input className={input} name="children_names" maxLength={500} /></label>
      <label className={`${label} sm:col-span-2`}>Parent(s) names<input className={input} name="parents_names" maxLength={500} /></label>
    </div></fieldset>
    <fieldset className="mt-10 border-t border-[#e5ebf1] pt-8"><legend className="sr-only">Ministry interests</legend><h3 className="text-lg font-bold">Where would you like to serve? *</h3><p className="mt-1 text-sm text-[#586d80]">Select all that apply.</p><div className="mt-5 grid gap-2 sm:grid-cols-2">{MINISTRIES.map((ministry) => <label key={ministry} className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#e1e8ef] px-3 py-3 text-sm leading-5 hover:bg-[#f5f9fd]"><input type="checkbox" name="ministries" value={ministry} className="mt-0.5 h-4 w-4 accent-[#1B5299]" onChange={event => setMinistryCount(count => count + (event.target.checked ? 1 : -1))} /><span>{ministry}</span></label>)}</div></fieldset>
    <fieldset className="mt-10 border-t border-[#e5ebf1] pt-8"><legend className="sr-only">Baptism</legend><h3 className="text-lg font-bold">Have you been baptized? *</h3><div className="mt-4 flex gap-6">{['Yes', 'No'].map(option => <label key={option} className="flex items-center gap-2 text-sm"><input type="radio" name="baptized" value={option} required checked={baptized === option} onChange={() => setBaptized(option)} className="h-4 w-4 accent-[#1B5299]" />{option}</label>)}</div>{baptized === 'Yes' && <label className={`${label} mt-5 max-w-sm`}>When were you baptized? <span className="font-normal text-[#66788a]">(optional)</span><input className={input} type="date" name="baptism_date" /></label>}</fieldset>
    {error && <p role="alert" className="mt-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
    <div className="mt-10 border-t border-[#e5ebf1] pt-7"><button disabled={busy} className="min-h-12 w-full rounded-lg bg-[#1B5299] px-7 py-3 font-semibold text-white transition hover:bg-[#123e73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5299] disabled:opacity-60 sm:w-auto">{busy ? 'Submitting…' : 'Submit membership form'}</button></div>
  </form>
}
