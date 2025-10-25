'use client'
import React, { useState, useEffect } from 'react'

export default function AgeGate() {
  const [visible, setVisible] = useState(false)
  const [fadingOut, setFadingOut] = useState(false)

  useEffect(() => {
    // Altid vis ved sidenåbning
    setTimeout(() => setVisible(true), 150)
  }, [])

  const handleConfirm = () => {
    setFadingOut(true)
    setTimeout(() => setVisible(false), 400) // Fade ud på 0,4s
  }

  const handleDeny = () => {
    window.location.href = 'https://google.com' // Sender under-18 væk
  }

  if (!visible) return null

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center
      bg-black bg-opacity-95 text-white transition-opacity duration-500
      ${fadingOut ? 'opacity-0' : 'opacity-100'}`}
    >
      <h1 className="text-5xl font-extrabold mb-3 tracking-wider">
        VELKOMMEN TIL S8N’S
      </h1>
      <p className="text-lg text-zinc-400 mb-10">
        Du skal være 18 år eller ældre for at fortsætte
      </p>

      <div className="flex gap-6">
        <button
          onClick={handleConfirm}
          className="bg-red-600 hover:bg-red-500 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-transform hover:scale-105"
        >
          Jeg er over 18
        </button>
        <button
          onClick={handleDeny}
          className="bg-zinc-700 hover:bg-zinc-600 text-white px-8 py-3 rounded-lg text-lg transition-transform hover:scale-105"
        >
          Jeg er under 18
        </button>
      </div>

      {/* Branding tagline */}
      <p className="absolute bottom-8 text-sm text-zinc-600 tracking-widest">
        POWER IS EARNED — NOT GIVEN
      </p>
    </div>
  )
}
