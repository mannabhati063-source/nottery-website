'use client'

import { useEffect, useState } from 'react'
import { Apple, Check, CheckCircle2, Copy, Download as DownloadIcon, Monitor, Terminal, X } from 'lucide-react'
import { cn } from '@/lib/utils'

type OS = 'windows' | 'linux' | 'macos'

const FALLBACK_RELEASES = ['https:', '', 'github.com', 'mannabhati063-source', 'nottery-launcher', 'releases', 'latest'].join('/')
const GITHUB_API_LATEST = ['https:', '', 'https://github.com', 'repos', 'mannabhati063-source', 'nottery-launcher', 'releases', 'latest'].join('/')

const steps = [
  {
    num: '01',
    title: 'Download Launcher',
    desc: 'Grab the lightweight Nottery Launcher for Windows or Linux. No manual Java setup required.',
  },
  {
    num: '02',
    title: 'Sign in with Microsoft',
    desc: 'Authenticate securely using your official Minecraft: Java Edition account and manage saved skins.',
  },
  {
    num: '03',
    title: 'Any Version & Loader',
    desc: 'Play 1.8.9 to 1.21.11 across Fabric, Quilt, Forge, NeoForge, or Vanilla with built-in Modrinth search.',
  },
]

export function Download() {
  const [detectedOS, setDetectedOS] = useState<OS | null>(null)
  const [selectedOS, setSelectedOS] = useState<OS>('windows')
  const [showLinuxModal, setShowLinuxModal] = useState(false)
  const [copied, setCopied] = useState(false)
  const [assetUrls, setAssetUrls] = useState({
    windows: FALLBACK_RELEASES,
    linux: FALLBACK_RELEASES,
    deb: FALLBACK_RELEASES,
  })

  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase()
    const os: OS = ua.includes('linux') ? 'linux' : ua.includes('mac') ? 'macos' : 'windows'
    setDetectedOS(os)
    if (os !== 'macos') setSelectedOS(os)

    fetch(GITHUB_API_LATEST)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.assets) return
        let win = FALLBACK_RELEASES
        let appimage = FALLBACK_RELEASES
        let deb = FALLBACK_RELEASES
        for (const a of data.assets as { name: string; browser_download_url: string }[]) {
          if (a.name.endsWith('.exe')) win = a.browser_download_url
          else if (a.name.endsWith('.AppImage')) appimage = a.browser_download_url
          else if (a.name.endsWith('.deb')) deb = a.browser_download_url
        }
        setAssetUrls({ windows: win, linux: appimage, deb })
      })
      .catch(() => {})
  }, [])

  const platforms: {
    id: OS
    icon: typeof Monitor
    name: string
    file: string
    href: string
    comingSoon?: boolean
  }[] = [
    { id: 'windows', icon: Monitor, name: 'Windows', file: '.exe · .msi (64-bit)', href: assetUrls.windows },
    { id: 'linux', icon: Terminal, name: 'Linux', file: '.AppImage · .deb', href: assetUrls.linux },
    { id: 'macos', icon: Apple, name: 'macOS', file: 'Coming Soon', href: '#download', comingSoon: true },
  ]

  const activePlatform = platforms.find((p) => p.id === selectedOS) ?? platforms[0]
  const linuxCmd = 'chmod +x Nottery*.AppImage && ./Nottery*.AppImage'

  function handlePrimaryDownload() {
    if (activePlatform.id === 'linux') {
      setShowLinuxModal(true)
    }
  }

  function copyCommand() {
    navigator.clipboard.writeText(linuxCmd)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="download" className="scroll-mt-16 border-b border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 py-24 text-center">
        <div className="flex max-w-2xl flex-col items-center gap-4">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">Free forever</p>
          <h2 className="font-pixel text-4xl font-bold leading-tight text-balance md:text-6xl">
            Ready to <span className="text-primary">drop in?</span>
          </h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Sign in with your Microsoft account, pick any version from 1.8.9 to 1.21.11, and press
            play. Setup takes under a minute.
          </p>

          <a
            href={activePlatform.href}
            onClick={handlePrimaryDownload}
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
                <button
                  type="button"
                  disabled={platform.comingSoon}
                  onClick={() => {
                    if (!platform.comingSoon) setSelectedOS(platform.id)
                  }}
                  className={cn(
                    'relative flex h-full w-full flex-col items-center gap-3 p-6 transition-all duration-200',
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
                </button>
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

      {showLinuxModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setShowLinuxModal(false)}
        >
          <div
            className="pixel-shadow relative w-full max-w-lg border border-border bg-card p-6 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowLinuxModal(false)}
              aria-label="Close tutorial"
              className="absolute top-4 right-4 p-1.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="size-5" />
            </button>

            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
              <Terminal className="size-4" /> Linux Quick Start
            </div>
            <h3 className="mt-1 font-pixel text-2xl font-bold text-foreground">
              Your .AppImage download started!
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Open your terminal in your <span className="font-mono text-foreground">~/Downloads</span> folder and run this command to make it executable and launch:
            </p>

            <div className="mt-4 flex items-center justify-between gap-2 border border-border bg-background p-3 font-mono text-xs text-foreground">
              <code className="overflow-x-auto select-all">{linuxCmd}</code>
              <button
                type="button"
                onClick={copyCommand}
                className="shrink-0 inline-flex items-center gap-1.5 bg-primary px-3 py-1.5 font-sans text-xs font-bold text-primary-foreground transition hover:brightness-110"
              >
                {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="mt-4 space-y-1.5 border-t border-border pt-3 text-xs text-muted-foreground">
              <p>
                • On Ubuntu/Debian, you can also install the{' '}
.deb package
{' '}
directly.
• If AppImage asks for libfuse.so.2, install{' '}
(Arch) or{' '}
(Ubuntu).
)}
)
}
