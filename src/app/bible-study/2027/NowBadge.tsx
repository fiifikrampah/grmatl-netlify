'use client'

import { useEffect, useState } from 'react'

/** "This week" / "This month" on the card for today's date (2027 only). Weeks: days 1–7, 8–14, 15–21, 22–28. */
export default function NowBadge({ month, week }: { month: number; week?: number }) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const now = new Date()
    setOn(now.getFullYear() === 2027 && now.getMonth() === month && (week === undefined || Math.ceil(now.getDate() / 7) === week))
  }, [month, week])
  return on ? <span className="ps-now-badge">{week === undefined ? 'This month' : 'This week'}</span> : null
}
