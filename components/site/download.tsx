'use client'

import { useEffect, useState } from 'react'
import { Apple, CheckCircle2, Download as DownloadIcon, Monitor, Terminal } from 'lucide-react'
import { cn } from '@/lib/utils'

type OS = 'windows' | 'linux' | 'macos'

const RELEASES_URL = ['https://', 'https://github.com'].join('')

const platforms: {
  id: OS
  icon: typeof Monitor
  name: string
  file: string
  href: string
  comingSoon?: boolean
}[] = [
  { id: 'windows', icon: Monitor, name: 'Windows', file: '.exe · .msi (64-bit)', href: RELEASES_URL },
  { id: 'linux', icon: Terminal, name: 'Linux', file: '.AppImage · .deb', href: RELEASES_URL },
  { id: 'macos', icon: Apple, name: 'macOS', file: 'Coming Soon', href: '#download', comingSoon: true },
]

const steps = [
  {
    num: '01',
    title: 'Download Launcher',
    desc: 'Grab the lightweight Nottery Launcher for your OS. No manual Java or Fabric setup required.',
  },
  {
    num: '02',
    title: 'Sign in with Microsoft',
    desc: 'Authenticate securely using your official Minecraft: Java Edition account.',
  },
  {
    num: '03',
    title: 'Pick Version & Launch',
    desc: 'Select 1.21.1, 1.21.4, or 1.21.11—Sodium, Lithium, and ViaFabricPlus load automatically.',
  },
]

export function Download() {
  const [detectedOS, setDetectedOS] = useState<OS | null>(null)
  const [selectedOS, setSelectedOS] = useState<OS>('windows')

  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase()
    const os: OS = ua.includes('linux') ? 'linux' : ua.includes('mac') ? 'macos' : 'windows'
    setDetectedOS(os)
    if (os !== 'macos') setSelectedOS(os)
  }, [])

  const activePlatform = platforms.find((p) => p.id === selectedOS) ?? platforms[0]

  return (
    <section id="download" className="scroll-mt-16 border-b border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 py-24 text-center">
        <div className="flex max-w-2xl flex-col items-center gap-4">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">Free forever</p>
          <h2 className="font-pixel text-4xl font-bold leading-tight text-balance md:text-6xl">
            Ready to <span className="text-primary">drop in?</span>
          </h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Sign in with your Microsoft account, pick a version, and press play. Setup takes under a
            minute.
          </p>

          <a
            href={activePlatform.href}
            target="_blank"
            rel="noreferrer"
            className="pixel-shadow mt-2 inline-flex items-center gap-3 bg-primary px-8 py-4 font-pixel text-lg font-bold text-primary-foreground transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <DownloadIcon className="size-5" aria-hidden="true" />
            Download for {activePlatform.name}
            <span className="border-l border-primary-foreground/30 pl-3 font-mono text-xs font-normal opacity-85">
              {activePlatform.file.split('·')[0].trim()}
            </span>
          </a>
        </div>

        <ul className="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
          {platforms.map((platform) => {
            const isDetected = platform.id === detectedOS
            const isSelected = platform.id === selectedOS && !platform.comingSoon
            return (
              <li key={platform.id}>
                <a
                  href={platform.href}
                  target={platform.comingSoon ? undefined : '_blank'}
                  rel={platform.comingSoon ? undefined : 'noreferrer'}
                  onClick={(e) => {
                    if (platform.comingSoon) {
                      e.preventDefault()
                      return
                    }
                    setSelectedOS(platform.id)
                  }}
                  className={cn(
                    'relative flex h-full flex-col items-center gap-3 p-6 transition-all duration-200',
                    platform.comingSoon
                      ? 'cursor-not-allowed border border-border/50 bg-background/40 opacity-60'
                      : isSelected
                        ? 'pixel-shadow bg-primary text-primary-foreground hover:-translate-y-1'
                        : 'border border-border bg-background hover:-translate-y-1 hover:border-primary/60',
                  )}
                >
                  {isDetected && !platform.comingSoon && (
                    <span
                      className={cn(
                        'absolute top-2.5 right-2.5 flex items-center gap-1 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider',
                        isSelected ? 'bg-black/25 text-primary-foreground' : 'bg-primary/15 text-primary',
                      )}
                    >
                      <CheckCircle2 className="size-3" />
                      Detected
                    </span>
                  )}
                  <platform.icon className="size-8" aria-hidden="true" />
                  <span className="font-pixel text-xl font-bold">{platform.name}</span>
                  <span
                    className={cn(
                      'text-xs',
                      isSelected ? 'text-primary-foreground/85' : 'text-muted-foreground',
                    )}
                  >
                    {platform.file}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>

        <div className="grid w-full max-w-4xl gap-4 border-t border-border pt-10 text-left sm:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.num}
              className="flex flex-col gap-2 border border-border bg-background/60 p-5 transition-colors hover:border-primary/50"
            >
              <span className="font-mono text-xs font-bold text-primary">STEP {step.num}</span>
              <h3 className="font-pixel text-lg font-bold">{step.title}</h3>
              <p className="text-xs leading-relaxed text-muted-foreground">{step.desc}</p>
            </div>
          ))}
        </div>

        <p className="text-sm text-muted-foreground">
          Requires Minecraft: Java Edition. Not affiliated with Mojang or Microsoft.
        </p>
      </div>
    </section>
  )
}
