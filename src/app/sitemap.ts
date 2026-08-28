import type { MetadataRoute } from "next";
import { dates } from "@/lib/dates";
import { segments } from "@/lib/segments";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://radardedatas.com.br";
  const currentYear = new Date().getFullYear();
  const entries: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/datas`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/segmentos`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/calendario/${currentYear}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/favoritos`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/feriados/${currentYear}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/datas-comerciais/${currentYear}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/pragas-sazonais`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  for (const date of dates) {
    entries.push({
      url: `${baseUrl}/datas/${date.slug}`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.8,
    });
  }

  for (const segment of segments) {
    entries.push({
      url: `${baseUrl}/segmentos/${segment.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    });
  }

  return entries;
}