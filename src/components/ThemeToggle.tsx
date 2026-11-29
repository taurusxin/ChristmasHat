'use client'

import { useEffect, useState } from 'react'
import { Monitor, Moon, Sun } from 'lucide-react'

type ThemeMode = 'system' | 'light' | 'dark'

interface ThemeToggleProps {
  labels: {
    system: string
    light: string
    dark: string
  }
}

function applyTheme(mode: ThemeMode) {
  const root = document.documentElement
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  const isDark = mode === 'dark' || (mode === 'system' && prefersDark)
  root.classList.toggle('dark', isDark)
}

export function ThemeToggle({ labels }: ThemeToggleProps) {
  const [mode, setMode] = useState<ThemeMode>('system')

  useEffect(() => {
    const saved = window.localStorage.getItem('hat-theme') as ThemeMode | null
    const initial: ThemeMode = saved === 'light' || saved === 'dark' || saved === 'system' ? saved : 'system'
    setMode(initial)
    applyTheme(initial)

    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      const current = (window.localStorage.getItem('hat-theme') as ThemeMode | null) ?? 'system'
      if (current === 'system') {
        applyTheme('system')
      }
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const cycleTheme = () => {
    const order: ThemeMode[] = ['system', 'light', 'dark']
    const next = order[(order.indexOf(mode) + 1) % order.length]
    setMode(next)
    window.localStorage.setItem('hat-theme', next)
    applyTheme(next)
  }

  const label = mode === 'light' ? labels.light : mode === 'dark' ? labels.dark : labels.system

  return (
    <button
      type="button"
      onClick={cycleTheme}
      title={label}
      aria-label={label}
      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/80 px-2.5 py-1.5 text-xs font-medium text-slate-700 shadow-xs transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800 cursor-pointer"
    >
      {mode === 'light' ? (
        <Sun className="h-3.5 w-3.5 text-amber-500" />
      ) : mode === 'dark' ? (
        <Moon className="h-3.5 w-3.5 text-indigo-400" />
      ) : (
        <Monitor className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
      )}
      <span className="hidden sm:inline">{label}</span>
    </button>
  )
}
