"use client";

import Link from "next/link";
import type { DateEntry } from "@/lib/types";

interface CalendarViewProps {
  dates: DateEntry[];
  month: number;
  year: number;
  segmentId: string | null;
}

const dayNames = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

const monthNames = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

const segmentToId = (id: string | null): string => id ?? "";

function getDaysInMonth(month: number, year: number): number {
  return new Date(year, month, 0).getDate();
}

function getFirstDayOfMonth(month: number, year: number): number {
  return new Date(year, month - 1, 1).getDay();
}

export default function CalendarView({
  dates,
  month,
  year,
  segmentId,
}: CalendarViewProps) {
  const daysInMonth = getDaysInMonth(month, year);
  const firstDay = getFirstDayOfMonth(month, year);
  const segId = segmentToId(segmentId);

  const datesByDay = new Map<number, DateEntry[]>();
  dates.forEach((date) => {
    if (date.month === month) {
      const existing = datesByDay.get(date.day) ?? [];
      existing.push(date);
      datesByDay.set(date.day, existing);
    }
  });

  const relevanceOf = (date: DateEntry): "high" | "medium" | "low" => {
    if (!segId || !date.segments[segId]) return "medium";
    const score = date.segments[segId].score;
    if (score >= 80) return "high";
    if (score >= 60) return "medium";
    return "low";
  };

  const dotColor = (relevance: "high" | "medium" | "low") => {
    if (relevance === "high") return "bg-red-500";
    if (relevance === "medium") return "bg-emerald-500";
    return "bg-blue-400";
  };

  const firstDateInDay = (dayDates: DateEntry[]): DateEntry =>
    [...dayDates].sort((a, b) => {
      const ra = relevanceOf(a);
      const rb = relevanceOf(b);
      const order = { high: 0, medium: 1, low: 2 } as const;
      return order[ra] - order[rb];
    })[0];

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() + 1 === month;
  const currentDay = today.getDate();

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-6">
      <h3 className="text-center text-sm font-semibold text-zinc-900">
        {monthNames[month - 1]} {year}
      </h3>

      <div className="mt-4 grid grid-cols-7 gap-px text-center text-[10px] font-medium text-zinc-400">
        {dayNames.map((name) => (
          <div key={name} className="pb-2">
            {name}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-px">
        {cells.map((day, idx) => {
          if (day === null) {
            return <div key={`empty-${idx}`} className="aspect-square" />;
          }

          const dayDates = datesByDay.get(day) ?? [];
          const hasEntries = dayDates.length > 0;
          const isToday = isCurrentMonth && day === currentDay;
          const firstDate = hasEntries ? firstDateInDay(dayDates) : undefined;

          return (
            <div key={day} className="relative">
              {hasEntries && firstDate ? (
                <Link
                  href={`/datas/${firstDate.slug}`}
                  className={`flex aspect-square flex-col items-center justify-center rounded-lg transition-colors hover:bg-emerald-50 ${
                    isToday ? "bg-emerald-50 ring-1 ring-emerald-300" : ""
                  }`}
                >
                  <span
                    className={`text-xs ${
                      isToday ? "font-bold text-emerald-600" : "text-zinc-700"
                    }`}
                  >
                    {day}
                  </span>
                  <div className="mt-0.5 flex gap-0.5">
                    {dayDates.slice(0, 3).map((d, i) => (
                      <span
                        key={i}
                        className={`inline-block h-1 w-1 rounded-full ${dotColor(relevanceOf(d))}`}
                      />
                    ))}
                  </div>
                  {dayDates.length > 3 && (
                    <span className="text-[8px] text-zinc-400">
                      +{dayDates.length - 3}
                    </span>
                  )}
                </Link>
              ) : (
                <div
                  className={`flex aspect-square items-center justify-center rounded-lg ${
                    isToday
                      ? "bg-emerald-50 font-bold text-emerald-600 ring-1 ring-emerald-300"
                      : "text-zinc-600"
                  }`}
                >
                  <span className="text-xs">{day}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}