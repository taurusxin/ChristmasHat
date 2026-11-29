'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Check, ChevronDown, ExternalLink, Languages, Sparkles } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'
import {
  getLocaleBundle,
  LOCALE_LIST,
  LOCALE_STORAGE_KEY,
  type Dictionary,
  type Locale,
} from '@/lib/i18n'
import { ThemeToggle } from './ThemeToggle'

interface HeaderProps {
  locale: Locale
  dict: Dictionary
}

export function Header({ locale, dict }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const currentBundle = getLocaleBundle(locale)

  useEffect(() => {
    if (!menuOpen) return

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  const handleSelectLanguage = (targetLocale: Locale) => {
    setMenuOpen(false)
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, targetLocale)
    } catch {
      // Ignore storage access errors
    }
    if (targetLocale !== locale) {
      trackEvent('language_switch', { from: locale, to: targetLocale })
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href={`/${locale}`}
          className="group flex items-center gap-2.5 text-slate-900 dark:text-slate-100"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#c41e3a] to-[#9b142b] text-lg text-white shadow-sm shadow-red-600/20 transition-transform group-hover:scale-105"
          >
            🎄
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight sm:text-base">
              {dict.title}
            </span>
            <span className="flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <Sparkles className="h-3 w-3 text-[#c41e3a]" />
              {dict.brand}
            </span>
          </div>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-2">
          <a
            href="https://www.taurusxin.com/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('blog_click', { location: 'header', locale })}
            className="hidden items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white md:inline-flex"
          >
            {dict.nav.blog}
            <ExternalLink className="h-3 w-3 opacity-70" />
          </a>

          <ThemeToggle
            labels={{
              system: dict.nav.themeSystem,
              light: dict.nav.themeLight,
              dark: dict.nav.themeDark,
            }}
          />

          {/* Multi-language Dropdown Switcher */}
          <div ref={menuRef} className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              aria-label={dict.nav.languageMenuLabel}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200/80 bg-red-50/70 px-2.5 py-1.5 text-xs font-semibold text-[#c41e3a] transition hover:border-red-300 hover:bg-red-100/80 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300 dark:hover:bg-red-950 cursor-pointer"
            >
              <Languages className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{currentBundle.nativeName}</span>
              <span className="sm:hidden">{currentBundle.shortName}</span>
              <ChevronDown
                className={`h-3 w-3 transition-transform duration-150 ${menuOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {menuOpen && (
              <div
                role="menu"
                aria-label={dict.nav.languageMenuLabel}
                className="absolute right-0 mt-2 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/10 dark:border-slate-700 dark:bg-slate-900"
              >
                {LOCALE_LIST.map((item) => {
                  const isActive = item.code === locale
                  return (
                    <Link
                      key={item.code}
                      href={`/${item.code}`}
                      hrefLang={item.dictionary.htmlLang}
                      role="menuitem"
                      onClick={() => handleSelectLanguage(item.code)}
                      className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium transition ${
                        isActive
                          ? 'bg-red-50 font-semibold text-[#c41e3a] dark:bg-red-950/60 dark:text-red-300'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span>{item.nativeName}</span>
                      {isActive && <Check className="h-3.5 w-3.5 shrink-0" />}
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}
