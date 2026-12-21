'use client'

import { useEffect, useState } from 'react'

const keys = ['W', 'A', 'S', 'D']

export function HudOverlay() {
  const [pressed, setPressed] = useState<Record<string, boolean>>({ W: true })
  const [fps, setFps] = useState(412)
  const [cps, setCps] = useState(14)
  const [sprint, setSprint] = useState(true)

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const k = e.key === ' ' ? 'SPACE' : e.key.toUpperCase()
      if (['W', 'A', 'S', 'D', 'SPACE'].includes(k)) setPressed((p) => ({ ...p, [k]: true }))
    }
    const up = (e: KeyboardEvent) => {
      const k = e.key === ' ' ? 'SPACE' : e.key.toUpperCase()
      if (['W', 'A', 'S', 'D', 'SPACE'].includes(k)) setPressed((p) => ({ ...p, [k]: false }))
    }
    const click = () => setCps((c) => Math.min(20, c + 1))

    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('mousedown', click)

    const tick = setInterval(() => {
      setFps(405 + Math.floor(Math.random() * 24))
      setCps((c) => (c > 12 ? c - 1 : 12 + Math.floor(Math.random() * 4)))
    }, 650)

    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('mousedown', click)
      clearInterval(tick)
    }
  }, [])

  const toggleKey = (k: string) => setPressed((p) => ({ ...p, [k]: !p[k] }))

  return (
    <div className="hidden w-72 flex-col gap-3 font-pixel text-sm animate-in fade-in slide-in-from-right-6 duration-1000 lg:flex">
      <div className="flex flex-col gap-1 border border-border bg-background/75 p-3 backdrop-blur transition-all hover:border-primary/60 hover:shadow-[0_0_24px_-6px_var(--glow)]">
        <div className="flex justify-between"><span className="text-muted-foreground">FPS</span><span className="text-primary tabular-nums">{fps}</span></div>
        <div className="flex justify-between"><span className="text-muted-foreground">CPS</span><span className="tabular-nums">{cps} | 9</span></div>
        <div className="flex justify-between"><span className="text-muted-foreground">Ping</span><span>18ms</span></div>
        <div className="flex justify-between"><span className="text-muted-foreground">XYZ</span><span>-214 / 72 / 1088</span></div>
      </div>

      <div className="grid grid-cols-3 gap-1 self-start select-none">
        <span />
        <button type="button" onClick={() => toggleKey('W')} className={`flex size-10 items-center justify-center transition-all duration-100 active:scale-90 ${pressed.W ? 'bg-primary text-primary-foreground shadow-[0_0_16px_var(--glow)]' : 'border border-border bg-background/75 backdrop-blur hover:border-primary/50'}`}>{keys[0]}</button>
        <span />
        {keys.slice(1).map((key) => (
          <button type="button" key={key} onClick={() => toggleKey(key)} className={`flex size-10 items-center justify-center transition-all duration-100 active:scale-90 ${pressed[key] ? 'bg-primary text-primary-foreground shadow-[0_0_16px_var(--glow)]' : 'border border-border bg-background/75 backdrop-blur hover:border-primary/50'}`}>{key}</button>
        ))}
        <button type="button" onClick={() => toggleKey('SPACE')} className={`col-span-3 flex h-8 items-center justify-center text-xs transition-all duration-100 active:scale-95 ${pressed.SPACE ? 'bg-primary text-primary-foreground shadow-[0_0_16px_var(--glow)]' : 'border border-border bg-background/75 backdrop-blur hover:border-primary/50'}`}>SPACE</button>
      </div>

      <button type="button" onClick={() => setSprint((s) => !s)} className="flex items-center justify-between border border-accent/40 bg-background/75 p-3 backdrop-blur transition-all hover:border-accent">
        <span className="text-accent">Toggle Sprint</span>
        <span className="text-xs text-muted-foreground">{sprint ? '[ON]' : '[OFF]'}</span>
      </button>
    </div>
  )
}
