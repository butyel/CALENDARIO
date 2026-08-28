export type DateType =
  | "comemorativa"
  | "comercial"
  | "profissional"
  | "conscientizacao"
  | "saude"
  | "sazonal"
  | "feriado"
  | "regional"
  | "marketing";

export type RelevanceLevel = "imperdivel" | "boa-oportunidade" | "pode-render";

export interface SegmentData {
  score: number;
  reason: string;
  instagramIdea?: string;
  gbpIdea?: string;
  storyIdea?: string;
  blogIdea?: string;
  campaignIdea?: string;
}

export interface PlanningDates {
  planningStart?: string;
  publishingStart?: string;
  intensificationStart?: string;
}

export interface DateEntry {
  id: string;
  title: string;
  slug: string;
  month: number;
  day: number;
  year?: number;
  type: DateType[];
  description: string;
  fullDescription?: string;
  keywords: string[];
  channels: string[];
  segments: Record<string, SegmentData>;
  planning?: PlanningDates;
}

export interface Segment {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  description: string;
  keywords: string[];
}

export interface FilterState {
  period: "today" | "7days" | "30days" | "holidays" | "commercial" | "all";
  segment: string | null;
  relevance: RelevanceLevel | "all";
  dateType: DateType | "all";
  channel: string | "all";
  objective: string | "all";
  searchQuery: string;
  showAll: boolean;
}

export type Objective =
  | "criar-conteudo"
  | "vender"
  | "engajamento"
  | "fortalecer-marca"
  | "seo-blog"
  | "google-business";

export const MONTH_NAMES = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

export const MONTH_NAMES_SHORT = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];
