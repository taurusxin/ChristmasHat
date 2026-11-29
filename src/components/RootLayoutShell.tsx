import type { ReactNode } from 'react'
import { GoogleAnalytics } from '@/components/GoogleAnalytics'
import { BASE_PATH, getLocaleBundle, type Locale } from '@/lib/i18n'
import { generateStructuredData, resolveShareAssetUrl } from '@/lib/seo'

interface RootLayoutShellProps {
  locale: Locale
  isRoot?: boolean
  children: ReactNode
}

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var mode = localStorage.getItem('hat-theme') || 'system';
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (mode === 'dark' || (mode === 'system' && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`

export function RootLayoutShell({ locale, isRoot = false, children }: RootLayoutShellProps) {
  const { dictionary, seo } = getLocaleBundle(locale)
  const structuredData = generateStructuredData(locale, isRoot)
  const wechatShareImageUrl = resolveShareAssetUrl(seo.itempropImage)
  const wechatShareLocalSrc = seo.itempropImage.startsWith('http')
    ? seo.itempropImage
    : `${BASE_PATH}${seo.itempropImage}`

  return (
    <html lang={dictionary.htmlLang} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        {/* Resource hints for faster CDN hat asset and analytics loading */}
        <link rel="preconnect" href="https://cdn.taurusxin.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://cdn.taurusxin.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />

        {/* WeChat / QQ sharing microdata tags */}
        <meta itemProp="name" content={seo.itempropName} />
        <meta itemProp="description" content={seo.itempropDescription} />
        <meta itemProp="image" content={wechatShareImageUrl} />
        <link rel="image_src" href={wechatShareImageUrl} />

        {/* Prevent theme flash on initial load */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />

        {/* Schema.org JSON-LD (@graph: WebApplication + HowTo + FAQPage + BreadcrumbList) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-red-50/30 text-slate-900 antialiased transition-colors dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 dark:text-slate-100">
        {/* First >= 300x300 in-DOM thumbnail for WeChat built-in browser share cards & Moments */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            width: 0,
            height: 0,
            overflow: 'hidden',
            opacity: 0,
            pointerEvents: 'none',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={wechatShareLocalSrc} alt="" width={400} height={400} />
        </div>
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  )
}
