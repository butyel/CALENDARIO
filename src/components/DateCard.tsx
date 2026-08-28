"use client";

import Link from "next/link";
import type { DateEntry } from "@/lib/types";
import RelevanceBadge from "@/components/RelevanceBadge";
import FavoriteButton from "@/components/FavoriteButton";
import {
  getDaysOffset,
  getRelevanceLevel,
  getMonthNameShort,
  isToday,
  hasPassed,
} from "@/lib/utils";

interface DateCardProps {
  date: DateEntry;
  segmentId: string | null;
  onToggleFavorite: (id: string) => void;
  isFavorite: boolean;
}

const channelLabels: Record<string, string> = {
  instagram: "Instagram",
  "google-business": "Google Business",
  "google-business-profile": "Google Business",
  story: "Story",
  stories: "Stories",
  blog: "Blog",
  email: "E-mail",
  whatsapp: "WhatsApp",
  campaign: "Campanha",
};

export default function DateCard({
  date,
  segmentId,
  onToggleFavorite,
  isFavorite,
}: DateCardProps) {
  const offset = getDaysOffset(date.month, date.day);
  const today = isToday(date.month, date.day);
  const passed = hasPassed(date.month, date.day);

  const segmentData = segmentId ? date.segments?.[segmentId] : undefined;
  const score = segmentData?.score ?? 0;
  const level = getRelevanceLevel(score);

  let statusLabel = `${offset} dias`;
  if (today) statusLabel = "Hoje!";
  else if (passed) statusLabel = `${Math.abs(offset)} dias atrás`;
  else if (offset === 0) statusLabel = "Hoje!";

  const desc = date.description
    ? date.description.length > 120
      ? date.description.slice(0, 117) + "..."
      : date.description
    : "";

  const borderColor =
    level === "imperdivel"
      ? "border-l-red-500"
      : level === "boa-oportunidade"
        ? "border-l-emerald-500"
        : "border-l-blue-400";

  return (
    <div
      className={`group relative flex flex-col rounded-xl border border-zinc-200 bg-white transition-shadow hover:shadow-md ${borderColor} border-l-4 ${
        today ? "ring-2 ring-emerald-200" : ""
      } ${passed ? "opacity-60" : ""}`}
    >
      <div className="flex items-start justify-between p-4 pb-0">
        <div className="flex flex-col">
          <span className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
            {getMonthNameShort(date.month)}
          </span>
          <span className="text-2xl font-bold leading-tight text-zinc-900">
            {date.day}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {segmentId && segmentData && score > 0 ? (
            <RelevanceBadge score={score} level={level} />
          ) : null}
          <FavoriteButton
            isFavorite={isFavorite}
            onClick={() => onToggleFavorite(date.id)}
            size="sm"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 pt-3">
        <h3 className="text-sm font-semibold leading-snug text-zinc-900">
          {date.title}
        </h3>

        {segmentId && score > 0 && (
          <p className="mt-1 text-xs text-zinc-500">
            🔥 {score}% para{" "}
            <span className="font-medium text-zinc-700">
              {segmentId.replace("-", " ")}
            </span>
          </p>
        )}

        <p
          className={`mt-2 text-xs font-medium ${
            today
              ? "text-emerald-600"
              : passed
                ? "text-zinc-400"
                : "text-zinc-500"
          }`}
        >
          {statusLabel}
        </p>

        {date.channels && date.channels.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1">
            {date.channels.map((channel) => (
              <span
                key={channel}
                className="inline-block rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-600"
              >
                {channelLabels[channel] ?? channel}
              </span>
            ))}
          </div>
        )}

        {desc && (
          <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-zinc-500">
            {desc}
          </p>
        )}

        <div className="mt-auto pt-4">
          <Link
            href={`/datas/${date.slug}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 transition-colors hover:text-emerald-700"
          >
            Explorar oportunidade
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
      </div>
    </div>
  );
}
