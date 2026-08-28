import type { Metadata } from "next";
import Link from "next/link";
import { dates } from "@/lib/dates";
import { getRelevanceLevel, getBestScore } from "@/lib/utils";
import { getSegmentById } from "@/lib/segments";

export const metadata: Metadata = {
  title: "Todas as Datas",
  description:
    "Explore todas as datas comemorativas, comerciais e sazonais do radar com scores de relevância por segmento.",
};

export default function DatasPage() {
  const sortedDates = [...dates].sort((a, b) => {
    const bestA = getBestScore(a);
    const bestB = getBestScore(b);
    return (bestB?.score ?? 0) - (bestA?.score ?? 0);
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Todas as datas
        </h1>
        <p className="mt-3 text-base text-zinc-500">
          Veja todas as oportunidades disponíveis no radar, ordenadas pela maior
          relevância em qualquer segmento.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4">
          {sortedDates.map((date) => {
            const best = getBestScore(date);
            const segment = best ? getSegmentById(best.segmentId) : undefined;
            return (
              <Link
                key={date.id}
                href={`/datas/${date.slug}`}
                className="group flex items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-4 transition-shadow hover:shadow-md sm:p-5"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="flex w-14 flex-col items-center rounded-lg bg-zinc-50 py-2 text-center">
                    <span className="text-[10px] font-semibold uppercase text-zinc-400">
                      {["", "Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"][date.month]}
                    </span>
                    <span className="text-lg font-bold text-zinc-900">{date.day}</span>
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-zinc-900 group-hover:text-emerald-700 sm:text-base">
                      {date.title}
                    </h2>
                    <p className="text-xs text-zinc-400">
                      {best && segment
                        ? `🔥 ${best.score}% para ${segment.name}`
                        : "Sem segmento atribuído"}
                    </p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                  {getRelevanceLevel(best?.score ?? 0) === "imperdivel"
                    ? "🔥 Imperdível"
                    : "Ver detalhes"}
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
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}