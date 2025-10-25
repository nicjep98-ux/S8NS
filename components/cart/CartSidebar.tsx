'use client'
import React, { useEffect } from 'react'
import { useCart } from './CartContext'

export default function CartSidebar() {
  const { isOpen, toggleSidebar, cartItems, totalAmount } = useCart()

  // Sikrer stabilitet, selvom cartItems ikke er initialiseret endnu
  const safeItems = cartItems || []

  useEffect(() => {
    // Stop body-scroll når kurven er åben
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
  }, [isOpen])

  return (
    <>
      {/* Mørk baggrund der lukker sidebar ved klik */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 z-40"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Selve sidebar */}
      <aside
        className={`fixed top-0 right-0 h-full w-[340px] bg-zinc-950 text-white shadow-2xl border-l border-red-800 z-50 transform transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
          <h2 className="text-lg font-semibold tracking-wide">Kurv</h2>
          <button
            onClick={toggleSidebar}
            className="text-zinc-400 hover:text-red-500 transition-colors text-lg"
          >
            ✕
          </button>
        </div>

        {/* Indhold */}
        <div className="p-4 flex flex-col gap-4 overflow-y-auto h-[calc(100%-150px)]">
          {safeItems.length === 0 ? (
            <p className="text-zinc-400 text-sm text-center mt-10">
              Kurven er tom
            </p>
          ) : (
            safeItems.map((item, i) => (
              <div
                key={i}
                className="border border-zinc-800 rounded-xl p-3 flex justify-between items-center hover:border-red-800 transition-all"
              >
                <div>
                  <p className="text-sm font-semibold">{item.name}</p>
                  {item.flavor && (
                    <p className="text-xs text-zinc-400">{item.flavor}</p>
                  )}
                  <p className="text-xs text-zinc-400">
                    {item.quantity} stk
                  </p>
                </div>
                <p className="text-red-500 font-semibold">
                  {item.price
                    ? item.price.toLocaleString('da-DK')
                    : '0'}
                  kr
                </p>
              </div>
            ))
          )}
        </div>

        {/* Total og knap */}
        <div className="absolute bottom-0 left-0 w-full border-t border-zinc-800 p-4 bg-zinc-950">
          <div className="flex justify-between text-sm mb-3">
            <span>Total</span>
            <span>{(totalAmount || 0).toLocaleString('da-DK')} kr</span>
          </div>
          <button
            className="w-full bg-red-600 hover:bg-red-700 py-2 rounded-xl font-semibold transition-all duration-300"
            onClick={toggleSidebar}
          >
            Gå til kurv
          </button>
        </div>
      </aside>
    </>
  )
}
