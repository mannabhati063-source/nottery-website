import { SiteHeader } from '@/components/site/site-header'
import { Hero } from '@/components/site/hero'
import { Features } from '@/components/site/features'
import { Mods } from '@/components/site/mods'
import { Cosmetics } from '@/components/site/cosmetics'
import { Download } from '@/components/site/download'
import { Faq } from '@/components/site/faq'
import { SiteFooter } from '@/components/site/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Features />
        <Mods />
        <Cosmetics />
        <Download />
        <Faq />
      </main>
      <SiteFooter />
    </>
  )
}
