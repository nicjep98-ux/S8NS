import Link from 'next/link'
export default function Footer(){
  return (<footer className="border-t border-zinc-900 mt-10">
    <div className="max-w-6xl mx-auto px-4 py-10 text-sm text-zinc-400 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
      <p>© {new Date().getFullYear()} S8N’S CORP</p>
      <nav className="flex gap-6">
        <Link href="/about" className="hover:text-red-500">Om</Link>
        <Link href="/contact" className="hover:text-red-500">Kontakt</Link>
        <a href="#" className="hover:text-red-500">Handelsbetingelser</a>
      </nav>
    </div>
  </footer>)
}
