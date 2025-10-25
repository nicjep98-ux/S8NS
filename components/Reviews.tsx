export default function Reviews() {
  const data=[{name:'Mikkel',text:'Fokus uden crash.',stars:5},{name:'Sofie',text:'Smagen er ren, effekten tydelig.',stars:5},{name:'Jonas',text:'Gør præcis hvad den skal.',stars:4}]
  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">Anmeldelser</h2>
      <div className="grid md:grid-cols-3 gap-4">{data.map((r)=>(
        <div key={r.name} className="rounded-2xl border border-zinc-800 p-4">
          <div className="text-yellow-400" aria-label={`${r.stars} stjerner`}>{'★'.repeat(r.stars)}{'☆'.repeat(5-r.stars)}</div>
          <p className="mt-2 text-zinc-300">“{r.text}”</p>
          <div className="mt-3 text-sm text-zinc-400">{r.name}</div>
        </div>
      ))}</div>
    </section>
  )
}
