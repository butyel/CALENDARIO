import Link from 'next/link'

interface AgencyCTAProps {
  variant?: 'inline' | 'full'
}

export default function AgencyCTA({ variant = 'inline' }: AgencyCTAProps) {
  if (variant === 'full') {
    return (
      <section className="bg-zinc-900 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Precisa de ajuda com sua estratégia de conteúdo?
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            A Z&apos;ells Agency pode ajudar você a transformar datas em resultados.
          </p>
          <Link
            href="https://zells.agency"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-100"
          >
            Fale com a Z&apos;ells Agency
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </Link>
        </div>
      </section>
    )
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-900">
            Quer uma estratégia de conteúdo completa?
          </p>
          <p className="mt-0.5 text-xs text-zinc-500">
            A Z&apos;ells Agency pode transformar essas oportunidades em resultados reais.
          </p>
        </div>
        <Link
          href="https://zells.agency"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
        >
          Saiba mais
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3 w-3"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </Link>
      </div>
    </div>
  )
}
