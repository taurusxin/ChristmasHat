'use client'

import { useCallback, useMemo, useState } from 'react'
import { HAT_LIST } from '@/config/hats'
import { BASE_PATH } from '@/lib/i18n'

const isDev = process.env.NODE_ENV === 'development'

function convertToProxyUrl(url: string): string {
  if (!isDev) return url
  if (url.startsWith('https://cdn.taurusxin.com')) {
    return url.replace('https://cdn.taurusxin.com', `${BASE_PATH}/proxy/cdn`)
  }
  if (url.startsWith('https://assets.taurusxin.com')) {
    return url.replace('https://assets.taurusxin.com', `${BASE_PATH}/proxy/assets`)
  }
  if (url.startsWith('https://tools.taurusxin.com')) {
    return url.replace('https://tools.taurusxin.com', `${BASE_PATH}/proxy/tools`)
  }
  return url
}

export function useHatManager() {
  const hatList = useMemo(() => HAT_LIST.map(convertToProxyUrl), [])
  const [currentHat, setCurrentHat] = useState(0)

  const selectHat = useCallback((index: number) => {
    setCurrentHat(index)
  }, [])

  return {
    hatList,
    currentHat,
    selectHat,
  }
}
