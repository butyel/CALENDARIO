import Link from "next/link";
import type { DateEntry } from "@/lib/types";

const dayNames = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

interface DateCalendarGridProps {
  dates: DateEntry[];
  month: number;
  year: number;
}

function getDaysInMonth(month: number, year: number): number {
  return new Date(year, month, 0).getDate();
}

function getFirstDayOfMonth(month: number, year: number): number {
  return new Date(year, month - 1, 1).getDay();
}

export default function DateCalendarGrid({
  dates,
  month,
  year,
}: DateCalendarGridProps) {
  const daysInMonth = getDaysInMonth(month, year);
  const firstDay = getFirstDayOfMonth(month, year);

  const datesByDay = new Map<number, DateEntry[]>();
  dates.forEach((date) => {
    if (date.month !== month) return;
    const list = datesByDay.get(date.day) ?? [];
    list.push(date);
    datesByDay.set(date.day, list);
  });

  const today = new Date();
  const isTodayMonth =
    today.getFullYear() === year && today.getMonth() + 1 === month;

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
      <div className="grid grid-cols-7 border-b border-zinc-200 bg-zinc-50 text-center text-[10px] font-semibold text-zinc-500 sm:text-xs">
        {dayNames.map((name) => (
          <div key={name} className="py-2">
            {name}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-px bg-zinc-200">
        {cells.map((day, idx) => {
          if (day === null) {
            return (
              <div
                key={`empty-${idx}`}
                className="min-h-[80px] bg-zinc-50/60 sm:min-h-[104px]"
              />
            );
          }

          const dayDates = datesByDay.get(day) ?? [];
          const hasHoliday = dayDates.some((d) => d.type.includes("feriado"));
          const isToday = isTodayMonth && day === today.getDate();
          const visible = dayDates.slice(0, 3);
          const hiddenCount = dayDates.length - visible.length;

          return (
            <div
              key={day}
              className={`flex min-h-[80px] flex-col gap-1 bg-white p-1.5 sm:min-h-[104px] sm:p-2 ${
                hasHoliday ? "bg-red-50/70" : ""
              } ${isToday ? "ring-2 ring-inset ring-emerald-400" : ""}`}
            >
              <span
                className={`text-sm font-bold leading-none sm:text-base ${
                  isToday
                    ? "text-emerald-600"
                    : hasHoliday
                      ? "text-red-600"
                      : "text-zinc-800"
                }`}
              >
                {day}
              </span>
              <ul className="space-y-0.5">
                {visible.map((d) => {
                  const holiday = d.type.includes("feriado");
                  return (
                    <li key={d.id}>
                      <Link
                        href={`/datas/${d.slug}`}
                        className={`block text-[10px] leading-tight sm:text-[11px] ${
                          holiday
                            ? "font-semibold text-red-600 hover:text-red-700"
                            : "text-zinc-600 hover:text-emerald-700"
                        }`}
                      >
                        {holiday ? `● ${d.title}` : d.title}
                      </Link>
                    </li>
                  );
                })}
                {hiddenCount > 0 && (
                  <li className="text-[10px] font-medium text-zinc-400 sm:text-[11px]">
                    +{hiddenCount} datas
                  </li>
                )}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}