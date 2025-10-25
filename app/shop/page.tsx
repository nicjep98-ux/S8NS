'use client'

import React from 'react'
import { useCart } from '@/components/cart/CartContext'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FreeShippingBar from '@/components/FreeShippingBar'

// Produkt-type
type Product = {
  id: string
  name: string
  price: number
  sku: string
  image: string
  flavor: string
}

export default function ShopPage() {
  const { addItem } = useCart()

  // Midlertidigt dummy-produkt
  const product: Product = {
    id: '001',
    name: "S8N'S PRE",
    price: 320,
    sku: 'S8NS-PRE-001',
    image: '/logo.jpg', // bruger dit nye logo som default
    flavor: 'Original',
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <Header />
      <FreeShippingBar />

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Produktbillede */}
          <img
            src={product.image}
            alt={product.name}
            className="w-full md:w-1/2 rounded-2xl border border-zinc-800 shadow-lg"
          />

          {/* Produktinfo */}
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              {product.name}
            </h1>
            <p className="text-zinc-400 text-lg mb-4">{product.flavor}</p>
            <p className="text-2xl font-semibold mb-6">{product.price} kr</p>

            <button
              onClick={() => addItem({ ...product, quantity: 1 })}
              className="bg-red-600 hover:bg-red-500 px-6 py-3 rounded-xl font-semibold transition"
            >
              Læg i kurv
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
