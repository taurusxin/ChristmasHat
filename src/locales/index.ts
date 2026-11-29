import { de } from './de'
import { en } from './en'
import { es } from './es'
import { fr } from './fr'
import { ja } from './ja'
import { ko } from './ko'
import type { Dictionary, Locale, LocaleBundle, LocaleSEO } from './types'
import { zh } from './zh'
import { zhTw } from './zh-tw'

export type { Dictionary, FAQItem, FeatureItem, HowToStep, Locale, LocaleBundle, LocaleSEO } from './types'

/**
 * 所有已注册的语言包（新增语言只需在 src/locales/ 下新建文件并注册到此处即可）
 */
export const LOCALE_BUNDLES: Record<Locale, LocaleBundle> = {
  zh,
  'zh-tw': zhTw,
  en,
  ja,
  ko,
  es,
  fr,
  de,
}

export const LOCALE_LIST: readonly LocaleBundle[] = [
  zh,
  zhTw,
  en,
  ja,
  ko,
  es,
  fr,
  de,
]

export const SUPPORTED_LOCALES: readonly Locale[] = LOCALE_LIST.map((item) => item.code)
export const DEFAULT_LOCALE: Locale = 'zh'
export const FALLBACK_BROWSER_LOCALE: Locale = 'en'

export const LOCALE_STORAGE_KEY = 'hat-locale'

export function isValidLocale(value: string): value is Locale {
  return Object.prototype.hasOwnProperty.call(LOCALE_BUNDLES, value)
}

export function getLocaleBundle(locale: Locale): LocaleBundle {
  return LOCALE_BUNDLES[locale] ?? LOCALE_BUNDLES[DEFAULT_LOCALE]
}

export function getDictionary(locale: Locale): Dictionary {
  return getLocaleBundle(locale).dictionary
}

export function getLocaleSEO(locale: Locale): LocaleSEO {
  return getLocaleBundle(locale).seo
}

/**
 * 根据浏览器语言优先级列表（navigator.languages）匹配最合适的语言版本
 */
export function detectBrowserLocale(languages?: readonly string[]): Locale {
  const candidates =
    languages && languages.length > 0
      ? languages
      : typeof navigator !== 'undefined'
        ? navigator.languages?.length
          ? navigator.languages
          : [navigator.language]
        : []

  for (const raw of candidates) {
    if (!raw) continue
    const normalized = raw.toLowerCase().replace('_', '-')

    // 精确区分繁體中文与简体中文
    if (
      normalized.startsWith('zh-tw') ||
      normalized.startsWith('zh-hk') ||
      normalized.startsWith('zh-mo') ||
      normalized.startsWith('zh-hant')
    ) {
      return 'zh-tw'
    }
    if (normalized.startsWith('zh')) {
      return 'zh'
    }
    if (normalized.startsWith('ja')) {
      return 'ja'
    }
    if (normalized.startsWith('ko')) {
      return 'ko'
    }
    if (normalized.startsWith('es')) {
      return 'es'
    }
    if (normalized.startsWith('fr')) {
      return 'fr'
    }
    if (normalized.startsWith('de')) {
      return 'de'
    }
    if (normalized.startsWith('en')) {
      return 'en'
    }
  }

  return FALLBACK_BROWSER_LOCALE
}
