'use client'

import Link from 'next/link'
import { ExternalLink, Languages, Sparkles } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'
import type { Dictionary, Locale } from '@/lib/i18n'
import { ThemeToggle } from './ThemeToggle'

interface HeaderProps {
  locale: Locale
  dict: Dictionary
}

export function Header({ locale, dict }: HeaderProps) {
  const targetLocale: Locale = locale === 'zh' ? 'en' : 'zh'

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

          <Link
            href={`/${targetLocale}`}
            hrefLang={targetLocale === 'zh' ? 'zh-CN' : 'en-US'}
            title={dict.nav.switchLangTitle}
            onClick={() => trackEvent('language_switch', { from: locale, to: targetLocale })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200/80 bg-red-50/70 px-2.5 py-1.5 text-xs font-semibold text-[#c41e3a] transition hover:border-red-300 hover:bg-red-100/80 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300 dark:hover:bg-red-950"
          >
            <Languages className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{dict.nav.switchLangLabel}</span>
            <span className="sm:hidden">{dict.nav.switchLangShort}</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
