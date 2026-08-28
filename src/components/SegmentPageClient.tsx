"use client";

import Link from "next/link";
import type { Segment } from "@/lib/types";
import type { DateEntry } from "@/lib/types";
import { useMemo, useState } from "react";
import DateCardGrid from "@/components/DateCardGrid";
import { useStoredState } from "@/lib/useStoredState";

const STORAGE_KEYS = { favorites: "radar-favorites" };

interface SegmentPageClientProps {
  segment: Segment;
  imperdivel: DateEntry[];
  restantes: DateEntry[];
  groupedByMonth: Record<number, DateEntry[]>;
}

const monthNames = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

const parseIds = (raw: string | null): string[] =>
  raw ? (JSON.parse(raw) as string[]) : [];

export default function SegmentPageClient({
  segment,
  imperdivel,
  restantes,
  groupedByMonth,
}: SegmentPageClientProps) {
  const [favorites, setFavorites] = useStoredState<string[]>(
    STORAGE_KEYS.favorites,
    [],
    parseIds,
  );
  const [activeTab, setActiveTab] = useState<
    "imperdivel" | "proximas" | "calendario" | "comerciais" | "institucionais"
  >("imperdivel");

  const toggleFavorite = (id: string) => {
    setFavorites(
      favorites.includes(id)
        ? favorites.filter((f) => f !== id)
        : [...favorites, id],
    );
  };

  const todas = useMemo(() => [...imperdivel, ...restantes], [imperdivel, restantes]);
  const comerciais = todas.filter((d) =>
    d.type.some((t) => t === "comercial" || t === "marketing"),
  );
  const institucionais = todas.filter((d) =>
    d.type.some((t) => t !== "comercial" && t !== "marketing"),
  );

  const tabs = [
    { id: "imperdivel" as const, label: "Imperdíveis" },
    { id: "proximas" as const, label: "Próximas oportunidades" },
    { id: "calendario" as const, label: "Calendário anual" },
    { id: "comerciais" as const, label: "Datas comerciais" },
    { id: "institucionais" as const, label: "Datas institucionais" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <nav className="text-sm text-zinc-500">
          <Link href="/" className="hover:text-zinc-900">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/segmentos" className="hover:text-zinc-900">Segmentos</Link>
          <span className="mx-2">/</span>
          <span className="text-zinc-900">{segment.name}</span>
        </nav>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Calendário de Marketing para {segment.name} 2026
        </h1>
        <p className="mt-3 text-base text-zinc-500">
          Encontre datas comemorativas, comerciais e sazonais que podem virar
          conteúdos, campanhas e oportunidades de marketing para{" "}
          {segment.name}.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-zinc-900 text-white"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-8">
          {activeTab === "imperdivel" && (
            <div>
              <h2 className="text-lg font-semibold text-zinc-900">
                🔥 Oportunidades imperdíveis
              </h2>
              <p className="mt-1 text-sm text-zinc-500">
                Datas com relevância acima de 80% para {segment.name}.
              </p>
              <div className="mt-4">
                <DateCardGrid
                  dates={imperdivel}
                  segmentId={segment.id}
                  favorites={favorites}
                  onToggleFavorite={toggleFavorite}
                />
              </div>
            </div>
          )}

          {activeTab === "proximas" && (
            <div>
              <h2 className="text-lg font-semibold text-zinc-900">
                Próximas oportunidades
              </h2>
              <div className="mt-4">
                <DateCardGrid
                  dates={restantes}
                  segmentId={segment.id}
                  favorites={favorites}
                  onToggleFavorite={toggleFavorite}
                />
              </div>
            </div>
          )}

          {activeTab === "calendario" && (
            <div>
              <h2 className="text-lg font-semibold text-zinc-900">
                Calendário anual
              </h2>
              <div className="mt-4 space-y-8">
                {Object.entries(groupedByMonth)
                  .sort(([a], [b]) => Number(a) - Number(b))
                  .map(([month, monthDates]) => (
                    <div key={month}>
                      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-zinc-400">
                        {monthNames[Number(month) - 1]}
                        <span className="h-px flex-1 bg-zinc-200" />
                      </h3>
                      <DateCardGrid
                        dates={monthDates}
                        segmentId={segment.id}
                        favorites={favorites}
                        onToggleFavorite={toggleFavorite}
                      />
                    </div>
                  ))}
              </div>
            </div>
          )}

          {activeTab === "comerciais" && (
            <div>
              <h2 className="text-lg font-semibold text-zinc-900">
                Datas comerciais
              </h2>
              <p className="mt-1 text-sm text-zinc-500">
                Datas com potencial de venda direta para {segment.name}.
              </p>
              <div className="mt-4">
                <DateCardGrid
                  dates={comerciais}
                  segmentId={segment.id}
                  favorites={favorites}
                  onToggleFavorite={toggleFavorite}
                />
              </div>
            </div>
          )}

          {activeTab === "institucionais" && (
            <div>
              <h2 className="text-lg font-semibold text-zinc-900">
                Oportunidades de conteúdo
              </h2>
              <p className="mt-1 text-sm text-zinc-500">
                Datas institucionais, de conscientização e que fortalecem a
                imagem da sua marca.
              </p>
              <div className="mt-4">
                <DateCardGrid
                  dates={institucionais}
                  segmentId={segment.id}
                  favorites={favorites}
                  onToggleFavorite={toggleFavorite}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}