import Link from "next/link";
import { dates } from "@/lib/dates";
import { MONTH_NAMES } from "@/lib/types";

export async function getYear2026(): Promise<{ year: number; dates: typeof dates }> {
  return { year: 2026, dates };
}

export default async function CalendarioPage() {
  const { year } = await getYear2026();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Calendário de Datas {year}
        </h1>
        <p className="mt-3 text-base text-zinc-500">
          Todas as datas comemorativas, feriados e oportunidades do ano.
          Escolha um mês para ver o calendário completo.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {MONTH_NAMES.map((name, idx) => {
            const month = idx + 1;
            const count = dates.filter((d) => d.month === month).length;
            return (
              <Link
                key={name}
                href={`/calendario/${year}/${month}`}
                className="group rounded-xl border border-zinc-200 bg-white p-4 transition-shadow hover:shadow-md"
              >
                <h2 className="text-sm font-semibold text-zinc-900 group-hover:text-emerald-700">
                  {name}
                </h2>
                <p className="mt-1 text-xs text-zinc-400">
                  {count} {count === 1 ? "data" : "datas"}
                </p>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 rounded-xl border border-red-100 bg-red-50 p-4">
          <h2 className="text-sm font-semibold text-red-700">
            Feriados de {year}
          </h2>
          <p className="mt-1 text-xs text-red-600/80">
            Acompanhe todos os feriados nacionais do ano lado a lado.
          </p>
          <Link
            href={`/feriados/${year}`}
            className="mt-2 inline-block text-xs font-semibold text-red-600 hover:text-red-700"
          >
            Ver feriados de {year} →
          </Link>
        </div>
      </div>
    </div>
  );
}