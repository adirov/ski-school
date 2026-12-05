'use client'

import { animate, createAnimatable, createScope, stagger } from 'animejs'
import { ArrowUpRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { DISCIPLINE, FORMAT, FORMATS, PHOTOS, SIZE, img, minPrice, tenge, type Discipline, type Format } from '@/school/data'
import { locale, t, perLang } from '@/school/i18n'
import { cn } from '@/school/lib/utils'
import { Price } from './Price'
import { EASE } from './ui'

const HERO_PHOTO = perLang(() => ({
  ski: { group: PHOTOS.skiSlope, solo: PHOTOS.skiCarve },
  board: { group: PHOTOS.family, solo: PHOTOS.boardBacklit },
}))

/** Реальные факты школы (snow-school.kz). plain — без разделителя тысяч (год). */
const STATS = perLang(() => ([
  { value: 2005, prefix: t('с ', 'since '), suffix: '', label: t('учим кататься в Алматы', 'teaching in Almaty'), plain: true },
  { value: 40, prefix: '10–', suffix: t(' лет', ' yrs'), label: t('опыт сертифицированных инструкторов', 'experience of our certified instructors'), plain: false },
  { value: 4, prefix: '', suffix: '', label: t('курорта под Алматы', 'resorts near Almaty'), plain: false },
  { value: 5, prefix: t('с ', 'from '), suffix: t(' лет', ''), label: t('берём детей', 'age for kids lessons'), plain: false },
]))

function Chars({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, wi) => (
        <span key={wi} className="-mx-[0.08em] mr-[0.14em] inline-block overflow-hidden px-[0.08em] pt-[0.08em] align-bottom">
          {[...word].map((ch, i) => (
            <span key={i} className="hero-char inline-block">
              {ch}
            </span>
          ))}
        </span>
      ))}
    </>
  )
}

function Panel({
  format,
  index,
  discipline,
  hovered,
  onHover,
  onPoint,
  onPick,
}: {
  format: Format
  index: number
  discipline: Discipline
  hovered: Format | null
  onHover: (f: Format | null) => void
  /** Только мышь: показывает курсор-кружок. */
  onPoint: (f: Format | null) => void
  onPick: (f: Format) => void
}) {
  const f = FORMAT[format]
  const photo = HERO_PHOTO[discipline][format]
  const active = hovered === format
  const dimmed = hovered !== null && !active

  return (
    <motion.button
      type="button"
      onClick={() => {
        // После клика страница уезжает к программам: курсор и подсветка панели не должны залипать
        onHover(null)
        onPoint(null)
        onPick(format)
      }}
      onHoverStart={() => {
        onHover(format)
        onPoint(format)
      }}
      onHoverEnd={() => {
        onHover(null)
        onPoint(null)
      }}
      onFocus={() => onHover(format)}
      onBlur={() => onHover(null)}
      animate={{ flexGrow: active ? 1.5 : dimmed ? 0.78 : 1 }}
      transition={{ type: 'spring', stiffness: 220, damping: 30 }}
      style={{ flexBasis: 0 }}
      className="group @container relative min-h-44 cursor-pointer overflow-hidden bg-coal text-left md:min-h-[320px] [@media(hover:hover)_and_(pointer:fine)]:cursor-none"
      aria-label={`${f.label} ${t('от', 'from')} ${tenge(minPrice(discipline, format))}`}
    >
      <div className="hero-panel absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.img
            key={photo.id}
            src={img(photo.id, SIZE.hero)}
            alt=""
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="absolute inset-0 h-full w-full object-cover grayscale transition-[filter] duration-700 group-hover:grayscale-0 max-md:grayscale-0"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/55 to-ink/10" />
        <div className={cn('absolute inset-x-0 top-0 h-1', f.bg)} />

        <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5 lg:p-8">
          <div className="flex items-start justify-between gap-4">
            <span className={cn('eyebrow flex items-center gap-3', f.text)}>
              <span className={cn('size-2.5 rounded-full', f.bg)} />0{index + 1} · {f.tag}
            </span>
            <span className="eyebrow shrink-0 rounded-full border border-snow/25 bg-ink/40 px-3 py-2 backdrop-blur-sm max-sm:hidden">
              {f.facts[0]}
            </span>
          </div>

          <div>
            <h2
              className={cn(
                'display text-[clamp(1.5rem,7.4cqw,4.75rem)] transition-colors duration-500',
                f.hoverText,
                f.mobileText,
              )}
            >
              {f.label}
            </h2>
            <p className="mt-2 max-w-sm text-sm text-snow/75 max-md:[@media(max-height:780px)]:hidden md:mt-3 lg:text-base">
              {f.lead}
            </p>
            <div className="mt-3 flex items-end justify-between gap-x-4 border-t border-snow/15 pt-3 md:mt-5 md:gap-x-6 md:pt-4">
              <p className="eyebrow pb-1 text-snow/60">
                {f.facts[1]} · {f.facts[2]}
              </p>
              <div className="flex shrink-0 items-center gap-3 md:gap-4">
                <p className="text-right">
                  <span className="eyebrow block text-snow/60">{t('от', 'from')}</span>
                  <Price
                    value={minPrice(discipline, format)}
                    className="font-display block text-2xl font-extrabold md:text-3xl lg:text-4xl"
                  />
                </p>
                <span
                  className={cn(
                    'grid size-11 shrink-0 place-items-center rounded-full text-ink transition-transform duration-500 group-hover:rotate-45 md:size-14',
                    f.bg,
                  )}
                >
                  <ArrowUpRight className="size-5 md:size-6" strokeWidth={2.5} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.button>
  )
}

/** Курсор-кружок на панелях форматов: плавно едет за мышью (anime.js), цвет — по формату. */
function Cursor({ format }: { format: Format | null }) {
  const ref = useRef<HTMLDivElement>(null)
  const [last, setLast] = useState<Format>('group')
  if (format && format !== last) setLast(format)

  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const follow = createAnimatable(el, { x: 380, y: 380, ease: 'out(3)' })
    const move = (e: PointerEvent) => {
      follow.x(e.clientX)
      follow.y(e.clientY)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      follow.revert()
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-40 -ml-12 -mt-12 hidden [@media(hover:hover)_and_(pointer:fine)]:block"
    >
      <div
        className={cn(
          'eyebrow grid size-24 place-items-center rounded-full text-ink transition-[scale,opacity,background-color] duration-300 ease-out',
          last === 'group' ? 'bg-sun' : 'bg-ice',
          format ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
        )}
      >
        {t('Выбрать', 'Choose')}
      </div>
    </div>
  )
}

function Stat({ value, prefix, suffix, label, plain }: { value: number; prefix: string; suffix: string; label: string; plain: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const counter = { n: 0 }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        animate(counter, {
          n: value,
          duration: 1400,
          ease: 'outExpo',
          onUpdate: () => {
            el.textContent = Math.round(counter.n).toLocaleString(locale(), { useGrouping: !plain })
          },
        })
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [value, plain])

  return (
    <div className="bg-ink px-5 py-6 lg:px-10 lg:py-8">
      <p className="font-display text-3xl font-extrabold lg:text-4xl">
        {prefix}
        <span ref={ref}>{value.toLocaleString(locale(), { useGrouping: !plain })}</span>
        {suffix}
      </p>
      <p className="mt-2 text-sm text-mute">{label}</p>
    </div>
  )
}

export function Hero({
  discipline,
  play,
  onPick,
}: {
  discipline: Discipline
  /** false, пока идёт заставка: появление первого экрана ждёт, когда шторка начнёт уходить. */
  play: boolean
  onPick: (f: Format) => void
}) {
  const root = useRef<HTMLElement>(null)
  const [hovered, setHovered] = useState<Format | null>(null)
  const [pointed, setPointed] = useState<Format | null>(null)

  // anime.js: буквы заголовка поднимаются из-под маски, затем подписи и панели форматов
  useLayoutEffect(() => {
    if (!play || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const scope = createScope({ root }).add(() => {
      animate('.hero-char', { y: ['110%', '0%'], duration: 900, delay: stagger(26), ease: 'outExpo' })
      animate('.hero-fade', { opacity: [0, 1], y: [14, 0], duration: 700, delay: stagger(90, { start: 300 }), ease: 'outQuad' })
      animate('.hero-panel', { opacity: [0, 1], y: [56, 0], duration: 1100, delay: stagger(130, { start: 200 }), ease: 'outExpo' })
    })
    return () => scope.revert()
  }, [play])

  return (
    <section ref={root} id="top" className="relative">
      <Cursor format={pointed} />
      <div className="flex min-h-[calc(100dvh-4.25rem)] flex-col pt-16 md:min-h-dvh">
        <div className="px-4 pt-5 lg:px-10 lg:pt-8">
          <div className="eyebrow flex flex-wrap justify-between gap-x-8 gap-y-2 text-mute">
            <span className="hero-fade">
              Almaty Snowboard School<span className="max-sm:hidden"> · {t('школа сноуборда и горных лыж в Алматы', 'snowboard and ski school in Almaty')}</span>
            </span>
            <span className="hero-fade flex items-center gap-2 max-sm:hidden">
              <span className="size-1.5 animate-pulse rounded-full bg-sun" />
              {t('Шымбулак · Ак-Булак · Ой-Карагай · Лесная Сказка', 'Shymbulak · Ak-Bulak · Oi-Karagai · Lesnaya Skazka')}
            </span>
          </div>
          <h1 className="display mt-3 text-[clamp(2.6rem,7.6vw,7.75rem)] sm:mt-4">
            <Chars text={t('Уроки', 'Learn')} />
            <span className="-mx-[0.08em] inline-block overflow-hidden px-[0.08em] pt-[0.08em] align-bottom">
              <span className="hero-char inline-block">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={discipline}
                    className="inline-block text-sun"
                    initial={{ y: '105%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '-105%' }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    {DISCIPLINE[discipline].word}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
            <span className="sr-only">{t(' в Алматы', ' in Almaty')}</span>
          </h1>
        </div>

        <div id="formats" className="mt-4 flex flex-1 flex-col gap-1.5 px-1.5 pb-1.5 md:flex-row lg:mt-7">
          {FORMATS.map((format, i) => (
            <Panel
              key={format}
              format={format}
              index={i}
              discipline={discipline}
              hovered={hovered}
              onHover={setHovered}
              onPoint={setPointed}
              onPick={onPick}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px border-b border-line bg-line lg:grid-cols-4">
        {STATS.map((s) => (
          <Stat key={s.label} {...s} />
        ))}
      </div>
    </section>
  )
}
