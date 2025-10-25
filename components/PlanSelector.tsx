'use client'
import React, { useState } from 'react'
import { useCart } from './cart/CartContext'

export default function PlanSelector() {
  const { addItem } = useCart()
  const [selected, setSelected] = useState<{ id: string; label: string; flavor: string } | null>(null)
  const [qty, setQty] = useState<number>(1)

  const products = [
    { id: '001', label: 'Original', flavor: 'Citrus' },
    { id: '002', label: 'Dark', flavor: 'Berry' },
  ]

  const handleAdd = () => {
    if (!selected) return
    addItem({
      id: `s8ns-pre-${selected.id}`,
      name: `S8N'S PRE ${selected.label}`,
      price: 320,
      sku: `S8NS-PRE-${selected.id}`,
      image: '/slogan.png',
      quantity: qty,
      flavor: selected.flavor,
    })
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        {products.map((p) => (
          <button
            key={p.id}
            onClick={() => setSelected(p)}
            className={`rounded-2xl border p-4 text-left transition ${
              selected?.id === p.id
                ? 'border-red-700 bg-zinc-900'
                : 'border-zinc-800 hover:border-zinc-700'
            }`}
          >
            <span className="block font-semibold">{p.label}</span>
            <span className="block text-sm text-zinc-400">{p.flavor}</span>
          </button>
        ))}
      </div>

      <button
        onClick={handleAdd}
        className="bg-red-600 hover:bg-red-500 text-white px-5 py-2 rounded-lg mt-3"
      >
        Læg i kurv
      </button>
    </div>
  )
}
