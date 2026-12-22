import { NextRequest, NextResponse } from 'next/server'

export const revalidate = 60

export async function GET(req: NextRequest) {
  const os = req.nextUrl.searchParams.get('os')
  const jar = req.nextUrl.searchParams.get('jar')
  const fallback = 'https://github.com/mannabhati063-source/nottery-launcher/releases'

  try {
    if (jar) {
      const res = await fetch(
        'https://api.github.com/repos/mannabhati063-source/nottery-launcher/releases/tags/client-jar',
        { headers: { 'User-Agent': 'NotteryWebsite' }, next: { revalidate: 60 } }
      )
      if (res.ok) {
        const data = await res.json()
        const assets: { name: string; browser_download_url: string }[] = data.assets || []
        const match = assets.find((a) => a.name.includes(jar) && a.name.endsWith('.jar'))
        if (match?.browser_download_url) {
          return NextResponse.redirect(match.browser_download_url)
        }
      }
      return NextResponse.redirect('https://github.com/mannabhati063-source/nottery-launcher/releases/tag/client-jar')
    }

    const targetOs = os || 'windows'
    const res = await fetch(
      'https://api.github.com/repos/mannabhati063-source/nottery-launcher/releases/latest',
      { headers: { 'User-Agent': 'NotteryWebsite' }, next: { revalidate: 60 } }
    )
    if (!res.ok) return NextResponse.redirect(fallback)
    const data = await res.json()
    const assets: { name: string; browser_download_url: string }[] = data.assets || []

    const ext = targetOs === 'linux' ? '.AppImage' : targetOs === 'deb' ? '.deb' : '.exe'
    const match = assets.find((a) => a.name.endsWith(ext))
    if (match?.browser_download_url) {
      return NextResponse.redirect(match.browser_download_url)
    }
  } catch {}

  return NextResponse.redirect(fallback)
}
