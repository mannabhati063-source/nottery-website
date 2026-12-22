import { NextRequest, NextResponse } from 'next/server'

export const revalidate = 60

export async function GET(req: NextRequest) {
  const os = req.nextUrl.searchParams.get('os') || 'windows'
  const fallback = 'https://github.com/mannabhati063-source/nottery-launcher/releases/latest'

  try {
    const res = await fetch(
      'https://api.github.com/repos/mannabhati063-source/nottery-launcher/releases/latest',
      { headers: { 'User-Agent': 'NotteryWebsite' }, next: { revalidate: 60 } }
    )
    if (!res.ok) return NextResponse.redirect(fallback)
    const data = await res.json()
    const assets: { name: string; browser_download_url: string }[] = data.assets || []

    const ext = os === 'linux' ? '.AppImage' : os === 'deb' ? '.deb' : '.exe'
    const match = assets.find((a) => a.name.endsWith(ext))
    if (match?.browser_download_url) {
      return NextResponse.redirect(match.browser_download_url)
    }
  } catch {}

  return NextResponse.redirect(fallback)
}
