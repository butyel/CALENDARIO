"use client";

import { useState } from "react";
import Link from "next/link";
import { dates } from "@/lib/dates";
import { MONTH_NAMES, MONTH_NAMES_SHORT } from "@/lib/types";
import DateCalendarGrid from "@/components/DateCalendarGrid";

const YEAR = 2026;
const FERIADOS_URL = "/feriados/2026";

export default function HomeCalendar() {
  const [month, setMonth] = useState(() => new Date().getMonth() + 1);

  const goPrev = () => setMonth((m) => Math.max(m - 1, 1));
  const goNext = () => setMonth((m) => Math.min(m + 1, 12));
  const goToday = () => setMonth(() => new Date().getMonth() + 1);

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={goPrev}
          disabled={month === 1}
          aria-label="Mês anterior"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <div className="text-center">
          <h2 className="text-lg font-bold tracking-tight text-zinc-900 sm:text-xl">
            {MONTH_NAMES[month - 1]} de {YEAR}
          </h2>
          <button
            type="button"
            onClick={goToday}
            className="mt-0.5 rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-200"
          >
            Hoje
          </button>
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={month === 12}
          aria-label="Próximo mês"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      <div className="mt-4 scroll-m-1 overflow-x-auto pb-1">
        <div className="flex min-w-max items-center gap-1">
          {MONTH_NAMES_SHORT.map((name, idx) => {
            const m = idx + 1;
            const active = m === month;
            return (
              <button
                key={name}
                type="button"
                onClick={() => setMonth(m)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-zinc-900 text-white"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4">
        <DateCalendarGrid dates={dates} month={month} year={YEAR} />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-zinc-500">
          <span className="font-semibold text-red-600">● Feriado nacional</span>
          <span className="mx-1.5">·</span>
          <span>Dia em destaque</span>
        </p>
        <Link
          href={FERIADOS_URL}
          className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
        >
          Ver todos os feriados de 2026 →
        </Link>
      </div>
    </div>
  );
}