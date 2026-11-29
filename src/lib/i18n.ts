const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '/hat'

export const SITE_ORIGIN = (process.env.NEXT_PUBLIC_SITE_ORIGIN ?? 'https://tools.taurusxin.com').replace(
  /\/+$/,
  ''
)
export const BASE_PATH = rawBasePath === '/' ? '' : rawBasePath.replace(/\/+$/, '')
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`

export {
  DEFAULT_LOCALE,
  FALLBACK_BROWSER_LOCALE,
  LOCALE_BUNDLES,
  LOCALE_LIST,
  LOCALE_STORAGE_KEY,
  SUPPORTED_LOCALES,
  detectBrowserLocale,
  getDictionary,
  getLocaleBundle,
  getLocaleSEO,
  isValidLocale,
} from '@/locales'

export type {
  Dictionary,
  FAQItem,
  FeatureItem,
  HowToStep,
  Locale,
  LocaleBundle,
  LocaleSEO,
} from '@/locales'
