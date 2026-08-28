"use client";

import { useMemo, useState } from "react";
import SearchBar from "@/components/SearchBar";
import QuickFilters, { FilterId } from "@/components/QuickFilters";
import SegmentSelector from "@/components/SegmentSelector";
import DateCardGrid from "@/components/DateCardGrid";
import AdvancedFilters from "@/components/AdvancedFilters";
import CalendarView from "@/components/CalendarView";
import { dates } from "@/lib/dates";
import { getSegmentById } from "@/lib/segments";
import { useStoredState } from "@/lib/useStoredState";
import {
  searchDates,
  sortByRelevance,
  filterByPeriod,
  getRelevanceLevel,
} from "@/lib/utils";
import type { DateEntry, FilterState, RelevanceLevel } from "@/lib/types";

const STORAGE_KEYS = {
  favorites: "radar-favorites",
  segment: "radar-segment",
};

const periodMap: Record<FilterId, FilterState["period"]> = {
  hoje: "today",
  "7dias": "7days",
  "30dias": "30days",
  feriados: "holidays",
  comerciais: "commercial",
  todas: "all",
};

const parseIds = (raw: string | null): string[] =>
  raw ? (JSON.parse(raw) as string[]) : [];
const parseSegment = (raw: string | null): string | null =>
  raw && getSegmentById(raw) ? raw : null;

export default function HomeExplorer() {
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState<FilterId>("todas");
  const [showAll, setShowAll] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    period: "all",
    segment: null,
    relevance: "all",
    dateType: "all",
    channel: "all",
    objective: "all",
    searchQuery: "",
    showAll: false,
  });

  const [favorites, setFavorites] = useStoredState<string[]>(
    STORAGE_KEYS.favorites,
    [],
    parseIds,
  );
  const [segmentId, setSegmentIdRaw] = useStoredState<string | null>(
    STORAGE_KEYS.segment,
    null,
    parseSegment,
  );

  const setSegmentId = (id: string | null) => {
    setSegmentIdRaw(id);
    const url = new URL(window.location.href);
    if (id) {
      const segment = getSegmentById(id);
      if (segment) url.searchParams.set("segmento", segment.slug);
    } else {
      url.searchParams.delete("segmento");
    }
    window.history.replaceState({}, "", url.toString());
  };

  const toggleFavorite = (id: string) => {
    setFavorites(
      favorites.includes(id)
        ? favorites.filter((f) => f !== id)
        : [...favorites, id],
    );
  };

  const results = useMemo(() => {
    let list: DateEntry[] = [...dates];

    if (period !== "todas") {
      list = filterByPeriod(list, periodMap[period]);
    }

    if (query.trim()) {
      list = searchDates(list, query);
    }

    list = list.filter((d) => {
      if (filters.channel !== "all" && !d.channels.includes(filters.channel)) {
        return false;
      }
      if (
        filters.dateType !== "all" &&
        !d.type.includes(filters.dateType as DateEntry["type"][number])
      ) {
        return false;
      }
      return true;
    });

    if (segmentId) {
      list = list.filter((d) => {
        const data = d.segments[segmentId];
        if (!data) return false;
        if (filters.relevance !== "all") {
          const level = getRelevanceLevel(data.score);
          return level === filters.relevance;
        }
        if (!showAll && data.score < 40) return false;
        return true;
      });

      list = sortByRelevance(list, segmentId);
    } else if (filters.relevance !== "all") {
      const target = filters.relevance as RelevanceLevel;
      list = list.filter((d) => {
        const scores = Object.values(d.segments);
        return scores.some((s) => getRelevanceLevel(s.score) === target);
      });
    }

    return list;
  }, [query, period, segmentId, showAll, filters]);

  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;

  return (
    <div className="mx-auto mt-8 max-w-6xl">
      <div className="mx-auto max-w-2xl">
        <SearchBar
          defaultValue={query}
          onSearch={setQuery}
          placeholder="Pesquisar uma data, profissão, segmento ou oportunidade..."
        />
      </div>

      <div className="mx-auto mt-6 max-w-3xl">
        <QuickFilters activeFilter={period} onFilterChange={setPeriod} />
      </div>

      <div className="mt-6">
        <h2 className="text-center text-sm font-semibold text-zinc-700">
          Qual é o seu segmento?
        </h2>
        <div className="mt-3">
          <SegmentSelector
            activeSegment={segmentId}
            onSegmentChange={setSegmentId}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <div className="w-full sm:w-auto">
          <AdvancedFilters
            filters={{ ...filters, segment: segmentId, searchQuery: query, showAll }}
            onChange={setFilters}
          />
        </div>
        <div className="flex items-center gap-2">
          {segmentId && (
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                showAll
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
              }`}
            >
              {showAll ? "Ocultar datas com baixa relevância" : "Mostrar todas as datas"}
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowCalendar(!showCalendar)}
            className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
              showCalendar
                ? "bg-zinc-900 text-white"
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
            }`}
          >
            {showCalendar ? "Ocultar calendário" : "Visualizar como calendário"}
          </button>
        </div>
      </div>

      {showCalendar && (
        <div className="mt-6">
          <CalendarView
            dates={results}
            month={currentMonth}
            year={currentYear}
            segmentId={segmentId}
          />
        </div>
      )}

      <div className="mt-10">
        <DateCardGrid
          dates={results}
          segmentId={segmentId}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />
      </div>
    </div>
  );
}