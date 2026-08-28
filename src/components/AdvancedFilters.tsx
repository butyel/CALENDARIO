"use client";

import { useState } from "react";
import type { FilterState } from "@/lib/types";

interface AdvancedFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

const relevanceOptions = [
  { value: "all", label: "Todas" },
  { value: "imperdivel", label: "🔥 Imperdível" },
  { value: "boa-oportunidade", label: "🟢 Boa Oportunidade" },
  { value: "pode-render", label: "💡 Pode Render" },
];

const dateTypeOptions = [
  { value: "all", label: "Todas" },
  { value: "comemorativa", label: "Comemorativa" },
  { value: "comercial", label: "Comercial" },
  { value: "profissional", label: "Profissional" },
  { value: "conscientizacao", label: "Conscientização" },
  { value: "saude", label: "Saúde" },
  { value: "sazonal", label: "Sazonal" },
  { value: "feriado", label: "Feriado" },
  { value: "marketing", label: "Marketing" },
];

const channelOptions = [
  { value: "all", label: "Todos" },
  { value: "instagram", label: "Instagram" },
  { value: "story", label: "Story" },
  { value: "google-business", label: "Google Business" },
  { value: "blog", label: "Blog" },
  { value: "email", label: "E-mail" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "campaign", label: "Campanha" },
];

const objectiveOptions = [
  { value: "all", label: "Todos" },
  { value: "criar-conteudo", label: "Criar conteúdo" },
  { value: "vender", label: "Vender" },
  { value: "engajamento", label: "Engajamento" },
  { value: "fortalecer-marca", label: "Fortalecer marca" },
  { value: "seo-blog", label: "SEO / Blog" },
  { value: "google-business", label: "Google Business" },
];

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (val: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-zinc-500">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-100"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function AdvancedFilters({
  filters,
  onChange,
}: AdvancedFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);

  const update = (key: keyof FilterState, value: string) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 sm:w-auto"
      >
        <span className="flex items-center gap-2">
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
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          Filtros avançados
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {isOpen && (
        <div className="mt-3 grid grid-cols-2 gap-3 rounded-xl border border-zinc-200 bg-white p-4 sm:grid-cols-4">
          <FilterSelect
            label="Relevância"
            value={filters.relevance}
            options={relevanceOptions}
            onChange={(v) => update("relevance", v as FilterState["relevance"])}
          />
          <FilterSelect
            label="Tipo de data"
            value={filters.dateType}
            options={dateTypeOptions}
            onChange={(v) => update("dateType", v as FilterState["dateType"])}
          />
          <FilterSelect
            label="Canal"
            value={filters.channel}
            options={channelOptions}
            onChange={(v) => update("channel", v)}
          />
          <FilterSelect
            label="Objetivo"
            value={filters.objective}
            options={objectiveOptions}
            onChange={(v) => update("objective", v)}
          />
        </div>
      )}
    </div>
  );
}
