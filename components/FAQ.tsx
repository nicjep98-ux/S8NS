export const FAQ_ITEMS=[
  { q:'Hvor mange doser er der?', a:'30 doser pr. bøtte (12 g per dosis).' },
  { q:'Nettovægt?', a:'360 g pr. bøtte.' },
  { q:'Koffein-indhold?', a:'Højt koffeinindhold: 320 mg pr. servering.' },
  { q:'Holdbarhed?', a:'Bedst før: 730 dage fra produktion (se label).' },
  { q:'Hvornår tager jeg S8N’S PRE?', a:'30–45 min før træning for optimal effekt.' },
  { q:'Kan jeg kombinere med kaffe?', a:'Vi anbefaler ikke ekstra koffein oveni. Hold dig til dosen.' },
  { q:'Retur?', a:'30 dages returret (uåbnet).' },
]
export default function FAQ(){
  return (<section id="faq" className="max-w-6xl mx-auto px-4 py-12">
    <h2 className="text-2xl md:text-3xl font-bold mb-6">FAQ</h2>
    <div className="grid gap-3">{FAQ_ITEMS.map((it)=>(
      <details key={it.q} className="rounded-2xl border border-zinc-800 p-4">
        <summary className="cursor-pointer font-medium">{it.q}</summary>
        <div className="pt-2 text-zinc-300 text-sm">{it.a}</div>
      </details>
    ))}</div>
  </section>)
}
