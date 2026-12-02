/** Drawn arrow for study links (one stroke weight across the study pages). */
export default function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className={`ps-arrow${back ? ' is-back' : ''}`} aria-hidden="true" focusable="false">
      <path d={back ? 'M13 8H3m4-4L3 8l4 4' : 'M3 8h10M9 4l4 4-4 4'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )
}
