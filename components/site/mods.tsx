'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'

const categories = {
  PvP: ['Keystrokes', 'CPS Counter', 'Hit Color', 'Toggle Sprint', 'Reach Display', 'Armor Status', 'Combo Counter', 'Old Animations'],
  HUD: ['FPS Display', 'Coordinates', 'Potion Effects', 'Scoreboard', 'Direction HUD', 'Ping Display', 'Clock', 'Item Counter'],
  Visual: ['Zoom', 'Freelook', 'Fullbright', 'Custom Crosshair', 'Block Outline', 'Particles', 'Iris Shaders', 'Time Changer'],
  Utility: ['Auto GG', 'Chat Tweaks', 'Waypoints', 'ViaFabricPlus', 'Sodium', 'Lithium', 'Pack Tweaks', 'Quickplay'],
} as const

type Category = keyof typeof categories

export function Mods() {
  const [active, setActive] = useState<Category>('PvP')
  const [disabled, setDisabled] = useState<Record<string, boolean>>({})

  const toggleMod = (mod: string) => setDisabled((d) => ({ ...d, [mod]: !d[mod] }))

  return (
    <section id="mods" className="block-grid scroll-mt-16 border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 bg-background/90 px-4 py-24">
        <SectionHeading
          eyebrow="Built-in & bundled mods"
          title="Toggle it on. That's it."
          description="No manual jar hunting or version conflicts. Click any module below to preview, or drag every HUD element in-game."
        />

        <div className="flex flex-col gap-6">
          <div role="tablist" aria-label="Mod categories" className="flex flex-wrap gap-2">
            {(Object.keys(categories) as Category[]).map((category) => (
              <button
                key={category}
                role="tab"
                id={`tab-${category}`}
                aria-selected={active === category}
                aria-controls="mods-panel"
                onClick={() => setActive(category)}
                className={cn(
                  'border px-4 py-2 font-pixel text-sm font-bold transition-all active:scale-95',
                  active === category
                    ? 'pixel-shadow border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-muted-foreground hover:-translate-y-0.5 hover:text-foreground',
                )}
              >
                {category}
              </button>
            ))}
          </div>

          <ul id="mods-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {categories[active].map((mod) => {
              const isOn = !disabled[mod]
              return (
                <li key={mod}>
                  <button
                    type="button"
                    onClick={() => toggleMod(mod)}
                    className={cn(
                      'flex w-full items-center justify-between gap-3 border px-4 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-95',
                      isOn ? 'border-border bg-card hover:border-primary/60' : 'border-border/50 bg-card/40 opacity-60',
                    )}
                  >
                    <span className="text-sm font-medium">{mod}</span>
                    <span aria-hidden="true" className={cn('flex h-5 w-9 shrink-0 items-center p-0.5 transition-colors', isOn ? 'justify-end bg-primary' : 'justify-start bg-muted')}>
                      <span className="size-4 bg-primary-foreground transition-transform" />
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
