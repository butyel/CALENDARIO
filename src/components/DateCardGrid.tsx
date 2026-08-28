'use client'

import type { DateEntry } from '@/lib/types'
import DateCard from '@/components/DateCard'

interface DateCardGridProps {
  dates: DateEntry[]
  segmentId: string | null
  favorites: string[]
  onToggleFavorite: (id: string) => void
}

export default function DateCardGrid({ dates, segmentId, favorites, onToggleFavorite }: DateCardGridProps) {
  if (dates.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-200 bg-zinc-50 px-6 py-16 text-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mb-3 h-10 w-10 text-zinc-300"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <p className="text-sm font-medium text-zinc-500">Nenhuma data encontrada</p>
        <p className="mt-1 text-xs text-zinc-400">
          Tente ajustar os filtros ou a busca.
        </p>
      </div>
    )
  }

  return (
    <div>
      <p className="mb-4 text-xs font-medium text-zinc-400">
        {dates.length} {dates.length === 1 ? 'resultado' : 'resultados'}
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {dates.map((date) => (
          <DateCard
            key={date.id}
            date={date}
            segmentId={segmentId}
            onToggleFavorite={onToggleFavorite}
            isFavorite={favorites.includes(date.id)}
          />
        ))}
      </div>
    </div>
  )
}
