'use client'

import { segments } from '@/lib/segments'

interface SegmentSelectorProps {
  activeSegment: string | null
  onSegmentChange: (segmentId: string | null) => void
}

export default function SegmentSelector({ activeSegment, onSegmentChange }: SegmentSelectorProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {segments.map((segment) => (
        <button
          key={segment.id}
          type="button"
          onClick={() => onSegmentChange(segment.id)}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
            activeSegment === segment.id
              ? 'bg-emerald-600 text-white'
              : 'bg-white text-zinc-600 shadow-sm hover:bg-zinc-50 hover:text-zinc-900'
          }`}
        >
          <span>{segment.icon}</span>
          <span>{segment.name}</span>
        </button>
      ))}
      <button
        type="button"
        onClick={() => onSegmentChange(null)}
        className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
          activeSegment === null
            ? 'bg-emerald-600 text-white'
            : 'bg-white text-zinc-600 shadow-sm hover:bg-zinc-50 hover:text-zinc-900'
        }`}
      >
        Todos
      </button>
    </div>
  )
}
