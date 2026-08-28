import type { Metadata } from "next";
import { getSegmentBySlug } from "@/lib/segments";
import { getDatesBySegment } from "@/lib/dates";
import { sortByRelevance, getRelevanceLevel } from "@/lib/utils";
import SegmentPageClient from "@/components/SegmentPageClient";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return [
    { slug: "pet-shops" },
    { slug: "dentistas" },
    { slug: "barbearias" },
    { slug: "restaurantes" },
    { slug: "construcao" },
    { slug: "oficinas" },
    { slug: "dedetizadoras" },
    { slug: "advocacia" },
    { slug: "veterinaria" },
    { slug: "academias" },
    { slug: "farmacias" },
    { slug: "imobiliarias" },
    { slug: "eletricistas" },
    { slug: "fotografos" },
    { slug: "contabilistas" },
    { slug: "cabeleireiros" },
  ];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const segment = getSegmentBySlug(slug);
  if (!segment) return {};

  return {
    title: `Calendário de Marketing para ${segment.name} 2026`,
    description: `Encontre datas comemorativas, comerciais e sazonais que podem virar conteúdos, campanhas e oportunidades de marketing para ${segment.name}.`,
    openGraph: {
      title: `Calendário de Marketing para ${segment.name} 2026`,
      description: `Datas comemorativas e oportunidades de marketing para ${segment.name}.`,
      type: "website",
      locale: "pt_BR",
    },
  };
}

export default async function SegmentoPage({ params }: PageProps) {
  const { slug } = await params;
  const segment = getSegmentBySlug(slug);

  if (!segment) notFound();

  const segmentDates = sortByRelevance(
    getDatesBySegment(segment.id),
    segment.id,
  );

  const imperdivel = segmentDates.filter((d) => {
    const data = d.segments[segment.id];
    return data && getRelevanceLevel(data.score) === "imperdivel";
  });

  const vs_ = segmentDates.filter((d) => {
    const data = d.segments[segment.id];
    return data && getRelevanceLevel(data.score) !== "imperdivel";
  });

  const groupedByMonth = segmentDates.reduce<Record<number, typeof segmentDates>>(
    (acc, date) => {
      const key = date.month;
      acc[key] = acc[key] ?? [];
      acc[key].push(date);
      return acc;
    },
    {},
  );

  return (
    <SegmentPageClient
      segment={segment}
      imperdivel={imperdivel}
      restantes={vs_}
      groupedByMonth={groupedByMonth}
    />
  );
}