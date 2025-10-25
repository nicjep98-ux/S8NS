export default function Benefits() {
  const items = [
    { title: 'Fokus', text: 'Skarp koncentration til tunge sæt og hårde pas.' },
    { title: 'Kraft', text: 'Bygget til output – uden marketingfyld.' },
    { title: 'Kvalitet', text: 'Rene råvarer. Klare doser. Ingen BS.' },
  ]
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Hvorfor S8N’S PRE?</h2>
      <ul className="grid gap-3">
        {items.map((i) => (
          <li key={i.title} className="rounded-2xl border border-zinc-800 p-4">
            <div className="font-semibold">{i.title}</div>
            <div className="text-zinc-300 text-sm">{i.text}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}
