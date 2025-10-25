import Image from 'next/image'
import DeliveryCountdown from '@/components/DeliveryCountdown'
import { CAFFEINE_MG_PER_SERVING, SERVINGS_PER_TUB, NET_WEIGHT_GRAMS } from '@/lib/shop'
const BLUR='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+P///wAIAQOdp1kntwAAAABJRU5ErkJggg=='
export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-zinc-900">
      <div className="max-w-6xl mx-auto px-4 py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">S8N’S PRE<span className="block text-red-600">Intenst sammensat. Defy The Expected.</span></h1>
          <ul className="mt-6 text-zinc-300 space-y-2 list-disc list-inside">
            <li>{CAFFEINE_MG_PER_SERVING} mg koffein pr. servering</li>
            <li>{SERVINGS_PER_TUB} doser · Nettovægt {NET_WEIGHT_GRAMS} g</li>
            <li>Hurtig levering · 30 dages retur</li>
          </ul>
          <div className="mt-3"><DeliveryCountdown /></div>
          <div className="mt-8 flex gap-3">
            <a href="#plans" className="rounded-xl border border-red-700 px-5 py-3 hover:bg-red-700/20">Vælg mængde</a>
            <a href="#ingredients" className="rounded-xl border border-zinc-700 px-5 py-3 hover:bg-zinc-800">Ingredienser</a>
          </div>
        </div>
        <div className="rounded-2xl border border-zinc-800 aspect-square grid place-items-center">
          <Image src="/slogan.png" alt="S8N’S PRE" width={800} height={800} priority placeholder="blur" blurDataURL={BLUR} className="object-contain w-full h-full p-6" />
        </div>
      </div>
    </section>
  )
}
