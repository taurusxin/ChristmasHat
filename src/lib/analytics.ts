export const GA_MEASUREMENT_ID = 'G-EZMGDNKEH4'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export function trackPageView(path: string, title?: string) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('config', GA_MEASUREMENT_ID, {
    page_path: path,
    ...(title ? { page_title: title } : {}),
  })
}

export function trackEvent(
  eventName:
    | 'avatar_upload'
    | 'hat_select'
    | 'hat_add_extra'
    | 'hat_flip'
    | 'avatar_preview'
    | 'avatar_download'
    | 'language_switch'
    | 'blog_click',
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('event', eventName, params)
}
