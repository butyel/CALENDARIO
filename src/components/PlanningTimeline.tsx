import type { PlanningDates } from "@/lib/types";
import { getMonthNameShort } from "@/lib/utils";

interface PlanningTimelineProps {
  planning?: PlanningDates;
  month: number;
  day: number;
}

const phases = [
  { key: "planning", label: "Planejamento", icon: "📋" },
  { key: "publishing", label: "Publicação", icon: "📤" },
  { key: "intensification", label: "Intensificação", icon: "📈" },
  { key: "event", label: "Data", icon: "🎯" },
] as const;

function formatDate(dateStr?: string): string {
  if (!dateStr) return "--";
  const [m, d] = dateStr.split("-").map(Number);
  return `${d} ${getMonthNameShort(m)}`;
}

export default function PlanningTimeline({
  planning,
  month,
  day,
}: PlanningTimelineProps) {
  if (!planning) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-6">
        <h3 className="text-sm font-semibold text-zinc-900">
          Quando começar?
        </h3>
        <p className="mt-2 text-sm text-zinc-500">
          Datas de planejamento não disponíveis para esta data.
        </p>
      </div>
    );
  }

  const eventDate = `${new Date().getFullYear()}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const timelineData = [
    planning.planningStart,
    planning.publishingStart,
    planning.intensificationStart,
    eventDate,
  ];

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6">
      <h3 className="text-sm font-semibold text-zinc-900">Quando começar?</h3>

      <div className="mt-6 flex items-start justify-between">
        {phases.map((phase, idx) => {
          const dateStr = timelineData[idx];
          return (
            <div
              key={phase.key}
              className="flex flex-1 flex-col items-center text-center"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-lg">
                {phase.icon}
              </div>
              <p className="mt-2 text-xs font-medium text-zinc-900">
                {phase.label}
              </p>
              <p className="mt-0.5 text-[10px] text-zinc-400">
                {formatDate(dateStr)}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center px-4">
        {phases.map((_, idx) => (
          <div key={idx} className="flex flex-1 items-center">
            <div className="h-0.5 w-full bg-emerald-200" />
          </div>
        ))}
      </div>
    </div>
  );
}
