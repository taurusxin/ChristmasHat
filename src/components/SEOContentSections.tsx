import Link from 'next/link'
import { ChevronDown, Layers, ShieldCheck, Smartphone, Sparkles } from 'lucide-react'
import type { Dictionary, FeatureItem, Locale } from '@/lib/i18n'

interface SEOContentSectionsProps {
  locale: Locale
  dict: Dictionary
}

function FeatureIcon({ type }: { type: FeatureItem['icon'] }) {
  switch (type) {
    case 'shield':
      return <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
    case 'sparkles':
      return <Sparkles className="h-5 w-5 text-[#c41e3a] dark:text-red-400" />
    case 'layers':
      return <Layers className="h-5 w-5 text-amber-600 dark:text-amber-400" />
    case 'smartphone':
      return <Smartphone className="h-5 w-5 text-sky-600 dark:text-sky-400" />
  }
}

export function SEOContentSections({ locale, dict }: SEOContentSectionsProps) {
  return (
    <div className="mx-auto mt-14 max-w-5xl space-y-14 px-4 sm:px-6">
      {/* 3-Step How-To Guide */}
      <section aria-labelledby="howto-heading">
        <div className="mb-6 text-center">
          <h2
            id="howto-heading"
            className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white"
          >
            {dict.howTo.heading}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            {dict.howTo.subheading}
          </p>
        </div>

        <ol className="grid gap-4 md:grid-cols-3">
          {dict.howTo.items.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-red-50 text-sm font-bold text-[#c41e3a] dark:bg-red-950/60 dark:text-red-300">
                {index + 1}
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Feature Highlights */}
      <section aria-labelledby="features-heading">
        <div className="mb-6 text-center">
          <h2
            id="features-heading"
            className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white"
          >
            {dict.features.heading}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            {dict.features.subheading}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {dict.features.items.map((feature) => (
            <article
              key={feature.title}
              className="flex gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800">
                <FeatureIcon type={feature.icon} />
              </div>
              <div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {feature.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ Section (Native <details> for Zero-JS SEO crawlability & Accessibility) */}
      <section aria-labelledby="faq-heading">
        <div className="mb-6 text-center">
          <h2
            id="faq-heading"
            className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white"
          >
            {dict.faq.heading}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            {dict.faq.subheading}
          </p>
        </div>

        <div className="divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/70">
          {dict.faq.items.map((faq, idx) => (
            <details key={faq.question} open={idx === 0} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 transition hover:bg-slate-50/80 sm:text-base dark:text-slate-100 dark:hover:bg-slate-800/40">
                <span>{faq.question}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <div className="px-5 pb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 py-8 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <p className="mb-3">{dict.footer.privacyNote}</p>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <a
            href="https://www.taurusxin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[#c41e3a] hover:underline"
          >
            {dict.footer.blogLink}
          </a>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
            ·
          </span>
          <Link
            href="/zh"
            hrefLang="zh-CN"
            className={`transition hover:text-[#c41e3a] hover:underline ${
              locale === 'zh' ? 'font-semibold text-slate-700 dark:text-slate-200' : ''
            }`}
          >
            简体中文
          </Link>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
            /
          </span>
          <Link
            href="/en"
            hrefLang="en-US"
            className={`transition hover:text-[#c41e3a] hover:underline ${
              locale === 'en' ? 'font-semibold text-slate-700 dark:text-slate-200' : ''
            }`}
          >
            English
          </Link>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
            ·
          </span>
          <a
            href="https://beian.miit.gov.cn/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-slate-800 hover:underline dark:hover:text-slate-200"
          >
            {dict.footer.icpNumber}
          </a>
        </div>
      </footer>
    </div>
  )
}
