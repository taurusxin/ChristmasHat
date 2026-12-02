'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE ?? '').replace(/\/+$/, '')
const EXPLICIT_WS_URL = (process.env.NEXT_PUBLIC_WS_URL ?? '').trim()
const API_PREFIX = '/api/v1/hat'

export interface CounterPop {
  id: number
  delta: number
}

interface CounterPayload {
  type?: 'init' | 'increment' | 'online'
  count?: number
  delta?: number
  online?: number
  updatedAt?: string
}

function getHttpUrl(path: string): string {
  return `${API_BASE}${API_PREFIX}${path}`
}

function getWebSocketUrl(): string {
  if (EXPLICIT_WS_URL) {
    return EXPLICIT_WS_URL
  }
  if (API_BASE.startsWith('http://') || API_BASE.startsWith('https://')) {
    return `${API_BASE.replace(/^http/, 'ws')}${API_PREFIX}/ws`
  }
  if (typeof window === 'undefined') {
    return ''
  }
  if (process.env.NODE_ENV === 'development') {
    const devHost = window.location.hostname || '127.0.0.1'
    return `ws://${devHost}:8080${API_PREFIX}/ws`
  }
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
  return `${protocol}//${window.location.host}${API_PREFIX}/ws`
}

export function useHatCounter() {
  const [count, setCount] = useState<number | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [pops, setPops] = useState<CounterPop[]>([])
  const [bumpKey, setBumpKey] = useState(0)
  const [lastCreatedNumber, setLastCreatedNumber] = useState<number | null>(null)

  const countRef = useRef<number | null>(null)
  const popIdRef = useRef(0)
  const lastPoppedCountRef = useRef<number | null>(null)
  const timersRef = useRef<number[]>([])

  const triggerPop = useCallback((delta: number) => {
    const safeDelta = delta > 0 ? delta : 1
    const id = ++popIdRef.current
    setPops((prev) => [...prev.slice(-5), { id, delta: safeDelta }])
    setBumpKey((prev) => prev + 1)

    const timerId = window.setTimeout(() => {
      setPops((prev) => prev.filter((item) => item.id !== id))
    }, 1100)
    timersRef.current.push(timerId)
  }, [])

  const applyServerCount = useCallback(
    (nextCount: number, shouldAnimate: boolean, explicitDelta?: number) => {
      const prev = countRef.current
      if (prev !== null && nextCount < prev) {
        return
      }

      countRef.current = nextCount
      setCount(nextCount)

      if (shouldAnimate && lastPoppedCountRef.current !== nextCount) {
        const delta =
          explicitDelta && explicitDelta > 0
            ? explicitDelta
            : prev !== null && nextCount > prev
              ? nextCount - prev
              : 1
        lastPoppedCountRef.current = nextCount
        triggerPop(delta)
      }
    },
    [triggerPop]
  )

  // Initial HTTP fetch + resilient WebSocket subscription with exponential backoff
  useEffect(() => {
    let disposed = false
    let ws: WebSocket | null = null
    let reconnectTimer: number | null = null
    let retryAttempt = 0

    const fetchInitial = async () => {
      try {
        const res = await fetch(getHttpUrl('/count'), { cache: 'no-store' })
        if (!res.ok) return
        const data = (await res.json()) as CounterPayload
        if (!disposed && typeof data.count === 'number') {
          applyServerCount(data.count, false)
        }
      } catch {
        // Backend may not be deployed yet; stay gracefully hidden
      }
    }

    const scheduleReconnect = () => {
      if (disposed) return
      const delay = Math.min(1000 * Math.pow(2, retryAttempt), 30000)
      retryAttempt += 1
      reconnectTimer = window.setTimeout(() => {
        connectWebSocket()
      }, delay)
    }

    const connectWebSocket = () => {
      if (disposed) return
      const wsUrl = getWebSocketUrl()
      if (!wsUrl) return

      try {
        ws = new WebSocket(wsUrl)
      } catch {
        scheduleReconnect()
        return
      }

      ws.onopen = () => {
        if (disposed) {
          ws?.close()
          return
        }
        retryAttempt = 0
        setIsConnected(true)
      }

      ws.onmessage = (event) => {
        if (disposed) return
        try {
          const msg = JSON.parse(String(event.data)) as CounterPayload
          if (typeof msg.count !== 'number') return

          if (msg.type === 'increment') {
            applyServerCount(msg.count, true, msg.delta ?? 1)
          } else {
            applyServerCount(msg.count, false)
          }
        } catch {
          // Ignore malformed frames
        }
      }

      ws.onerror = () => {
        ws?.close()
      }

      ws.onclose = () => {
        if (disposed) return
        setIsConnected(false)
        scheduleReconnect()
      }
    }

    void fetchInitial()
    connectWebSocket()

    const handleOnline = () => {
      if (!disposed && (!ws || ws.readyState === WebSocket.CLOSED)) {
        if (reconnectTimer !== null) {
          window.clearTimeout(reconnectTimer)
          reconnectTimer = null
        }
        retryAttempt = 0
        void fetchInitial()
        connectWebSocket()
      }
    }

    window.addEventListener('online', handleOnline)

    return () => {
      disposed = true
      window.removeEventListener('online', handleOnline)
      if (reconnectTimer !== null) {
        window.clearTimeout(reconnectTimer)
      }
      for (const t of timersRef.current) {
        window.clearTimeout(t)
      }
      timersRef.current = []
      if (ws) {
        ws.onclose = null
        ws.onerror = null
        ws.close()
      }
    }
  }, [applyServerCount])

  const reportCreation = useCallback(async () => {
    try {
      const res = await fetch(getHttpUrl('/increment'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      })
      if (!res.ok) return
      const data = (await res.json()) as CounterPayload
      if (typeof data.count === 'number') {
        setLastCreatedNumber(data.count)
        applyServerCount(data.count, true, 1)
      }
    } catch {
      // Non-blocking: creation succeeds locally even if counter backend is unreachable
    }
  }, [applyServerCount])

  return {
    count,
    isConnected,
    pops,
    bumpKey,
    lastCreatedNumber,
    reportCreation,
  }
}
