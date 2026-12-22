import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Pixelify_Sans } from 'next/font/google'
import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })
const _pixelify = Pixelify_Sans({ subsets: ['latin'], weight: ['500', '700'] })

export const metadata: Metadata = {
  title: 'Nottery Client — Get Naughty with Nottery Client',
  description:
    'Nottery Client is a free Minecraft PvP client with boosted FPS, bundled Sodium & Lithium, glass ClickGUI, and one-click launching for Fabric 1.21.1 through 1.21.11.',
  icons: {
    icon: [
      { url: '/icon.png?v=2', media: '(prefers-color-scheme: light)' },
      { url: '/icon.png?v=2', media: '(prefers-color-scheme: dark)' },
      
    ],
    apple: '/icon.png?v=2',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0d0607',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
