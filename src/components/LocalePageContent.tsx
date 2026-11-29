import { ChristmasHatStudio } from '@/components/ChristmasHatStudio'
import { Header } from '@/components/Header'
import { SEOContentSections } from '@/components/SEOContentSections'
import { getDictionary, type Locale } from '@/lib/i18n'

interface LocalePageContentProps {
  locale: Locale
}

export function LocalePageContent({ locale }: LocalePageContentProps) {
  const dict = getDictionary(locale)

  return (
    <div className="flex min-h-screen flex-col">
      <Header locale={locale} dict={dict} />
      <main className="flex-1 pb-6">
        <ChristmasHatStudio locale={locale} dict={dict} />
        <SEOContentSections locale={locale} dict={dict} />
      </main>
    </div>
  )
}
