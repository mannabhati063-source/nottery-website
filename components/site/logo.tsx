import Link from 'next/link'

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Nottery Client home">
      <span
        aria-hidden="true"
        className="pixel-shadow flex size-8 items-center justify-center bg-primary text-primary-foreground"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none">
          <path d="M12 2L4 9.5L10.5 22L12 14.5L12 2Z" fill="currentColor" />
          <path d="M12 2L20 9.5L13.5 22L12 14.5L12 2Z" fill="currentColor" fillOpacity="0.55" />
        </svg>
      </span>
      <span className="font-pixel text-lg font-bold tracking-wide">
        Nottery<span className="text-primary"> Client</span>
      </span>
    </Link>
  )
}
