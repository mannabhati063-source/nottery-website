'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Gauge, Layers, ShieldCheck, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'

const features = [
  {
    icon: Gauge,
    title: 'Up to 2x+ more FPS',
    body: 'Bundled Sodium & Lithium optimize chunk meshing, entity culling, and server tick logic out of the box.',
  },
  {
    icon: Layers,
    title: '1.21.1 – 1.21.11 + 1.8.9 PvP',
    body: 'Launch modern Fabric builds in one click and join 1.8.9 servers seamlessly with built-in ViaFabricPlus.',
  },
  {
    icon: ShieldCheck,
    title: '100% Server-Safe',
    body: 'Only fair-play quality-of-life modules. Safe on Hypixel, Minemen, and competitive PvP networks.',
  },
  {
    icon: Zap,
    title: 'Glass ClickGUI & Themes',
    body: 'Customize every HUD widget and sync 12 color themes straight from Nottery Launcher.',
  },
]

const benchmarks = [
  { id: 'lobby', label: 'Crowded Lobby', vanilla: 148, nottery: 412, low1Vanilla: 62, low1Nottery: 245 },
  { id: 'pvp', label: 'Bedwars Fight', vanilla: 195, nottery: 485, low1Vanilla: 88, low1Nottery: 310 },
  { id: 'chunks', label: 'Chunk Loading', vanilla: 112, nottery: 360, low1Vanilla: 41, low1Nottery: 198 },
] as const

export function Features() {
  const [sceneId, setSceneId] = useState<(typeof benchmarks)[number]['id']>('lobby')
  const scene = benchmarks.find((b) => b.id === sceneId) ?? benchmarks[0]
  const boost = (scene.nottery / scene.vanilla).toFixed(1)

  return (
    <section id="features" className="scroll-mt-16 border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-24">
        <SectionHeading
          eyebrow="Why Nottery"
          title="Built for players who notice every frame"
          description="Everything you'd normally piece together from a dozen mods, tuned to work together out of the box."
        />

        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col border border-border bg-card">
            <div className="relative aspect-[16/9] overflow-hidden border-b border-border">
              <Image
                src="/images/gameplay.png"
                alt="First-person PvP gameplay in Nottery Client holding a diamond sword"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute top-3 right-3 border border-primary/50 bg-background/85 px-2.5 py-1 font-mono text-xs font-bold text-primary backdrop-blur">
                +{boost}x FPS BOOST
              </div>
              <div className="absolute bottom-3 left-3 border border-border bg-background/85 px-3 py-1 font-pixel text-sm backdrop-blur">
                <span className="text-muted-foreground">NOTTERY FPS </span>
                <span className="text-primary">{scene.nottery}</span>
              </div>
            </div>

            <div className="flex flex-col gap-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Benchmark Scenario
                </span>
                <div className="flex gap-1.5">
                  {benchmarks.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setSceneId(b.id)}
                      className={cn(
                        'border px-2.5 py-1 font-mono text-[11px] font-bold transition-colors',
                        sceneId === b.id
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-background text-muted-foreground hover:text-foreground',
                      )}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="font-bold text-foreground">Nottery Client (Sodium + Lithium)</span>
                    <span className="font-bold text-primary">{scene.nottery} FPS · 1% low {scene.low1Nottery}</span>
                  </div>
                  <div className="h-3 w-full bg-background p-0.5 border border-border">
                    <div
                      style={{ width: `${Math.min(100, (scene.nottery / 520) * 100)}%` }}
                      className="h-full bg-primary transition-all duration-500 ease-out"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between font-mono text-xs text-muted-foreground">
                    <span>Vanilla Minecraft 1.21</span>
                    <span>{scene.vanilla} FPS · 1% low {scene.low1Vanilla}</span>
                  </div>
                  <div className="h-3 w-full bg-background p-0.5 border border-border">
                    <div
                      style={{ width: `${Math.min(100, (scene.vanilla / 520) * 100)}%` }}
                      className="h-full bg-muted-foreground/40 transition-all duration-500 ease-out"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ul className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
            {features.map((feature) => (
              <li key={feature.title} className="flex flex-col gap-3 bg-card p-6 transition-colors hover:bg-card/80">
                <feature.icon className="size-6 text-primary" aria-hidden="true" />
                <h3 className="font-pixel text-lg font-bold">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
