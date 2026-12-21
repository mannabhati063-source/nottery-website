import { Plus } from 'lucide-react'
import { SectionHeading } from './section-heading'

const faqs = [
  {
    q: 'Is Nottery Client free?',
    a: 'Yes. The launcher, every performance mod, 3D Halos, Wings, Capes, and all 12 themes are 100% free with no store paywalls.',
  },
  {
    q: 'Will I get banned for using it?',
    a: 'Nottery only ships fair-play mods that are allowed on major servers like Hypixel. We never include hacks, reach, or autoclickers.',
  },
  {
    q: 'Which Minecraft versions are supported?',
    a: 'Native Fabric 1.21.1, 1.21.4, and 1.21.11, with bundled ViaFabricPlus so you can connect to 1.8.9 through 1.21.11 servers.',
  },
  {
    q: 'Can I use my own resource packs and shaders?',
    a: 'Absolutely. Open your version\'s instance folder in one click from the launcher and drop in any resource packs or Iris shaders.',
  },
  {
    q: 'Do I need a premium Minecraft account?',
    a: 'Yes, you need a legitimate Minecraft: Java Edition account. You sign in securely through Microsoft.',
  },
]

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-24 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" />
        <div className="flex flex-col border-t border-border">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-pixel text-lg font-bold [&::-webkit-details-marker]:hidden">
                {faq.q}
                <Plus
                  className="size-5 shrink-0 text-primary transition-transform group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-5 leading-relaxed text-muted-foreground">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
