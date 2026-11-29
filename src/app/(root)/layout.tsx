import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { RootLayoutShell } from '@/components/RootLayoutShell'
import { DEFAULT_LOCALE } from '@/lib/i18n'
import { generateLocaleMetadata } from '@/lib/seo'
import '../globals.css'

export const metadata: Metadata = generateLocaleMetadata(DEFAULT_LOCALE, true)

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#c41e3a' },
    { media: '(prefers-color-scheme: dark)', color: '#8b1a2e' },
  ],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <RootLayoutShell locale={DEFAULT_LOCALE} isRoot>
      {children}
    </RootLayoutShell>
  )
}
