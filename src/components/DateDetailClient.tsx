"use client";

import { useState } from "react";
import Link from "next/link";
import type { DateEntry } from "@/lib/types";
import {
  getRelevanceLevel,
  getRelevanceLabel,
  getMonthName,
  formatDateBR,
  getDayOfWeek,
  getDaysOffset,
  isToday,
  hasPassed,
} from "@/lib/utils";
import DateSegmentSelector from "@/components/DateSegmentSelector";
import DateContentIdeas from "@/components/DateContentIdeas";
import PlanningTimeline from "@/components/PlanningTimeline";
import { getSegmentById } from "@/lib/segments";

interface DateDetailClientProps {
  date: DateEntry;
}

const typeLabels: Record<string, string> = {
  comemorativa: "Comemorativa",
  comercial: "Comercial",
  profissional: "Profissional",
  conscientizacao: "Conscientização",
  saude: "Saúde",
  sazonal: "Sazonal",
  feriado: "Feriado",
  regional: "Regional",
  marketing: "Oportunidade de marketing",
};

export default function DateDetailClient({ date }: DateDetailClientProps) {
  const [segmentId, setSegmentId] = useState<string>("");

  const segmentData = segmentId ? date.segments[segmentId] : undefined;
  const segment = segmentId ? getSegmentById(segmentId) : undefined;
  const daysUntil = getDaysOffset(date.month, date.day);
  const today = isToday(date.month, date.day);
  const passed = hasPassed(date.month, date.day);

  const level = segmentData
    ? getRelevanceLevel(segmentData.score)
    : undefined;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <nav className="text-sm text-zinc-500" aria-label="breadcrumb">
          <Link href="/" className="hover:text-zinc-900">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/datas" className="hover:text-zinc-900">Datas</Link>
          <span className="mx-2">/</span>
          <span className="text-zinc-900">{date.title}</span>
        </nav>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600">
                {formatDateBR(date.month, date.day)}
              </span>
              {date.type.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700"
                >
                  {typeLabels[t] ?? t}
                </span>
              ))}
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              {date.title} 2026
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-zinc-500">
              <span className="inline-flex items-center gap-1.5">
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
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                {getDayOfWeek(date.month, date.day)}, {date.day} de{" "}
                {getMonthName(date.month)} de 2026
              </span>
              <span className="inline-flex items-center gap-1.5">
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
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                {today ? (
                  <span className="font-medium text-emerald-600">É hoje!</span>
                ) : passed ? (
                  <span>Já passou ({Math.abs(daysUntil)} dias atrás)</span>
                ) : (
                  <span>Faltam {daysUntil} dias</span>
                )}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-6">
          <section className="rounded-xl border border-zinc-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-zinc-900">
              O que é o {date.title}?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
              {date.fullDescription ?? date.description}
            </p>
          </section>

          <DateSegmentSelector
            date={date}
            onSegmentSelect={setSegmentId}
          />

          {segmentId && segmentData && (
            <section className="rounded-xl border border-zinc-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-zinc-900">
                Por que aproveitar essa data?
              </h2>
              <div
                className={`mt-4 rounded-lg border-l-4 p-4 ${
                  level === "imperdivel"
                    ? "border-l-red-500 bg-red-50/50"
                    : level === "boa-oportunidade"
                      ? "border-l-emerald-500 bg-emerald-50/50"
                      : "border-l-blue-400 bg-blue-50/50"
                }`}
              >
                <p className="text-sm font-semibold text-zinc-900">
                  {level === "imperdivel" && "🔥 "}
                  {level === "boa-oportunidade" && "🟢 "}
                  {level === "pode-render" && "💡 "}
                  {segmentData.score}% de relevância para {segment?.name}
                </p>
                <p className="mt-0.5 text-xs font-medium text-zinc-500">
                  {getRelevanceLabel(level ?? "pode-render")}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                  {segmentData.reason}
                </p>
              </div>
            </section>
          )}

          <DateContentIdeas date={date} segmentId={segmentId} />

          <PlanningTimeline
            planning={date.planning}
            month={date.month}
            day={date.day}
          />

          {segmentId && segmentData && (
            <BriefingSection date={date} segmentId={segmentId} />
          )}

          {date.keywords && date.keywords.length > 0 && (
            <section className="rounded-xl border border-zinc-200 bg-white p-6">
              <h2 className="text-sm font-semibold text-zinc-900">
                Palavras-chave
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {date.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function BriefingSection({
  date,
  segmentId,
}: {
  date: DateEntry;
  segmentId: string;
}) {
  const [copied, setCopied] = useState(false);
  const segmentData = date.segments[segmentId];
  const segment = getSegmentById(segmentId);

  if (!segmentData) return null;

  const briefing = `Crie um conteúdo para Instagram para um ${segment?.name ?? segmentId} sobre o ${date.title}.

Objetivo:
Educação e engajamento.

Público:
${segment?.name} que busca oportunidades em datas comemorativas.

Abordagem:
${segmentData.reason}

Data:
${date.day} de ${getMonthName(date.month)}.

Tom:
Profissional, humano e educativo.

CTA:
Incentivar contato com a empresa e aproveitamento da oportunidade.`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefing);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-zinc-900">Briefing</h2>
          <p className="mt-1 text-xs text-zinc-500">
            Briefing pronto para usar com sua equipe ou redator.
          </p>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
        >
          {copied ? (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 text-emerald-400"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Briefing copiado!
            </>
          ) : (
            <>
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
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              Copiar briefing
            </>
          )}
        </button>
      </div>
    </section>
  );
}