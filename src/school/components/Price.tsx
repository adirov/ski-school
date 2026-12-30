'use client'

import { animate } from 'animejs'
import { useLayoutEffect, useRef } from 'react'
import { money } from '@/school/data'
import { t } from '@/school/i18n'
import { cn } from '@/school/lib/utils'

/** Цена (тенге или доллары, по языку): при смене значения цифры «перематываются» от старой суммы к новой (anime.js). */
export function Price({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const shown = useRef<number | null>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const from = shown.current
    shown.current = value

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (from === null || from === value || reduced) {
      el.textContent = money(value)
      return
    }

    const step = t(100, 1)
    const state = { n: from }
    const tween = animate(state, {
      n: value,
      duration: 650,
      ease: 'outExpo',
      // шаг в 100 ₸ (1 $), чтобы цифры не мельтешили
      onUpdate: () => {
        el.textContent = money(Math.round(state.n / step) * step)
      },
      onComplete: () => {
        el.textContent = money(value)
      },
    })
    return () => {
      tween.pause()
      el.textContent = money(value)
    }
  }, [value])

  // Текст ставит эффект: так React не перезаписывает число посреди анимации
  return <span ref={ref} className={cn('tabular-nums whitespace-nowrap', className)} aria-label={money(value)} />
}
