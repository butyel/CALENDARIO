import type { Metadata } from "next";
import Link from "next/link";
import { dates } from "@/lib/dates";

interface PageProps {
  params: Promise<{ ano: string }>;
}

export async function generateStaticParams() {
  return [{ ano: "2026" }];
}

export const dynamicParams = true;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { ano } = await params;
  return {
    title: `Feriados ${ano}`,
    description: `Lista completa de feriados nacionais de ${ano} no Brasil, com ideias de conteúdo e oportunidades de marketing.`,
    alternates: { canonical: `/feriados/${ano}` },
  };
}

export default async function FeriadosPage({ params }: PageProps) {
  const { ano } = await params;
  const feriados = dates
    .filter((d) => d.type.includes("feriado"))
    .sort((a, b) => a.month - b.month || a.day - b.day);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <nav className="text-sm text-zinc-500">
          <Link href="/" className="hover:text-zinc-900">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-zinc-900">Feriados {ano}</span>
        </nav>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Feriados de {ano}
        </h1>
        <p className="mt-3 text-base text-zinc-500">
          Todos os feriados do ano com as oportunidades de conteúdo que podem
          gerar para o seu negócio.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {feriados.map((date) => (
            <Link
              key={date.id}
              href={`/datas/${date.slug}`}
              className="group flex items-center gap-4 rounded-xl border border-zinc-200 bg-white p-4 transition-shadow hover:shadow-md"
            >
              <div className="flex w-14 shrink-0 flex-col items-center rounded-lg bg-red-50 py-2 text-center">
                <span className="text-[10px] font-semibold uppercase text-red-400">
                  {["", "Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"][date.month]}
                </span>
                <span className="text-lg font-bold text-red-600">{date.day}</span>
              </div>
              <div>
                <h2 className="text-sm font-semibold text-zinc-900 group-hover:text-emerald-700">
                  {date.title}
                </h2>
                <p className="mt-0.5 text-xs text-zinc-400">{date.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}