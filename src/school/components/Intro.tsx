'use client'

import { createScope, createTimeline, stagger, svg } from 'animejs'
import { useLayoutEffect, useRef, useState } from 'react'
import { t } from '@/school/i18n'

const WORDS = ['Almaty', 'Snowboard', 'School']

/**
 * Заставка: на жёлтом рисуется логотип-след, выезжает название,
 * затем жёлтая и голубая шторки уходят вверх и открывают первый экран.
 */
export function Intro({ onReveal }: { onReveal: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const reveal = useRef(onReveal)
  const [done, setDone] = useState(false)

  useLayoutEffect(() => {
    reveal.current = onReveal
  }, [onReveal])

  useLayoutEffect(() => {
    // Заставку показываем один раз за визит и не показываем при «меньше движения» (см. скрипт на странице)
    if (document.documentElement.dataset.intro === 'skip') {
      setDone(true)
      reveal.current()
      return
    }
    try {
      sessionStorage.setItem('intro-seen', '1')
    } catch {}
    const scope = createScope({ root }).add(() => {
      createTimeline({ defaults: { ease: 'outExpo' }, onComplete: () => setDone(true) })
        .add(svg.createDrawable('.intro-line'), { draw: ['0 0', '0 1'], duration: 750, ease: 'inOutQuad' }, 100)
        .add('.intro-char', { y: ['110%', '0%'], duration: 700, delay: stagger(28) }, 300)
        .add('.intro-fade', { opacity: [0, 1], duration: 500, ease: 'outQuad' }, 650)
        .call(() => reveal.current(), 1250)
        .add('.intro-top', { y: '-100%', duration: 850, ease: 'inOutExpo' }, 1250)
        .add('.intro-under', { y: '-100%', duration: 850, ease: 'inOutExpo' }, 1370)
    })
    return () => scope.revert()
  }, [])

  if (done) return null

  return (
    <div ref={root} aria-hidden className="intro pointer-events-none fixed inset-0 z-[70]">
      <div className="intro-under absolute inset-0 bg-ice" />
      <div className="intro-top absolute inset-0 grid place-items-center bg-sun text-ink">
        <div className="flex flex-col items-center gap-5 px-6 text-center">
          <svg viewBox="0 0 64 40" className="h-20 w-32 sm:h-24 sm:w-40">
            <path
              className="intro-line"
              d="M6 35 20 15l2.8 4L28 6l6.6 11.5 3-3.8L58 35h-7L44 25.8 41.6 29 34 17l-3.8 7.8L26 19.6 14 35z"
              fill="none"
              stroke="#000"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
          <p className="display flex flex-wrap justify-center gap-x-[0.25em] text-[clamp(1.75rem,6vw,4rem)]">
            {WORDS.map((word) => (
              <span key={word} className="inline-block overflow-hidden px-[0.08em] pt-[0.08em]">
                {[...word].map((ch, i) => (
                  <span key={i} className="intro-char inline-block">
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </p>
          <p className="eyebrow intro-fade">{t('Школа сноуборда и горных лыж в Алматы', 'Snowboard and ski school in Almaty')}</p>
        </div>
      </div>
    </div>
  )
}
