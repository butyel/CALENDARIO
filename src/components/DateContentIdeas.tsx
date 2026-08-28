"use client";

import { useState } from "react";
import type { DateEntry, SegmentData } from "@/lib/types";

const channelLabels: Record<string, string> = {
  instagram: "Instagram",
  "google-business": "Google Business Profile",
  "google-business-profile": "Google Business Profile",
  story: "Story",
  stories: "Stories",
  blog: "Blog",
  email: "E-mail",
  whatsapp: "WhatsApp",
  campaign: "Campanha",
};

interface DateContentIdeasProps {
  date: DateEntry;
  segmentId: string;
}

export default function DateContentIdeas({
  date,
  segmentId,
}: DateContentIdeasProps) {
  const [copied, setCopied] = useState<string | null>(null);

  const segmentData: SegmentData | undefined =
    segmentId && segmentId in date.segments
      ? date.segments[segmentId]
      : undefined;

  if (!segmentData) return null;

  const ideas: { channel: string; label: string; idea: string }[] = [
    { channel: "instagram", label: "Instagram", idea: segmentData.instagramIdea ?? "" },
    { channel: "google-business-profile", label: "Google Business Profile", idea: segmentData.gbpIdea ?? "" },
    { channel: "story", label: "Story", idea: segmentData.storyIdea ?? "" },
    { channel: "blog", label: "Blog", idea: segmentData.blogIdea ?? "" },
    { channel: "campaign", label: "Campanha", idea: segmentData.campaignIdea ?? "" },
  ].filter((i) => i.idea);

  if (ideas.length === 0) return null;

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    } catch {}
  };

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-zinc-900">
        Como aproveitar essa oportunidade
      </h2>
      <p className="mt-1 text-sm text-zinc-500">
        Ideias prontas para cada canal, baseadas no segmento selecionado.
      </p>

      <div className="mt-5 space-y-4">
        {ideas.map(({ channel, label, idea }) => (
          <div key={channel} className="rounded-lg bg-zinc-50 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                {channelLabels[channel] ?? label}
              </span>
              <button
                type="button"
                onClick={() => handleCopy(idea, channel)}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-medium text-zinc-500 transition-colors hover:bg-zinc-200 hover:text-zinc-700"
              >
                {copied === channel ? (
                  <>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3 w-3 text-emerald-500"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Copiado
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
                      className="h-3 w-3"
                    >
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    Copiar ideia
                  </>
                )}
              </button>
            </div>
            <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-800">
              {idea}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}