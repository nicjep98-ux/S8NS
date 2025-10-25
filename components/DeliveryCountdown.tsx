'use client'
import { useEffect, useState } from 'react'
export default function DeliveryCountdown({ cutoffHour = 17 }: { cutoffHour?: number }) {
  const [text, setText] = useState('')
  useEffect(() => {
    const tick = () => {
      const now = new Date(); const cutoff = new Date(); cutoff.setHours(cutoffHour,0,0,0)
      if (now < cutoff) { const diff = +cutoff - +now; const h = Math.floor(diff/3_600_000); const m = Math.floor((diff/60_000)%60); setText(`Bestil inden ${cutoffHour}:00 → afsendes i dag (${h}t ${m}m)`) }
      else setText('Bestil nu → afsendes i morgen')
    }
    tick(); const id = setInterval(tick, 60000); return () => clearInterval(id)
  }, [cutoffHour])
  return <div className="text-xs text-zinc-400">{text}</div>
}
