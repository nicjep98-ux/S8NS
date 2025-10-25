'use client'
import React, { useEffect, useState } from 'react'
import { useCart } from './cart/CartContext'

const FREE_SHIPPING_THRESHOLD = 599

export default function FreeShippingBar() {
  const { totalAmount } = useCart()
  const [progress, setProgress] = useState(0)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const percentage = Math.min((totalAmount / FREE_SHIPPING_THRESHOLD) * 100, 100)
    setProgress(percentage)

    if (totalAmount >= FREE_SHIPPING_THRESHOLD) {
      setMessage('🎉 Du har opnået GRATIS FRAGT!')
    } else {
      const remaining = FREE_SHIPPING_THRESHOLD - totalAmount
      setMessage(
        `Mangler ${remaining.toLocaleString('da-DK')} kr for gratis fragt`
      )
    }
  }, [totalAmount])

  return (
    <div className="fixed top-0 left-0 w-full z-50">
      {/* Baggrundsbar med glød */}
      <div className="relative bg-black text-center py-2 text-sm font-semibold tracking-wide shadow-md overflow-hidden">
        {/* Glødende energi-effekt */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-red-700 to-red-600 opacity-30 blur-2xl animate-pulse-glow"></div>

        {/* Tekst ovenpå gløden */}
        <span className="relative z-10 text-white drop-shadow-[0_0_4px_rgba(255,0,0,0.7)]">
          {message}
        </span>
      </div>

      {/* Progressbar */}
      <div className="h-1 bg-zinc-900 w-full">
        <div
          className={`h-1 transition-all duration-700 ease-out ${
            totalAmount >= FREE_SHIPPING_THRESHOLD
              ? 'bg-green-500'
              : 'bg-red-600'
          } shadow-[0_0_10px_2px_rgba(255,0,0,0.7)]`}
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  )
}
