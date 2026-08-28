import type { Metadata } from "next";
import Link from "next/link";
import { dates } from "@/lib/dates";
import CalendarView from "@/components/CalendarView";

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

export default async function CalendarioMesPage({ params }: PageProps) {
  const { ano, mes } = await params;
  const year = parseInt(ano, 10);
  const month = parseInt(mes, 10);

  const monthNames = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
  ];
  const monthName = monthNames[month - 1];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <nav className="text-sm text-zinc-500">
        <Link href="/" className="hover:text-zinc-900">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/calendario" className="hover:text-zinc-900">Calendário</Link>
        <span className="mx-2">/</span>
        <span className="text-zinc-900">{monthName} {year}</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
        {monthName} {year}
      </h1>
      <p className="mt-3 text-base text-zinc-500">
        Todas as datas do mês de {monthName.toLowerCase()} com ideias de
        conteúdo e oportunidades.
      </p>

      <div className="mt-8">
        <CalendarView
          dates={dates}
          month={month}
          year={year}
          segmentId={null}
        />
      </div>
    </div>
  );
}