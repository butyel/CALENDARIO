"use client";

import { useState } from "react";
import type { DateEntry, SegmentData } from "@/lib/types";
import { segments } from "@/lib/segments";
import { useStoredState } from "@/lib/useStoredState";
import { getRelevanceLevel, getRelevanceLabel } from "@/lib/utils";

const STORAGE_KEYS = { segment: "radar-segment" };

interface DateSegmentSelectorProps {
  date: DateEntry;
  onSegmentSelect: (id: string) => void;
}

export default function DateSegmentSelector({
  date,
  onSegmentSelect,
}: DateSegmentSelectorProps) {
  const [selected, setSelected] = useStoredState<string>(
    STORAGE_KEYS.segment,
    "",
    (raw) => (raw && raw in date.segments ? raw : ""),
  );
  const [userSelected, setUserSelected] = useState(false);

  const relevantSegments = segments.filter((s) => s.id in date.segments);
  const activeSelected = userSelected || selected ? selected : "";
  const selectedData = date.segments[activeSelected] as SegmentData | undefined;
  const selectedSegment = segments.find((s) => s.id === activeSelected);

  const handleSelect = (id: string) => {
    setSelected(id);
    setUserSelected(true);
    onSegmentSelect(id);
  };

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-zinc-900">
        Essa data é boa para o seu negócio?
      </h2>
      <p className="mt-1 text-sm text-zinc-500">
        Selecione seu segmento e veja a relevância real desta data.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {relevantSegments.map((s) => {
          const data = date.segments[s.id];
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSelect(s.id)}
              className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                activeSelected === s.id
                  ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                  : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50"
              }`}
            >
              <span>{s.icon}</span>
              <span>{s.name}</span>
              <span className="text-xs font-semibold text-zinc-400">
                {data.score}%
              </span>
            </button>
          );
        })}
      </div>

      {selectedSegment && selectedData && (
        <div
          className={`mt-5 rounded-lg border-l-4 p-4 ${
            getRelevanceLevel(selectedData.score) === "imperdivel"
              ? "border-l-red-500 bg-red-50/50"
              : getRelevanceLevel(selectedData.score) === "boa-oportunidade"
                ? "border-l-emerald-500 bg-emerald-50/50"
                : "border-l-blue-400 bg-blue-50/50"
          }`}
        >
          <p className="text-sm font-semibold text-zinc-900">
            {getRelevanceLevel(selectedData.score) === "imperdivel" && "🔥"}
            {getRelevanceLevel(selectedData.score) === "boa-oportunidade" && "🟢"}
            {getRelevanceLevel(selectedData.score) === "pode-render" && "💡"}{" "}
            {selectedData.score}% de relevância para {selectedSegment.name}
          </p>
          <p className="mt-1 text-xs font-medium text-zinc-500">
            {getRelevanceLabel(getRelevanceLevel(selectedData.score))}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-700">
            {selectedData.reason}
          </p>
        </div>
      )}

      {!activeSelected && (
        <p className="mt-4 text-xs text-zinc-400">
          Escolha acima para ver por que essa data importa para o seu negócio.
        </p>
      )}
    </div>
  );
}