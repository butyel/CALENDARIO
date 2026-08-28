import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <Link href="/" className="text-lg font-bold text-zinc-900">
              Radar de Datas
            </Link>
            <p className="text-xs text-zinc-400">
              Uma ferramenta da Z&apos;ells Agency
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-zinc-500">
            <Link href="/" className="transition-colors hover:text-zinc-900">
              Home
            </Link>
            <Link href="/datas" className="transition-colors hover:text-zinc-900">
              Datas
            </Link>
            <Link href="/segmentos" className="transition-colors hover:text-zinc-900">
              Segmentos
            </Link>
            <Link href="/calendario" className="transition-colors hover:text-zinc-900">
              Calendário
            </Link>
            <Link href="/favoritos" className="transition-colors hover:text-zinc-900">
              Favoritos
            </Link>
          </nav>

          <p className="text-xs text-zinc-400">&copy; 2026 Radar de Datas</p>
        </div>
      </div>
    </footer>
  )
}
