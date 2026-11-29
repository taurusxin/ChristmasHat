import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { RootLayoutShell } from '@/components/RootLayoutShell'
import { isValidLocale, SUPPORTED_LOCALES } from '@/lib/i18n'
import { generateLocaleMetadata } from '@/lib/seo'
import '../../globals.css'

export const dynamicParams = false

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((lang) => ({ lang }))
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#c41e3a' },
    { media: '(prefers-color-scheme: dark)', color: '#8b1a2e' },
  ],
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  if (!isValidLocale(lang)) {
    return {}
  }
  return generateLocaleMetadata(lang, false)
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!isValidLocale(lang)) {
    notFound()
  }

  return <RootLayoutShell locale={lang}>{children}</RootLayoutShell>
}
