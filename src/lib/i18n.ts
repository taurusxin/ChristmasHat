export const SITE_ORIGIN = 'https://tools.taurusxin.com'
export const BASE_PATH = '/hat'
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
