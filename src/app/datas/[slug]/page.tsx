import type { Metadata } from "next";
import { dates } from "@/lib/dates";
import { notFound } from "next/navigation";
import DateDetailClient from "@/components/DateDetailClient";
import { getBestScore } from "@/lib/utils";
import { getSegmentById } from "@/lib/segments";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return dates.map((date) => ({ slug: date.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const date = dates.find((d) => d.slug === slug);
  if (!date) return {};

  const best = getBestScore(date);
  const bestSegment = best ? getSegmentById(best.segmentId) : undefined;

  return {
    title: `${date.title} 2026 — Datas e oportunidades`,
    description: `Descubra a relevância do ${date.title} para o seu negócio, ideias de conteúdo e planejamento de campanha. ${
      best && bestSegment
        ? `Relevância de ${best.score}% para ${bestSegment.name}.`
        : ""
    }`,
    alternates: {
      canonical: `/datas/${date.slug}`,
    },
    openGraph: {
      title: `${date.title} 2026`,
      description: `Aproveite o ${date.title} em marketing e vendas. ${date.description}`,
      type: "article",
      locale: "pt_BR",
    },
  };
}

export default async function DataPage({ params }: PageProps) {
  const { slug } = await params;
  const date = dates.find((d) => d.slug === slug);
  if (!date) notFound();

  return <DateDetailClient date={date} />;
}