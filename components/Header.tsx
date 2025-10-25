'use client'
import Link from 'next/link'
import { useCart } from '@/components/cart/CartContext'
export default function Header() {
  const { toggleSidebar, totalQuantity } = useCart()
  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur border-b border-red-700/50">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-red-600 font-extrabold text-xl tracking-wide">S8N’S</Link>
        <ul className="hidden md:flex items-center gap-6 text-sm uppercase">
          <li><Link href="/" className="hover:text-red-500">S8N’S PRE</Link></li>
          <li><Link href="/shop" className="hover:text-red-500">Shop</Link></li>
          <li><Link href="/about" className="hover:text-red-500">Om os</Link></li>
          <li><Link href="/contact" className="hover:text-red-500">Kontakt</Link></li>
        </ul>
        <button onClick={toggleSidebar} className="relative rounded-xl border border-red-700 px-3 py-1.5 hover:bg-red-700/20">
          Kurv {totalQuantity > 0 && <span className="ml-2 text-xs bg-red-700 px-2 py-0.5 rounded-full">{totalQuantity}</span>}
        </button>
      </nav>
    </header>
  )
}
