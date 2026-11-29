'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { detectBrowserLocale, isValidLocale, LOCALE_STORAGE_KEY } from '@/lib/i18n'

/**
 * 访问根路径 /hat/ 时：
 * 1. 若用户此前手动切换过语言，优先跳转至已保存的语言版本；
 * 2. 否则根据浏览器语言列表（navigator.languages）自动匹配对应语言并跳转。
 * 搜索引擎爬虫仍可在 /hat/ 直接读取完整预渲染内容。
 */
export function LocaleAutoRedirect() {
  const router = useRouter()

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY)
      if (saved && isValidLocale(saved)) {
        router.replace(`/${saved}`)
        return
      }
    } catch {
      // Ignore storage access errors in privacy mode
    }

    const detected = detectBrowserLocale()
    router.replace(`/${detected}`)
  }, [router])

  return null
}
