'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { RESUME_KEY, type ResumePoint } from './ResumeLink'

/** Remembers the week opened on this device, for "Continue reading" on the landing page. */
export function SaveResume({ point }: { point: ResumePoint }) {
  useEffect(() => {
    try { localStorage.setItem(RESUME_KEY, JSON.stringify(point)) } catch { /* storage unavailable */ }
  }, [point])
  return null
}

/** Old one-page links (/q1#january-week-2) now open the page for that part of the guide. */
export function LegacyHash({ base, pages }: { base: string; pages: string[] }) {
  const router = useRouter()
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return
    if (pages.includes(id)) router.replace(`${base}/${id}`)
    else if (id.endsWith('-fifth-week') && pages.includes(id.replace(/-fifth-week$/, ''))) router.replace(`${base}/${id.replace(/-fifth-week$/, '')}#fifth-week`)
  }, [base, pages, router])
  return null
}
