import type { Metadata } from 'next'
import {
  BASE_PATH,
  getLocaleBundle,
  LOCALE_LIST,
  SITE_ORIGIN,
  SITE_URL,
  type Locale,
} from './i18n'

function buildAlternateLanguages(): Record<string, string> {
  const alternates: Record<string, string> = {}
  for (const bundle of LOCALE_LIST) {
    const url = `${SITE_URL}/${bundle.code}/`
    for (const hreflang of bundle.hreflangs) {
      alternates[hreflang] = url
    }
  }
  alternates['x-default'] = `${SITE_URL}/`
  return alternates
}

export function resolveShareAssetUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl
  }
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  return `${SITE_URL}${normalized}`
}

export const ALTERNATE_LANGUAGES = buildAlternateLanguages()

export function generateLocaleMetadata(locale: Locale, isRoot = false): Metadata {
  const { seo } = getLocaleBundle(locale)
  const canonicalUrl = isRoot ? `${SITE_URL}/` : `${SITE_URL}/${locale}/`
  const ogImageUrl = resolveShareAssetUrl(seo.ogImage)
  const twitterImageUrl = resolveShareAssetUrl(seo.twitterImage)
  const wechatImageUrl = resolveShareAssetUrl(seo.itempropImage)
  const alternateOgLocales = LOCALE_LIST.map((item) => item.seo.ogLocale).filter(
    (ogLoc) => ogLoc !== seo.ogLocale
  )

  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    authors: [{ name: 'TaurusXin', url: 'https://www.taurusxin.com/' }],
    creator: 'TaurusXin',
    publisher: 'TaurusXin Tools',
    generator: 'Next.js',
    applicationName: seo.appName,
    category: 'DesignApplication',
    alternates: {
      canonical: canonicalUrl,
      languages: ALTERNATE_LANGUAGES,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    icons: {
      icon: [
        { url: `${BASE_PATH}/favicon.ico` },
        { url: `${BASE_PATH}/favicon-32x32.png`, sizes: '32x32', type: 'image/png' },
        { url: `${BASE_PATH}/favicon-16x16.png`, sizes: '16x16', type: 'image/png' },
      ],
      apple: [{ url: `${BASE_PATH}/apple-touch-icon.png`, sizes: '180x180', type: 'image/png' }],
      other: [
        {
          rel: 'mask-icon',
          url: `${BASE_PATH}/safari-pinned-tab.svg`,
          color: '#c41e3a',
        },
      ],
    },
    manifest: `${BASE_PATH}/site.webmanifest`,
    appleWebApp: {
      capable: true,
      statusBarStyle: 'black-translucent',
      title: seo.appName,
    },
    formatDetection: {
      telephone: false,
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title: seo.ogTitle,
      description: seo.ogDescription,
      siteName: 'TaurusXin Tools',
      locale: seo.ogLocale,
      alternateLocale: alternateOgLocales,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: seo.ogImageAlt,
          type: 'image/jpeg',
        },
        {
          url: wechatImageUrl,
          width: 400,
          height: 400,
          alt: seo.ogImageAlt,
          type: 'image/jpeg',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.twitterTitle,
      description: seo.twitterDescription,
      creator: '@TaurusXin',
      site: '@TaurusXin',
      images: [
        {
          url: twitterImageUrl,
          alt: seo.ogImageAlt,
        },
      ],
    },
    other: {
      baiduspider: 'index, follow',
      bingbot: 'index, follow',
      copyright: `© ${new Date().getFullYear()} TaurusXin Tools`,
      'msapplication-TileColor': '#c41e3a',
      'msapplication-config': `${BASE_PATH}/browserconfig.xml`,
      'mobile-web-app-capable': 'yes',
    },
  }
}

export function generateStructuredData(locale: Locale, isRoot = false) {
  const { seo, dictionary } = getLocaleBundle(locale)
  const pageUrl = isRoot ? `${SITE_URL}/` : `${SITE_URL}/${locale}/`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${pageUrl}#webapp`,
        name: seo.appName,
        alternateName: seo.alternateName,
        description: seo.description,
        url: pageUrl,
        image: resolveShareAssetUrl(seo.ogImage),
        applicationCategory: 'DesignApplication',
        applicationSubCategory: 'PhotoEditor',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript and HTML5 Canvas.',
        softwareVersion: '2.0',
        inLanguage: isRoot ? LOCALE_LIST.map((item) => item.seo.inLanguage) : seo.inLanguage,
        isAccessibleForFree: true,
        featureList: dictionary.features.items.map((item) => item.title),
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: seo.currency,
        },
        author: {
          '@type': 'Person',
          name: 'TaurusXin',
          url: 'https://www.taurusxin.com/',
        },
      },
      {
        '@type': 'HowTo',
        '@id': `${pageUrl}#howto`,
        name: dictionary.howTo.heading,
        description: dictionary.howTo.subheading,
        totalTime: 'PT1M',
        tool: {
          '@type': 'HowToTool',
          name: seo.appName,
        },
        step: dictionary.howTo.items.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: step.title,
          text: step.description,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: dictionary.faq.items.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'TaurusXin Tools',
            item: SITE_ORIGIN,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: seo.appName,
            item: pageUrl,
          },
        ],
      },
    ],
  }
}
