'use client'
import React, { createContext, useContext, useState } from 'react'

export interface Product {
  id: string
  name: string
  price: number
  sku: string
  image: string
  quantity: number
  flavor?: string
}

interface CartContextValue {
  items: Product[]
  addItem: (item: Product) => void
  removeItem: (id: string) => void
  clearCart: () => void
  totalQuantity: number
  totalAmount: number
  toggleSidebar: () => void
  sidebarOpen: boolean
}

const CartContext = createContext<CartContextValue | null>(null)

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [items, setItems] = useState<Product[]>([])
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const addItem = (item: Product) => {
    setItems(prev => {
      const existing = prev.find(p => p.id === item.id)
      if (existing) {
        return prev.map(p =>
          p.id === item.id
            ? { ...p, quantity: p.quantity + item.quantity }
            : p
        )
      }
      return [...prev, item]
    })
  }

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(p => p.id !== id))
  }

  const clearCart = () => setItems([])

  const toggleSidebar = () => setSidebarOpen(prev => !prev)

  const totalQuantity = items.reduce((acc, p) => acc + (p.quantity || 0), 0)
  const totalAmount = items.reduce(
    (acc, p) => acc + (p.price || 0) * (p.quantity || 0),
    0
  )

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        clearCart,
        totalQuantity,
        totalAmount,
        toggleSidebar,
        sidebarOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
