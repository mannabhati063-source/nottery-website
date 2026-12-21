import { Sparkles } from 'lucide-react'
import { SectionHeading } from './section-heading'

const upcoming = [
  { name: '3D Halos', desc: 'Animated crown rings synced with your active theme' },
  { name: 'Custom Capes', desc: 'Flowing high-FPS capes visible to Nottery players' },
  { name: 'Animated Wings', desc: 'Lightweight back cosmetics with smooth flight physics' },
]

export function Cosmetics() {
  return (
    <section id="cosmetics" className="scroll-mt-16 border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Cosmetics · Coming Soon"
            title="Polishing every pixel before launch"
            description="We're reworking our 3D Halos, Wings, and Capes from the ground up so they look crisp and run with zero FPS drop."
          />
          <span className="inline-flex items-center gap-2 border border-primary/50 bg-primary/10 px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-primary">
            <Sparkles className="size-3.5" />
            In Development
          </span>
        </div>

        <ul className="grid gap-4 sm:grid-cols-3">
          {upcoming.map((item) => (
            <li
              key={item.name}
              className="flex flex-col justify-between gap-4 border border-border bg-card/60 p-6 opacity-85 transition-all hover:border-primary/40 hover:opacity-100"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-pixel text-lg font-bold">{item.name}</h3>
                <span className="border border-border bg-background px-2 py-0.5 font-mono text-[10px] uppercase text-muted-foreground">
                  Soon
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
