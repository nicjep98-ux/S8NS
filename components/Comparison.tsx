import { BASE_PRICE, SERVINGS_PER_TUB, CAFFEINE_MG_PER_SERVING } from '@/lib/shop'
export default function Comparison() {
  const prePricePer = BASE_PRICE / SERVINGS_PER_TUB
  const energyDrinkPrice = 2000
  const rows = [
    { label: 'Pris pr. træning', pre: `${(prePricePer/100).toFixed(2)} kr`, other: `${(energyDrinkPrice/100).toFixed(2)} kr` },
    { label: 'Koffein pr. dosis', pre: `${CAFFEINE_MG_PER_SERVING} mg`, other: '160 mg' },
    { label: 'Sukker', pre: '0 g', other: '~27 g' },
  ]
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl md:text-3xl font-bold mb-4">Sammenlign pr. træning</h2>
      <div className="rounded-2xl border border-zinc-800 overflow-hidden">
        <div className="grid grid-cols-3 text-sm bg-zinc-950/40">
          <div className="p-3 text-zinc-400">&nbsp;</div>
          <div className="p-3 font-semibold">S8N’S PRE</div>
          <div className="p-3 font-semibold">Energi-drik</div>
        </div>
        {rows.map((r) => (
          <div key={r.label} className="grid grid-cols-3 text-sm border-t border-zinc-900">
            <div className="p-3 text-zinc-400">{r.label}</div>
            <div className="p-3">{r.pre}</div>
            <div className="p-3">{r.other}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
