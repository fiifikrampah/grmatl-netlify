import type { ReactNode } from 'react'

/** One stop on a timeline: numbered dot on the rail, a short label, then the card. */
export default function Step({ n, label, last, muted, children }: { n: number | string; label: string; last?: boolean; muted?: boolean; children: ReactNode }) {
  return (
    <li className={`ps-tl-step${last ? ' is-last' : ''}${muted ? ' is-muted' : ''}`}>
      <span className="ps-tl-dot" aria-hidden="true">{n}</span>
      <div className="ps-tl-body">
        <p className="ps-tl-label"><span className="sr-only">Step {n}: </span>{label}</p>
        {children}
      </div>
    </li>
  )
}
