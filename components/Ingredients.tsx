export default function Ingredients() {
  const items = [
    { name: 'Kreatin monohydrat', dose: '5 g', note: 'Kraft og ATP-resyntese' },
    { name: 'Beta-alanin', dose: '5 g', note: 'Udholdenhed (karnozin)' },
    { name: 'Koffein', dose: '320 mg', note: 'Vigilans og fokus' },
    { name: 'Æblesyre (E296)', dose: '0,8 g', note: 'Surhedsregulerende' },
    { name: 'Citronsyre (E330)', dose: '0,38 g', note: 'Surhedsregulerende' },
    { name: 'Sucralose (E955)', dose: '0,11 g', note: 'Sødestof' },
    { name: 'Acesulfam-K (E950)', dose: '0,02 g', note: 'Sødestof' },
    { name: 'Rødbedepulver (farve)', dose: '0,108 g', note: 'Farve' },
    { name: 'Aroma (mango)', dose: '0,097 g', note: 'Aroma' },
    { name: 'Aroma (tropical bull)', dose: '0,072 g', note: 'Aroma' },
    { name: 'Aroma (green apple)', dose: '0,072 g', note: 'Aroma' },
    { name: 'Aroma (bubblegum)', dose: '0,02 g', note: 'Aroma' },
  ]
  return (
    <div id="ingredients" className="space-y-4">
      <h2 className="text-2xl font-bold">Ingredienser &amp; doser</h2>
      <ul className="grid gap-3">
        {items.map((i) => (
          <li key={i.name} className="rounded-2xl border border-zinc-800 p-4">
            <div className="flex items-center justify-between">
              <span className="font-semibold">{i.name}</span>
              <span className="text-zinc-400">{i.dose}</span>
            </div>
            <div className="text-zinc-300 text-sm mt-1">{i.note}</div>
          </li>
        ))}
      </ul>
      <p className="text-xs text-zinc-500">*Doser pr. servering. Følg altid label ved levering.</p>
    </div>
  )
}
