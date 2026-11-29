'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Script from 'next/script'
import { GA_MEASUREMENT_ID, trackPageView } from '@/lib/analytics'
import { BASE_PATH } from '@/lib/i18n'

export function GoogleAnalytics() {
  const pathname = usePathname()

  useEffect(() => {
    if (!pathname) return
    const fullPath = pathname.startsWith(BASE_PATH) ? pathname : `${BASE_PATH}${pathname}`
    trackPageView(fullPath, document.title)
  }, [pathname])

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  )
}
