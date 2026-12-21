import Image from 'next/image'
import { Download, Play } from 'lucide-react'
import { HudOverlay } from './hud-overlay'

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0">
        <Image
          src="/images/hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover grayscale"
        />
        <div className="absolute inset-0 bg-primary/35 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-4 pt-24 pb-20 md:pt-32 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-xl flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <p className="w-fit border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
            {'v1.0 — Fabric 1.21.1 · 1.21.4 · 1.21.11'}
          </p>
          <h1 className="font-pixel text-5xl font-bold leading-none text-balance md:text-7xl">
            Get naughty with
            <br />
            <span className="text-primary glow-text">Nottery Client.</span>
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
            Nottery Client is a free, all-in-one Minecraft client with boosted FPS, bundled Sodium &amp; Lithium,
            glass ClickGUI, and cosmetics that make you stand out — without touching a single mod folder.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#download"
              className="pixel-shadow flex items-center gap-2 bg-primary px-6 py-3 font-pixel text-base font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <Download className="size-5" aria-hidden="true" />
              Download for free
            </a>
            <a
              href="#features"
              className="flex items-center gap-2 border border-border bg-card/60 px-6 py-3 text-sm font-medium backdrop-blur transition-colors hover:bg-card"
            >
              <Play className="size-4" aria-hidden="true" />
              See what&apos;s inside
            </a>
          </div>
          <p className="text-sm text-muted-foreground">
            Windows, macOS &amp; Linux · Fabric 1.21.1 – 1.21.11 · Join 1.8.9+ servers via ViaFabricPlus
          </p>
        </div>

        <HudOverlay />
      </div>
    </section>
  )
}
