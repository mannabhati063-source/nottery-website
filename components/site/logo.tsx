import Link from 'next/link'

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Nottery Client home">
      <img
        src="/icon.png"
        alt=""
        width={32}
        height={32}
        style={{ imageRendering: 'pixelated' }}
        className="size-8 object-contain drop-shadow-[0_0_12px_var(--glow)]"
      />
      <span className="font-pixel text-lg font-bold tracking-wide">
        Nottery<span className="text-primary"> Client</span>
      </span>
    </Link>
  )
}
