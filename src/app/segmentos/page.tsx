import type { Metadata } from "next";
import Link from "next/link";
import { segments } from "@/lib/segments";
import { dates } from "@/lib/dates";
import { sortByRelevance, getRelevanceLevel } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Segmentos — Encontre datas relevantes para o seu negócio",
  description:
    "Escolha seu segmento e veja as datas comemorativas, comerciais e sazonais mais relevantes para o seu negócio.",
};

export default function SegmentosPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Qual é o seu segmento?
        </h1>
        <p className="mt-3 text-base text-zinc-500">
          Cada segmento possui um calendário de marketing personalizado com as
          datas mais relevantes para o seu público.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {segments.map((segment) => {
            const segmentDates = sortByRelevance(
              dates.filter((d) => segment.id in d.segments),
              segment.id,
            );
            const imperdivelCount = segmentDates.filter((d) => {
              const data = d.segments[segment.id];
              return data && getRelevanceLevel(data.score) === "imperdivel";
            }).length;

            return (
              <Link
                key={segment.id}
                href={`/segmentos/${segment.slug}`}
                className="group rounded-xl border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-xl">
                    {segment.icon}
                  </span>
                  <div>
                    <h2 className="text-base font-semibold text-zinc-900 group-hover:text-emerald-700">
                      {segment.name}
                    </h2>
                    <p className="text-xs text-zinc-400">
                      {segmentDates.length} oportunidades • {imperdivelCount} imperdíveis
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                  {segment.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}