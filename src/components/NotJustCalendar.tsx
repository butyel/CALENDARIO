export default function NotJustCalendar() {
  return (
    <section className="bg-zinc-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl">
            Não publique apenas porque é uma data comemorativa.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-500 sm:text-base">
            Publicar sem estratégia é desperdiçar uma oportunidade. O Radar de Datas não é um
            simples calendário de feriados — é uma ferramenta de planejamento que mostra a{' '}
            <strong className="font-semibold text-zinc-700">relevância real</strong> de cada data
            para o seu segmento, com ideias de conteúdo, briefings e cronogramas prontos para usar.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 text-red-500"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </div>
              <h3 className="mt-3 text-sm font-semibold text-zinc-900">Não faça</h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                Publique um post genérico de &quot;Feliz Dia X&quot; sem conexão com seu público, sem
                planejamento e sem objetivo claro.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 text-emerald-500"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="mt-3 text-sm font-semibold text-zinc-900">Faça assim</h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                Escolha datas com alta relevância para seu segmento, crie conteúdo estratégico com
                antecedência e maximize o engajamento.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
