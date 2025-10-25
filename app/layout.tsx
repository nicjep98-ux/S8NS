import './globals.css'
import { CartProvider } from '../components/cart/CartContext'
import CartSidebar from '../components/cart/CartSidebar'
import CartNotification from '../components/cart/CartNotification'
import Tracking from '../components/Tracking'
import AgeGate from '../components/AgeGate'
import FreeShippingBar from '../components/FreeShippingBar'
import Header from '../components/Header'
import Footer from '../components/Footer'

export const metadata = {
  title: "S8N'S CORP – S8N'S PRE",
  description: "Intenst sammensat pre-workout. Defy The Expected.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="da">
      <body className="bg-black text-white antialiased selection:bg-red-600 selection:text-white flex flex-col min-h-screen">
        {/* Tracking scripts */}
        <Tracking />

        {/* AgeGate pop-up */}
        <AgeGate />

        {/* Cart context wrapper */}
        <CartProvider>
          {/* Header fast top */}
          <Header />

          {/* Free Shipping bar under header */}
          <div className="sticky top-[60px] z-40">
            <FreeShippingBar />
          </div>

          {/* Main page content */}
          <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8">
            {children}
          </main>

          {/* Footer bottom */}
          <Footer />

          {/* Cart (hidden until toggle) */}
          <CartSidebar />

          {/* Cart notification when adding item */}
          <CartNotification />
        </CartProvider>
      </body>
    </html>
  )
}
