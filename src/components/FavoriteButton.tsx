'use client'

interface FavoriteButtonProps {
  isFavorite: boolean
  onClick: () => void
  size?: 'sm' | 'md'
}

export default function FavoriteButton({ isFavorite, onClick, size = 'md' }: FavoriteButtonProps) {
  const sizeClasses = size === 'sm' ? 'h-6 w-6' : 'h-8 w-8'

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
      className={`inline-flex items-center justify-center rounded-full transition-colors hover:bg-zinc-100 ${sizeClasses}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className={`${size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} transition-colors ${
          isFavorite ? 'fill-red-500 text-red-500' : 'fill-none text-zinc-400 hover:text-red-400'
        }`}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  )
}
