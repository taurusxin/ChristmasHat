'use client'

import type { CounterPop } from '@/hooks/useHatCounter'
import type { Dictionary } from '@/lib/i18n'

interface LiveCounterBadgeProps {
  count: number | null
  isConnected: boolean
  pops: CounterPop[]
  bumpKey: number
  dict: Dictionary
}

export function LiveCounterBadge({
  count,
  isConnected,
  pops,
  bumpKey,
  dict,
}: LiveCounterBadgeProps) {
  if (count === null) return null

  const formattedCount = count.toLocaleString(dict.htmlLang)

  return (
    <div
      aria-live="polite"
      className="relative inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3.5 py-1 text-xs font-medium text-emerald-900 shadow-xs dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-200"
    >
      {/* Live WebSocket status dot */}
      <span className="relative flex h-2 w-2 shrink-0" title={dict.counter.liveLabel}>
        {isConnected && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        )}
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${
            isConnected ? 'bg-emerald-500' : 'bg-amber-400'
          }`}
        />
      </span>

      <span className="inline-flex items-baseline gap-1">
        {dict.counter.prefix && <span>{dict.counter.prefix}</span>}
        <span className="relative inline-block">
          <strong
            key={bumpKey}
            className={`font-extrabold tabular-nums text-[#c41e3a] dark:text-red-300 ${
              bumpKey > 0 ? 'animate-counter-bump' : ''
            }`}
          >
            {formattedCount}
          </strong>

          {/* Floating +1 celebration pops */}
          {pops.map((pop) => (
            <span
              key={pop.id}
              aria-hidden="true"
              className="animate-counter-float pointer-events-none absolute left-1/2 -top-1 z-20 whitespace-nowrap rounded-full bg-gradient-to-r from-[#c41e3a] to-amber-500 px-1.5 py-0.5 text-[11px] font-extrabold leading-none text-white shadow-sm shadow-red-500/30"
            >
              +{pop.delta}
            </span>
          ))}
        </span>
        {dict.counter.suffix && <span>{dict.counter.suffix}</span>}
      </span>
    </div>
  )
}
