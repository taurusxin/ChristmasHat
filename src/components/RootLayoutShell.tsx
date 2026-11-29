import type { ReactNode } from 'react'
import { GoogleAnalytics } from '@/components/GoogleAnalytics'
import type { Locale } from '@/lib/i18n'
import { generateStructuredData, seoConfigs } from '@/lib/seo'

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
  const seo = seoConfigs[locale]
  const structuredData = generateStructuredData(locale, isRoot)
  const htmlLang = locale === 'en' ? 'en' : 'zh-CN'

  return (
    <html lang={htmlLang} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        {/* Resource hints for faster hat asset and analytics loading */}
        <link rel="preconnect" href="https://assets.taurusxin.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://assets.taurusxin.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />

        {/* WeChat / QQ sharing microdata tags */}
        <meta itemProp="name" content={seo.itempropName} />
        <meta itemProp="description" content={seo.itempropDescription} />
        <meta itemProp="image" content={seo.itempropImage} />

        {/* Prevent theme flash on initial load */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />

        {/* Schema.org JSON-LD (@graph: WebApplication + HowTo + FAQPage + BreadcrumbList) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-red-50/30 text-slate-900 antialiased transition-colors dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 dark:text-slate-100">
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  )
}
