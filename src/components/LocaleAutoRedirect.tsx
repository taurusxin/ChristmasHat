'use client'

import { useEffect } from 'react'
import { BASE_PATH, detectBrowserLocale, isValidLocale, LOCALE_STORAGE_KEY } from '@/lib/i18n'

/**
 * 访问根路径 /hat/ 时：
 * 1. 若用户此前手动切换过语言，优先跳转至已保存的语言版本；
 * 2. 否则根据浏览器语言列表（navigator.languages）自动匹配对应语言并跳转。
 * 使用完整 URL 跳转至 /hat/<lang>/，兼容 Nginx 静态目录部署与 Vercel 原生部署。
 */
export function LocaleAutoRedirect() {
  useEffect(() => {
    let target = ''

    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY)
      if (saved && isValidLocale(saved)) {
        target = saved
      }
    } catch {
      // Ignore storage access errors in privacy mode
    }

    if (!target) {
      target = detectBrowserLocale()
    }

    window.location.replace(`${BASE_PATH}/${target}/`)
  }, [])

  return null
}
