import type { Metadata } from "next";
import Link from "next/link";
import { dates } from "@/lib/dates";
import DateCalendarGrid from "@/components/DateCalendarGrid";

interface PageProps {
  params: Promise<{ ano: string; mes: string }>;
}

export async function generateStaticParams() {
  return Array.from({ length: 12 }, (_, i) => ({ mes: String(i + 1) }));
}

export const dynamicParams = true;

export const metadata: Metadata = {
  title: "Calendário",
};

const monthNames = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

export default async function CalendarioMesPage({ params }: PageProps) {
  const { ano, mes } = await params;
  const year = parseInt(ano, 10);
  const month = parseInt(mes, 10);

  if (month < 1 || month > 12) return null;

  const monthName = monthNames[month - 1];

  const prev = month > 1 ? month - 1 : 12;
  const next = month < 12 ? month + 1 : 1;
  const prevYear = month > 1 ? year : year - 1;
  const nextYear = month < 12 ? year : year + 1;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <nav className="text-sm text-zinc-500">
          <Link href="/" className="hover:text-zinc-900">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/calendario" className="hover:text-zinc-900">Calendário</Link>
          <span className="mx-2">/</span>
          <span className="text-zinc-900">{monthName} {year}</span>
        </nav>

        <div className="mt-4 flex items-center justify-between gap-3">
          <Link
            href={`/calendario/${prevYear}/${prev}`}
            className="rounded-lg border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100"
          >
            ← {monthNames[prev - 1]}
          </Link>
          <h1 className="text-center text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            {monthName} {year}
          </h1>
          <Link
            href={`/calendario/${nextYear}/${next}`}
            className="rounded-lg border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100"
          >
            {monthNames[next - 1]} →
          </Link>
        </div>
        <p className="mt-3 text-center text-base text-zinc-500">
          Todas as datas e feriados de {monthName.toLowerCase()} com ideias de
          conteúdo e oportunidades.
        </p>

        <div className="mt-8">
          <DateCalendarGrid dates={dates} month={month} year={year} />
        </div>
      </div>
    </div>
  );
}