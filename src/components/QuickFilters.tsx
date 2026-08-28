'use client'

const filters = [
  { id: 'hoje', label: 'Hoje' },
  { id: '7dias', label: 'Próximos 7 dias' },
  { id: '30dias', label: 'Próximos 30 dias' },
  { id: 'feriados', label: 'Feriados' },
  { id: 'comerciais', label: 'Datas comerciais' },
  { id: 'todas', label: 'Todas' },
] as const

export type FilterId = (typeof filters)[number]['id']

interface QuickFiltersProps {
  activeFilter: FilterId
  onFilterChange: (filter: FilterId) => void
}

export default function QuickFilters({ activeFilter, onFilterChange }: QuickFiltersProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
      {filters.map((filter) => (
        <button
          key={filter.id}
          type="button"
          onClick={() => onFilterChange(filter.id)}
          className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            activeFilter === filter.id
              ? 'bg-zinc-900 text-white'
              : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900'
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}
