import type { Metadata } from 'next'
import { BASE_PATH, dictionaries, SITE_ORIGIN, SITE_URL, type Locale } from './i18n'

interface LocaleSEO {
  title: string
  description: string
  keywords: string[]
  ogTitle: string
  ogDescription: string
  ogImage: string
  ogImageAlt: string
  twitterTitle: string
  twitterDescription: string
  twitterImage: string
  itempropName: string
  itempropDescription: string
  itempropImage: string
  ogLocale: string
  ogLocaleAlternate: string
  canonical: string
  appName: string
  alternateName: string
  currency: string
  inLanguage: string
}

export const seoConfigs: Record<Locale, LocaleSEO> = {
  zh: {
    title: '头像加圣诞帽 🎄 在线给头像加圣诞帽 - 免费高清无水印圣诞头像制作工具 | TaurusXin Tools',
    description:
      '免费在线头像加圣诞帽工具，提供 30+ 款高清圣诞帽素材，一键给照片和头像添加圣诞帽。纯浏览器本地处理保护隐私，支持多人合照叠加、自由拖拽缩放旋转，完美适配微信、QQ、抖音等社交平台，高清无水印下载！',
    keywords: [
      '头像加圣诞帽',
      '圣诞头像',
      '加圣诞帽',
      '圣诞帽制作',
      '圣诞帽生成器',
      '头像生成器',
      '圣诞节头像',
      '节日头像',
      '微信圣诞头像',
      'QQ圣诞头像',
      '抖音圣诞头像',
      '小红书圣诞头像',
      '免费圣诞帽工具',
      '在线图片编辑',
      '无水印圣诞帽',
      'Christmas hat generator',
    ],
    ogTitle: '头像加圣诞帽 🎄 想给谁戴圣诞帽就给谁戴',
    ogDescription: '免费在线工具，30+ 款高清圣诞帽一键添加，本地处理保护隐私，高清无水印下载！',
    ogImage: 'https://assets.taurusxin.com/tools/hats/og-image-zh.jpg',
    ogImageAlt: '头像加圣诞帽示例图',
    twitterTitle: '头像加圣诞帽 - 免费在线给头像加圣诞帽',
    twitterDescription: '免费在线头像加圣诞帽工具，30+ 款高清素材，自由调整位置与角度，高清无水印下载。',
    twitterImage: 'https://assets.taurusxin.com/tools/hats/twitter-image-zh.jpg',
    itempropName: '头像加圣诞帽 - 想给谁戴圣诞帽就给谁戴',
    itempropDescription: '免费在线工具，一键给头像加圣诞帽 🎄 节日氛围拉满，高清无水印！',
    itempropImage: 'https://assets.taurusxin.com/tools/hats/wechat-share-zh.jpg',
    ogLocale: 'zh_CN',
    ogLocaleAlternate: 'en_US',
    canonical: `${SITE_URL}/zh`,
    appName: '头像加圣诞帽',
    alternateName: 'Christmas Hat Generator',
    currency: 'CNY',
    inLanguage: 'zh-CN',
  },
  en: {
    title: 'Christmas Hat Generator 🎄 Add Santa Hat to Photos Online Free | TaurusXin Tools',
    description:
      'Free online Christmas hat generator with 30+ HD Santa hat stickers. Drag, resize, rotate, flip, and add multiple hats right in your browser with 100% privacy. Perfect for holiday avatars on Discord, X, Instagram, and WeChat — HD download, zero watermark!',
    keywords: [
      'Christmas hat generator',
      'Santa hat maker',
      'add Santa hat to photo',
      'holiday avatar creator',
      'Christmas profile picture',
      'festive photo editor',
      'free Christmas hat tool',
      'Santa hat sticker online',
      'Christmas avatar maker',
      'no watermark Santa hat',
    ],
    ogTitle: 'Christmas Hat Generator 🎄 Add Santa Hat to Your Photos',
    ogDescription:
      'Free online tool to add festive Santa hats to your photos. 30+ HD styles, 100% private local editing, zero watermark!',
    ogImage: 'https://assets.taurusxin.com/tools/hats/og-image-en.jpg',
    ogImageAlt: 'Christmas Hat Generator Example',
    twitterTitle: 'Christmas Hat Generator - Add Santa Hat to Photos Free',
    twitterDescription:
      'Free online Christmas hat generator with 30+ HD Santa hats. Private browser editing & instant watermark-free download!',
    twitterImage: 'https://assets.taurusxin.com/tools/hats/twitter-image-en.jpg',
    itempropName: 'Christmas Hat Generator - Add Santa Hat to Photos',
    itempropDescription: 'Free online tool. Add festive Christmas hats to your photos instantly 🎄',
    itempropImage: 'https://assets.taurusxin.com/tools/hats/share-image-en.jpg',
    ogLocale: 'en_US',
    ogLocaleAlternate: 'zh_CN',
    canonical: `${SITE_URL}/en`,
    appName: 'Christmas Hat Generator',
    alternateName: '头像加圣诞帽',
    currency: 'USD',
    inLanguage: 'en-US',
  },
}

const ALTERNATE_LANGUAGES = {
  zh: `${SITE_URL}/zh`,
  'zh-CN': `${SITE_URL}/zh`,
  'zh-Hans': `${SITE_URL}/zh`,
  en: `${SITE_URL}/en`,
  'en-US': `${SITE_URL}/en`,
  'x-default': `${SITE_URL}/`,
}

export function generateLocaleMetadata(locale: Locale, isRoot = false): Metadata {
  const config = seoConfigs[locale]
  const canonicalUrl = isRoot ? `${SITE_URL}/` : config.canonical

  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: config.title,
    description: config.description,
    keywords: config.keywords,
    authors: [{ name: 'TaurusXin', url: 'https://www.taurusxin.com/' }],
    creator: 'TaurusXin',
    publisher: 'TaurusXin Tools',
    generator: 'Next.js',
    applicationName: config.appName,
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
      title: config.appName,
    },
    formatDetection: {
      telephone: false,
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title: config.ogTitle,
      description: config.ogDescription,
      siteName: 'TaurusXin Tools',
      locale: config.ogLocale,
      alternateLocale: [config.ogLocaleAlternate],
      images: [
        {
          url: config.ogImage,
          width: 1200,
          height: 630,
          alt: config.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: config.twitterTitle,
      description: config.twitterDescription,
      creator: '@TaurusXin',
      site: '@TaurusXin',
      images: [
        {
          url: config.twitterImage,
          alt: config.ogImageAlt,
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
  const config = seoConfigs[locale]
  const dict = dictionaries[locale]
  const pageUrl = isRoot ? `${SITE_URL}/` : config.canonical

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${pageUrl}#webapp`,
        name: config.appName,
        alternateName: config.alternateName,
        description: config.description,
        url: pageUrl,
        image: config.ogImage,
        applicationCategory: 'DesignApplication',
        applicationSubCategory: 'PhotoEditor',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript and HTML5 Canvas.',
        softwareVersion: '2.0',
        inLanguage: isRoot ? ['zh-CN', 'en-US'] : config.inLanguage,
        isAccessibleForFree: true,
        featureList: dict.features.items.map((item) => item.title),
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: config.currency,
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
        name: dict.howTo.heading,
        description: dict.howTo.subheading,
        totalTime: 'PT1M',
        tool: {
          '@type': 'HowToTool',
          name: config.appName,
        },
        step: dict.howTo.items.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: step.title,
          text: step.description,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: dict.faq.items.map((faq) => ({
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
            name: config.appName,
            item: pageUrl,
          },
        ],
      },
    ],
  }
}
