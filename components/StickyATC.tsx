'use client'
import { useEffect, useState } from 'react'
import { useCart } from '@/components/cart/CartContext'
export default function StickyATC(){
  const { totalQuantity, toggleSidebar } = useCart()
  const [visible,setVisible]=useState(false)
  useEffect(()=>{ const h=()=>setVisible(window.scrollY>600); h(); window.addEventListener('scroll',h); return ()=>window.removeEventListener('scroll',h) },[])
  return (
    <div className={`fixed bottom-4 left-0 right-0 transition-all ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'}`}>
      <div className="max-w-3xl mx-auto px-4">
        <div className="rounded-2xl border border-red-700/60 bg-black/80 backdrop-blur flex items-center justify-between px-4 py-3">
          <div className="text-sm text-zinc-300">S8N’S PRE · <span className="text-white font-semibold">{totalQuantity}</span> i kurv</div>
          <button onClick={toggleSidebar} className="rounded-xl border border-red-700 px-4 py-2 hover:bg-red-700/20">Gå til kurv</button>
        </div>
      </div>
    </div>
  )
}
