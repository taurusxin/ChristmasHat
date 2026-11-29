'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

/**
 * On the root /hat/ route, detect non-Chinese browsers and softly navigate to /hat/en.
 * Chinese browsers stay on /hat/ (or navigate to /hat/zh), keeping the page immediately interactive
 * and ensuring crawlers always receive rich pre-rendered content at /hat/.
 */
export function LocaleAutoRedirect() {
  const router = useRouter()

  useEffect(() => {
    const lang = navigator.language?.toLowerCase() || ''
    if (lang && !lang.startsWith('zh')) {
      router.replace('/en')
    }
  }, [router])

  return null
}
