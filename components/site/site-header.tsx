'use client'

import { useState } from 'react'
import { Download } from 'lucide-react'
import { Logo } from './logo'

const links = [
  { href: '#features', label: 'Features' },
  { href: '#mods', label: 'Mods' },
  { href: '#cosmetics', label: 'Cosmetics' },
  { href: '#faq', label: 'FAQ' },
]

const SITE_THEMES = [
  { name: 'CRIMSON', primary: '#e0202f', accent: '#ff6b4a', glow: 'rgb(224 32 47 / 0.55)', bg: '#0d0607', card: '#170a0c', border: '#3a1518', fg: '#fff1f1' },
  { name: 'LUNAR',   primary: '#ffffff', accent: '#d4d4d8', glow: 'rgb(255 255 255 / 0.25)', bg: '#101012', card: '#18181b', border: '#27272a', fg: '#09090b' },
  { name: 'ARCTIC',  primary: '#38bdf8', accent: '#7dd3fc', glow: 'rgb(56 189 248 / 0.50)', bg: '#060c12', card: '#0b1620', border: '#173047', fg: '#fff1f1' },
  { name: 'NEBULA',  primary: '#a855f7', accent: '#c084fc', glow: 'rgb(168 85 247 / 0.55)', bg: '#0c0612', card: '#160b21', border: '#32184a', fg: '#fff1f1' },
  { name: 'EMERALD', primary: '#10b981', accent: '#34d399', glow: 'rgb(16 185 129 / 0.50)', bg: '#050f0c', card: '#0a1c16', border: '#153d30', fg: '#fff1f1' },
]

export function SiteHeader() {
  const [idx, setIdx] = useState(0)
  const theme = SITE_THEMES[idx]

  function cycleTheme() {
    const next = (idx + 1) % SITE_THEMES.length
    setIdx(next)
    const t = SITE_THEMES[next]
    const r = document.documentElement.style
    r.setProperty('--primary', t.primary)
    r.setProperty('--primary-foreground', t.fg)
    r.setProperty('--ring', t.primary)
    r.setProperty('--accent', t.accent)
    r.setProperty('--glow', t.glow)
    r.setProperty('--background', t.bg)
    r.setProperty('--card', t.card)
    r.setProperty('--border', t.border)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Logo />
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2.5">
          <a href="https://discord.com" target="_blank" rel="noreferrer" aria-label="Discord" title="Discord" className="flex size-9 items-center justify-center border border-border bg-card text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-foreground">
            <svg viewBox="0 0 24 24" className="size-4 fill-current"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub" className="flex size-9 items-center justify-center border border-border bg-card text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-foreground">
            <svg viewBox="0 0 24 24" className="size-4 fill-current"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
          </a>
          <button onClick={cycleTheme} title="Switch launcher theme" className="flex items-center gap-2 border border-border bg-card px-3 py-2 font-mono text-xs font-bold text-foreground transition-all hover:border-primary active:scale-95">
            <span className="size-2.5 rounded-full bg-primary transition-colors" />
            {theme.name}
          </button>
          <a href="#download" className="pixel-shadow flex items-center gap-2 bg-primary px-4 py-2 font-pixel text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5 active:translate-y-0">
            <Download className="size-4" aria-hidden="true" />
            Download
          </a>
        </div>
      </div>
    </header>
  )
}
