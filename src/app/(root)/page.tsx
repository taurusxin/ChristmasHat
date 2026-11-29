import { LocaleAutoRedirect } from '@/components/LocaleAutoRedirect'
import { LocalePageContent } from '@/components/LocalePageContent'
import { DEFAULT_LOCALE } from '@/lib/i18n'

export default function RootHomePage() {
  return (
    <>
      <LocaleAutoRedirect />
      <LocalePageContent locale={DEFAULT_LOCALE} />
    </>
  )
}
