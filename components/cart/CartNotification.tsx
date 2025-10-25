'use client'
import { useEffect, useState } from 'react'
import { useCart } from './CartContext'

export default function CartNotification() {
  const { items } = useCart()
  const [latest, setLatest] = useState<any>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (items.length === 0) return
    const newest = items[items.length - 1]
    setLatest(newest)
    setVisible(true)
    const timeout = setTimeout(() => setVisible(false), 3000)
    return () => clearTimeout(timeout)
  }, [items])

  if (!latest || !visible) return null

  return (
    <div
      className="fixed right-4 bottom-6 bg-zinc-900 border border-zinc-700 rounded-xl p-4 text-white shadow-2xl w-80 
      animate-slide-in transition-all duration-500 z-50"
    >
      <div className="flex items-center gap-4">
        <img
          src={latest.image}
          alt={latest.name}
          className="w-14 h-14 rounded-lg object-cover border border-zinc-700"
        />
        <div className="flex-1">
          <p className="font-semibold text-sm">{latest.name}</p>
          <p className="text-xs text-zinc-400">
            {latest.quantity} stk — {latest.price} kr
          </p>
        </div>
      </div>
      <div className="mt-3 text-center">
        <span className="text-red-500 text-xs tracking-widest">
          ✅ Tilføjet til kurv
        </span>
      </div>
    </div>
  )
}
