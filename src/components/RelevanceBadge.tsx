import type { RelevanceLevel } from "@/lib/types";
import { getRelevanceLabel } from "@/lib/utils";

interface RelevanceBadgeProps {
  score: number;
  level: RelevanceLevel;
  showLabel?: boolean;
}

const levelConfig: Record<
  RelevanceLevel,
  { emoji: string; bg: string; text: string }
> = {
  imperdivel: {
    emoji: "🔥",
    bg: "bg-red-50",
    text: "text-red-700",
  },
  "boa-oportunidade": {
    emoji: "🟢",
    bg: "bg-emerald-50",
    text: "text-emerald-700",
  },
  "pode-render": {
    emoji: "💡",
    bg: "bg-blue-50",
    text: "text-blue-700",
  },
};

export default function RelevanceBadge({
  score,
  level,
  showLabel = true,
}: RelevanceBadgeProps) {
  const config = levelConfig[level] ?? levelConfig["pode-render"];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${config.bg} ${config.text}`}
    >
      <span>{config.emoji}</span>
      {showLabel && <span>{getRelevanceLabel(level)}</span>}
      <span>{score}%</span>
    </span>
  );
}
