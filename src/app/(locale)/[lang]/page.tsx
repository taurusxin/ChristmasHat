import { notFound } from 'next/navigation'
import { LocalePageContent } from '@/components/LocalePageContent'
import { isValidLocale, SUPPORTED_LOCALES } from '@/lib/i18n'

export const dynamicParams = false

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((lang) => ({ lang }))
}

export default async function LocalePage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!isValidLocale(lang)) {
    notFound()
  }

  return <LocalePageContent locale={lang} />
}
