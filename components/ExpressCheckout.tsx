'use client'
import { track } from '@/lib/tracking'
export default function ExpressCheckout({ context }: { context: 'CTA' | 'CART' }) {
  function start(method: string) {
    track('begin_checkout', { method, context }); alert(`${method} – demo-knap (integration kan tilføjes)`)
  }
  return (
    <div className="grid grid-cols-3 gap-2 text-xs">
      <button onClick={() => start('ApplePay')} className="rounded-xl border border-zinc-700 py-2"> Pay</button>
      <button onClick={() => start('GooglePay')} className="rounded-xl border border-zinc-700 py-2">Google Pay</button>
      <button onClick={() => start('MobilePay')} className="rounded-xl border border-zinc-700 py-2">MobilePay</button>
    </div>
  )
}
