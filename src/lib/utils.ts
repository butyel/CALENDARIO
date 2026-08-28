import {
  DateEntry,
  RelevanceLevel,
  MONTH_NAMES,
  MONTH_NAMES_SHORT,
  FilterState,
  SegmentData,
} from "./types";

/**
 * Get the next occurrence of a date (month/day).
 * If the date has already passed this year, returns next year's occurrence.
 */
export function getNextOccurrence(month: number, day: number): Date {
  const now = new Date();
  const currentYear = now.getFullYear();
  const next = new Date(currentYear, month - 1, day);

  if (next < now) {
    next.setFullYear(currentYear + 1);
  }

  return next;
}

/**
 * Calculate days until a specific date from today.
 * Returns negative number if the date has already passed this year.
 * Accounts for year wrapping if date has passed.
 */
export function getDaysUntil(month: number, day: number): number {
  const now = new Date();
  const currentYear = now.getFullYear();
  const target = new Date(currentYear, month - 1, day);

  if (target < now) {
    target.setFullYear(currentYear + 1);
  }

  const diffTime = target.getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Get relevance level based on score:
 * - 80-100: "imperdivel"
 * - 50-79: "boa-oportunidade"
 * - 0-49: "pode-render"
 */
export function getRelevanceLevel(score: number): RelevanceLevel {
  if (score >= 80) return "imperdivel";
  if (score >= 50) return "boa-oportunidade";
  return "pode-render";
}

/**
 * Get human-readable label for a relevance level.
 */
export function getRelevanceLabel(level: RelevanceLevel): string {
  const labels: Record<RelevanceLevel, string> = {
    imperdivel: "Imperdível",
    "boa-oportunidade": "Boa Oportunidade",
    "pode-render": "Pode Render",
  };
  return labels[level];
}

/**
 * Get Tailwind CSS color classes for a relevance level.
 */
export function getRelevanceColor(level: RelevanceLevel): string {
  const colors: Record<RelevanceLevel, string> = {
    imperdivel: "bg-red-500 text-white",
    "boa-oportunidade": "bg-amber-500 text-white",
    "pode-render": "bg-blue-500 text-white",
  };
  return colors[level];
}

/**
 * Filter dates by period.
 * - "today": only dates matching today's month/day
 * - "7days": dates within next 7 days
 * - "30days": dates within next 30 days
 * - "holidays": dates with "feriado" type
 * - "commercial": dates with "comercial" or "marketing" type
 * - "all": no filter
 */
export function filterByPeriod(
  dates: DateEntry[],
  period: FilterState["period"],
): DateEntry[] {
  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentDay = now.getDate();

  switch (period) {
    case "today":
      return dates.filter(
        (d) => d.month === currentMonth && d.day === currentDay,
      );

    case "7days":
      return dates.filter((d) => {
        const days = getDaysUntilAbsolute(currentMonth, currentDay, d.month, d.day);
        return days >= 0 && days <= 7;
      });

    case "30days":
      return dates.filter((d) => {
        const days = getDaysUntilAbsolute(currentMonth, currentDay, d.month, d.day);
        return days >= 0 && days <= 30;
      });

    case "holidays":
      return dates.filter((d) => d.type.includes("feriado"));

    case "commercial":
      return dates.filter(
        (d) => d.type.includes("comercial") || d.type.includes("marketing"),
      );

    case "all":
    default:
      return dates;
  }
}

/**
 * Search dates by query string.
 * Searches through title, description, keywords, and segment names.
 */
export function searchDates(dates: DateEntry[], query: string): DateEntry[] {
  if (!query || query.trim().length === 0) return dates;

  const normalizedQuery = query
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  return dates.filter((d) => {
    const searchableText = [
      d.title,
      d.description,
      d.fullDescription || "",
      ...d.keywords,
      ...Object.keys(d.segments),
    ]
      .join(" ")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    return searchableText.includes(normalizedQuery);
  });
}

/**
 * Sort dates by relevance score for a given segment.
 * Dates with higher scores for the specified segment appear first.
 * Dates without data for the segment are placed at the end.
 */
export function sortByRelevance(
  dates: DateEntry[],
  segmentId: string,
): DateEntry[] {
  return [...dates].sort((a, b) => {
    const scoreA = a.segments[segmentId]?.score ?? -1;
    const scoreB = b.segments[segmentId]?.score ?? -1;
    return scoreB - scoreA;
  });
}

/**
 * Get formatted date string in Brazilian format (DD/MM).
 */
export function formatDateBR(month: number, day: number): string {
  const dayStr = day.toString().padStart(2, "0");
  const monthStr = month.toString().padStart(2, "0");
  return `${dayStr}/${monthStr}`;
}

/**
 * Get the day of the week for a specific date.
 * Returns the day name in Portuguese.
 */
export function getDayOfWeek(month: number, day: number): string {
  const now = new Date();
  const year = now.getFullYear();
  const date = new Date(year, month - 1, day);

  const days = [
    "Domingo",
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira",
    "Sábado",
  ];

  return days[date.getDay()];
}

/**
 * Copy text to clipboard (client-side).
 * Returns true if successful, false otherwise.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    if (typeof document !== "undefined") {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const success = document.execCommand("copy");
      document.body.removeChild(textarea);
      return success;
    }

    return false;
  } catch {
    return false;
  }
}

/**
 * Get month name in Portuguese.
 */
export function getMonthName(month: number): string {
  return MONTH_NAMES[month - 1] || "";
}

/**
 * Get short month name in Portuguese.
 */
export function getMonthNameShort(month: number): string {
  return MONTH_NAMES_SHORT[month - 1] || "";
}

/**
 * Check if a specific date is today.
 */
export function isToday(month: number, day: number): boolean {
  const now = new Date();
  return now.getMonth() + 1 === month && now.getDate() === day;
}

/**
 * Check if a date has already passed this year.
 */
export function hasPassed(month: number, day: number): boolean {
  const now = new Date();
  const thisYear = new Date(now.getFullYear(), month - 1, day);
  return thisYear < now;
}

/**
 * Calculate signed days offset for a date relative to today.
 * Returns negative days if the date has already passed this year,
 * positive days until the next occurrence otherwise. Zero means today.
 */
export function getDaysOffset(month: number, day: number): number {
  const now = new Date();
  const currentYear = now.getFullYear();
  const thisYearDate = new Date(currentYear, month - 1, day);
  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
  );

  return Math.round(
    (thisYearDate.getTime() - startOfToday.getTime()) / (1000 * 60 * 60 * 24),
  );
}

/**
 * Check if a date is within the next N days.
 */
export function isWithinDays(month: number, day: number, n: number): boolean {
  const days = getDaysUntil(month, day);
  return days >= 0 && days <= n;
}

/**
 * Generate planning timeline data for a date.
 * Converts MM-DD format planning dates to full dates and calculates phases.
 */
export function getPlanningTimeline(
  dates: {
    planningStart?: string;
    publishingStart?: string;
    intensificationStart?: string;
  },
  month: number,
  day: number,
): {
  phase: string;
  label: string;
  date: string;
  daysUntilEvent: number;
  isCurrentPhase: boolean;
}[] {
  const now = new Date();
  const currentYear = now.getFullYear();
  const eventDate = new Date(currentYear, month - 1, day);

  if (eventDate < now) {
    eventDate.setFullYear(currentYear + 1);
  }

  const timeline: {
    phase: string;
    label: string;
    date: string;
    daysUntilEvent: number;
    isCurrentPhase: boolean;
  }[] = [];

  if (dates.planningStart) {
    const [startMonth, startDay] = dates.planningStart.split("-").map(Number);
    const planningDate = new Date(currentYear, startMonth - 1, startDay);
    if (planningDate < now) planningDate.setFullYear(currentYear + 1);

    timeline.push({
      phase: "planning",
      label: "Planejamento",
      date: formatDateBR(startMonth, startDay),
      daysUntilEvent: Math.ceil(
        (eventDate.getTime() - planningDate.getTime()) / (1000 * 60 * 60 * 24),
      ),
      isCurrentPhase:
        now >= planningDate &&
        (!dates.publishingStart ||
          now <
            new Date(
              currentYear,
              ...parseMMDD(dates.publishingStart),
            )),
    });
  }

  if (dates.publishingStart) {
    const [startMonth, startDay] = dates.publishingStart
      .split("-")
      .map(Number);
    const publishingDate = new Date(currentYear, startMonth - 1, startDay);
    if (publishingDate < now) publishingDate.setFullYear(currentYear + 1);

    timeline.push({
      phase: "publishing",
      label: "Publicação Inicial",
      date: formatDateBR(startMonth, startDay),
      daysUntilEvent: Math.ceil(
        (eventDate.getTime() - publishingDate.getTime()) / (1000 * 60 * 60 * 24),
      ),
      isCurrentPhase:
        now >= publishingDate &&
        (!dates.intensificationStart ||
          now <
            new Date(
              currentYear,
              ...parseMMDD(dates.intensificationStart),
            )),
    });
  }

  if (dates.intensificationStart) {
    const [startMonth, startDay] = dates.intensificationStart
      .split("-")
      .map(Number);
    const intensificationDate = new Date(currentYear, startMonth - 1, startDay);
    if (intensificationDate < now)
      intensificationDate.setFullYear(currentYear + 1);

    timeline.push({
      phase: "intensification",
      label: "Intensificação",
      date: formatDateBR(startMonth, startDay),
      daysUntilEvent: Math.ceil(
        (eventDate.getTime() - intensificationDate.getTime()) /
          (1000 * 60 * 60 * 24),
      ),
      isCurrentPhase: now >= intensificationDate && now < eventDate,
    });
  }

  timeline.push({
    phase: "event",
    label: "Data do Evento",
    date: formatDateBR(month, day),
    daysUntilEvent: 0,
    isCurrentPhase: isToday(month, day),
  });

  return timeline;
}

/**
 * Generate a briefing text for a date, segment, and channel.
 * Returns a formatted string with all relevant information.
 */
export function generateBriefing(
  date: DateEntry,
  segmentId: string,
  channel: string,
): string {
  const segmentData = date.segments[segmentId];
  if (!segmentData) {
    return `Nenhum dado disponível para o segmento "${segmentId}" na data "${date.title}".`;
  }

  const relevance = getRelevanceLevel(segmentData.score);
  const relevanceLabel = getRelevanceLabel(relevance);

  let briefing = `## Briefing: ${date.title}\n`;
  briefing += `Data: ${formatDateBR(date.month, date.day)} (${getDayOfWeek(date.month, date.day)})\n`;
  briefing += `Segmento: ${segmentId}\n`;
  briefing += `Relevância: ${relevanceLabel} (Score: ${segmentData.score}/100)\n`;
  briefing += `Motivo: ${segmentData.reason}\n\n`;

  briefing += `--- Canal: ${channel.toUpperCase()} ---\n\n`;

  switch (channel) {
    case "instagram":
      if (segmentData.instagramIdea) {
        briefing += `Ideia para Instagram:\n${segmentData.instagramIdea}\n`;
      } else {
        briefing += `Nenhuma ideia específica para Instagram.\n`;
      }
      break;
    case "google-business":
    case "google-business-profile":
      if (segmentData.gbpIdea) {
        briefing += `Ideia para Google Business Profile:\n${segmentData.gbpIdea}\n`;
      } else {
        briefing += `Nenhuma ideia específica para Google Business Profile.\n`;
      }
      break;
    case "blog":
      if (segmentData.blogIdea) {
        briefing += `Ideia para Blog:\n${segmentData.blogIdea}\n`;
      } else {
        briefing += `Nenhuma ideia específica para Blog.\n`;
      }
      break;
    case "story":
    case "stories":
      if (segmentData.storyIdea) {
        briefing += `Ideia para Stories:\n${segmentData.storyIdea}\n`;
      } else {
        briefing += `Nenhuma ideia específica para Stories.\n`;
      }
      break;
    case "whatsapp":
      briefing += `Sugestão de mensagem para WhatsApp:\n`;
      briefing += `Olá! Sabia que ${date.title} se aproxima? `;
      briefing += `${segmentData.reason} `;
      if (segmentData.campaignIdea) {
        briefing += `Confira nossa campanha especial: ${segmentData.campaignIdea}`;
      }
      briefing += `\n`;
      break;
    case "email":
      briefing += `Assunto do e-mail: ${date.title} - Ação especial para seu segmento\n`;
      briefing += `Corpo do e-mail:\n`;
      briefing += `${segmentData.reason}\n\n`;
      if (segmentData.campaignIdea) {
        briefing += `Campanha: ${segmentData.campaignIdea}\n`;
      }
      break;
    default:
      briefing += `Canal não reconhecido. Use um dos: instagram, google-business, blog, stories, whatsapp, email.\n`;
  }

  if (segmentData.campaignIdea) {
    briefing += `\n--- Campanha Geral ---\n`;
    briefing += `${segmentData.campaignIdea}\n`;
  }

  return briefing;
}

/**
 * Get the best (highest) segment score for a date.
 * Returns the score and segmentId, or null if no segments exist.
 */
export function getBestScore(
  date: DateEntry,
): { score: number; segmentId: string } | null {
  const segmentIds = Object.keys(date.segments);
  if (segmentIds.length === 0) return null;

  let bestSegment = segmentIds[0];
  let bestScore = date.segments[bestSegment].score;

  for (const segId of segmentIds) {
    const score = date.segments[segId].score;
    if (score > bestScore) {
      bestScore = score;
      bestSegment = segId;
    }
  }

  return { score: bestScore, segmentId: bestSegment };
}

/**
 * Get segment data for a specific segment from a date.
 * Returns undefined if the segment doesn't exist for that date.
 */
export function getScoreForSegment(
  date: DateEntry,
  segmentId: string,
): SegmentData | undefined {
  return date.segments[segmentId];
}

/**
 * Get all unique channels across all dates.
 */
export function getAllChannels(dates: DateEntry[]): string[] {
  const channels = new Set<string>();
  for (const date of dates) {
    for (const channel of date.channels) {
      channels.add(channel);
    }
  }
  return Array.from(channels).sort();
}

/**
 * Get all unique segment IDs that appear in any date.
 */
export function getAllSegments(dates: DateEntry[]): string[] {
  const segments = new Set<string>();
  for (const date of dates) {
    for (const segId of Object.keys(date.segments)) {
      segments.add(segId);
    }
  }
  return Array.from(segments).sort();
}

/**
 * Calculate the average score for a segment across all dates.
 */
export function getAverageScoreForSegment(
  dates: DateEntry[],
  segmentId: string,
): number {
  let totalScore = 0;
  let count = 0;

  for (const date of dates) {
    const segmentData = date.segments[segmentId];
    if (segmentData) {
      totalScore += segmentData.score;
      count++;
    }
  }

  return count > 0 ? Math.round(totalScore / count) : 0;
}

/**
 * Get dates grouped by month.
 */
export function groupByMonth(
  dates: DateEntry[],
): Map<number, DateEntry[]> {
  const grouped = new Map<number, DateEntry[]>();

  for (const date of dates) {
    const existing = grouped.get(date.month) || [];
    existing.push(date);
    grouped.set(date.month, existing);
  }

  return grouped;
}

/**
 * Format a date range for display.
 */
export function formatDateRange(
  startDate: { month: number; day: number },
  endDate: { month: number; day: number },
): string {
  return `${formatDateBR(startDate.month, startDate.day)} a ${formatDateBR(endDate.month, endDate.day)}`;
}

/**
 * Get a summary of a date's relevance across all segments.
 */
export function getDateSummary(date: DateEntry): {
  totalSegments: number;
  averageScore: number;
  bestSegment: { segmentId: string; score: number } | null;
  worstSegment: { segmentId: string; score: number } | null;
  imperdivelCount: number;
  boaOportunidadeCount: number;
  podeRenderCount: number;
} {
  const segmentIds = Object.keys(date.segments);

  if (segmentIds.length === 0) {
    return {
      totalSegments: 0,
      averageScore: 0,
      bestSegment: null,
      worstSegment: null,
      imperdivelCount: 0,
      boaOportunidadeCount: 0,
      podeRenderCount: 0,
    };
  }

  let totalScore = 0;
  let bestSegment = { segmentId: segmentIds[0], score: date.segments[segmentIds[0]].score };
  let worstSegment = { segmentId: segmentIds[0], score: date.segments[segmentIds[0]].score };
  let imperdivelCount = 0;
  let boaOportunidadeCount = 0;
  let podeRenderCount = 0;

  for (const segId of segmentIds) {
    const score = date.segments[segId].score;
    totalScore += score;

    if (score > bestSegment.score) {
      bestSegment = { segmentId: segId, score };
    }
    if (score < worstSegment.score) {
      worstSegment = { segmentId: segId, score };
    }

    const level = getRelevanceLevel(score);
    if (level === "imperdivel") imperdivelCount++;
    else if (level === "boa-oportunidade") boaOportunidadeCount++;
    else podeRenderCount++;
  }

  return {
    totalSegments: segmentIds.length,
    averageScore: Math.round(totalScore / segmentIds.length),
    bestSegment,
    worstSegment,
    imperdivelCount,
    boaOportunidadeCount,
    podeRenderCount,
  };
}

// --- Internal helper functions ---

/**
 * Calculate days between two dates without considering the year.
 * Wraps around if the target date is earlier in the calendar.
 */
function getDaysUntilAbsolute(
  fromMonth: number,
  fromDay: number,
  toMonth: number,
  toDay: number,
): number {
  const now = new Date();
  const currentYear = now.getFullYear();
  const from = new Date(currentYear, fromMonth - 1, fromDay);
  const to = new Date(currentYear, toMonth - 1, toDay);

  if (to < from) {
    to.setFullYear(currentYear + 1);
  }

  const diffTime = to.getTime() - from.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Parse a MM-DD string into [month, day] numbers.
 */
function parseMMDD(dateStr: string): [number, number] {
  const [month, day] = dateStr.split("-").map(Number);
  return [month, day];
}
