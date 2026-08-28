"use client";

import Link from "next/link";
import { useMemo } from "react";
import { dates } from "@/lib/dates";
import DateCardGrid from "@/components/DateCardGrid";
import { segments } from "@/lib/segments";
import { sortByRelevance } from "@/lib/utils";
import { useStoredState } from "@/lib/useStoredState";

const STORAGE_KEYS = {
  favorites: "radar-favorites",
  segment: "radar-segment",
};

const parseIds = (raw: string | null): string[] =>
  raw ? (JSON.parse(raw) as string[]) : [];
const parseSegment = (raw: string | null): string | null =>
  raw && raw in segments.map((s) => s.id)
    ? raw
    : raw && segments.some((s) => s.id === raw)
      ? raw
      : null;

export default function FavoritosPage() {
  const [favorites, setFavorites] = useStoredState<string[]>(
    STORAGE_KEYS.favorites,
    [],
    parseIds,
  );
  const [segmentId] = useStoredState<string | null>(
    STORAGE_KEYS.segment,
    null,
    parseSegment,
  );

  const toggleFavorite = (id: string) => {
    setFavorites(
      favorites.includes(id)
        ? favorites.filter((f) => f !== id)
        : [...favorites, id],
    );
  };

  const favoriteDates = useMemo(() => {
    const list = dates.filter((d) => favorites.includes(d.id));
    if (segmentId) return sortByRelevance(list, segmentId);
    return list;
  }, [favorites, segmentId]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Minhas oportunidades
        </h1>
        <p className="mt-3 text-base text-zinc-500">
          Suas datas favoritas, salvas localmente no seu navegador.
        </p>

        {segmentId && (
          <div className="mt-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700">
              Segmento ativo:{" "}
              <strong>
                {segments.find((s) => s.id === segmentId)?.name ?? segmentId}
              </strong>
            </span>
          </div>
        )}

        <div className="mt-8">
          {favoriteDates.length > 0 ? (
            <DateCardGrid
              dates={favoriteDates}
              segmentId={segmentId}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          ) : (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-200 bg-zinc-50 px-6 py-16 text-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mb-3 h-10 w-10 text-zinc-300"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              <p className="text-sm font-medium text-zinc-500">
                Nenhuma data salva ainda
              </p>
              <p className="mt-1 max-w-sm text-xs text-zinc-400">
                Toque no coração em qualquer data para salvá-la aqui. Suas
                escolhas ficam salvas no seu navegador.
              </p>
              <Link
                href="/"
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
              >
                Explorar datas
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
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}