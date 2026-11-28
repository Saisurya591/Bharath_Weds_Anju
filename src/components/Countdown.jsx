import { useState, useEffect } from 'react'

const WEDDING_DATE = new Date('2026-12-18T23:08:00Z') // 19 Dec 2026, 04:38 AM IST

function getTimeLeft() {
  const now = new Date()
  const diff = WEDDING_DATE - now
  if (diff <= 0) return null
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(getTimeLeft())
    }, 1000)
    return () => clearInterval(id)
  }, [])

  if (!timeLeft) {
    return (
      <div className="countdown countdown--done">
        <span className="countdown__celebration">🎊 Wedding celebrations are underway! 🎊</span>
      </div>
    )
  }

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ]

  return (
    <div className="countdown">
      {units.map((u, i) => (
        <div className="countdown__box" key={u.label}>
          {i > 0 && <span className="countdown__sep" aria-hidden="true">:</span>}
          <span className="countdown__value">{String(u.value).padStart(2, '0')}</span>
          <span className="countdown__label">{u.label}</span>
        </div>
      ))}
    </div>
  )
}
