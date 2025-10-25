export default function ReviewsSummary() {
  const dist={5:98,4:20,3:7,2:2,1:1} as const
  const total=Object.values(dist).reduce((s,n)=>s+n,0)
  const avg=((5*dist[5]+4*dist[4]+3*dist[3]+2*dist[2]+1*dist[1])/total).toFixed(1)
  const max=Math.max(...Object.values(dist))
  return (
    <section className="max-w-6xl mx-auto px-4">
      <div className="rounded-2xl border border-zinc-800 p-4 flex items-center gap-6">
        <div><div className="text-3xl font-bold">{avg}<span className="text-yellow-400 text-2xl">★</span></div><div className="text-sm text-zinc-400">{total} anmeldelser</div></div>
        <div className="flex-1 space-y-1">{[5,4,3,2,1].map((s)=>(
          <div key={s} className="flex items-center gap-2 text-sm">
            <div className="w-8 text-zinc-400">{s}★</div>
            <div className="flex-1 h-2 bg-zinc-900 rounded-full overflow-hidden">
              <div className="h-full bg-yellow-400" style={{ width: `${(dist[s as 1|2|3|4|5]/max)*100}%` }} />
            </div>
            <div className="w-10 text-right text-zinc-400">{dist[s as 1|2|3|4|5]}</div>
          </div>
        ))}</div>
      </div>
    </section>
  )
}
