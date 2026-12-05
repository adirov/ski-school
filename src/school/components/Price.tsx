'use client'

import { animate } from 'animejs'
import { useLayoutEffect, useRef } from 'react'
import { tenge } from '@/school/data'
import { cn } from '@/school/lib/utils'

/** Цена в тенге: при смене значения цифры «перематываются» от старой суммы к новой (anime.js). */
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
      el.textContent = tenge(value)
      return
    }

    const state = { n: from }
    const tween = animate(state, {
      n: value,
      duration: 650,
      ease: 'outExpo',
      // шаг в 100 ₸, чтобы цифры не мельтешили
      onUpdate: () => {
        el.textContent = tenge(Math.round(state.n / 100) * 100)
      },
      onComplete: () => {
        el.textContent = tenge(value)
      },
    })
    return () => {
      tween.pause()
      el.textContent = tenge(value)
    }
  }, [value])

  // Текст ставит эффект: так React не перезаписывает число посреди анимации
  return <span ref={ref} className={cn('tabular-nums whitespace-nowrap', className)} aria-label={tenge(value)} />
}
