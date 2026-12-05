import { useEffect, useRef, type ReactNode } from 'react'
import { Leaf, MapPin, Snowflake, Sprout, Sun, type LucideIcon } from 'lucide-react'
import { SEASONS, SEASON_ASIDE, SEASON_COLOR, SEASON_PLACE, type Season } from '../content'
import { mountScene } from '../scene/scene'
import { Postcard, cx } from '../ui'

export const SEASON_ICON: Record<Season, LucideIcon> = {
  summer: Sun,
  autumn: Leaf,
  winter: Snowflake,
  spring: Sprout,
}

/** Декорация за контентом: четыре нарисованные локации, сменяются по скроллу (см. scene/) */
export function Scene({ onSeason }: { onSeason: (season: Season) => void }) {
  const host = useRef<HTMLDivElement>(null)
  const notify = useRef(onSeason)

  useEffect(() => {
    notify.current = onSeason
  }, [onSeason])

  useEffect(() => mountScene(host.current!, (index) => notify.current(SEASONS[index].id)), [])

  return <div ref={host} />
}

/**
 * Блок сезона в две колонки, чтобы страница не шла одним столбиком: с одной стороны — название сезона,
 * место и настоящее фото (колонка «прилипает» и едет вместе с экраном, за ней видно декорацию),
 * с другой — панели с контентом. Сторона чередуется от сезона к сезону.
 * Блок — остановка для сцены (data-stop): пока он въезжает на экран, декорация меняется.
 */
export function SeasonBlock({
  season,
  id,
  side,
  aside: extra,
  children,
}: {
  season: Season
  id: string
  /** Своё содержимое боковой колонки вместо текста и фото */
  aside?: ReactNode
  /** С какой стороны стоит название сезона */
  side: 'left' | 'right'
  children: ReactNode
}) {
  const index = SEASONS.findIndex((s) => s.id === season)
  const Icon = SEASON_ICON[season]
  const aside = SEASON_ASIDE[season]
  const color = SEASON_COLOR[season]

  return (
    <section id={id} data-stop={index} className="mx-auto w-[min(1400px,100%-24px)] sm:w-[min(1400px,100%-48px)]">
      <div
        className={cx(
          'grid grid-cols-1 items-start gap-6 lg:gap-10',
          side === 'left'
            ? 'lg:grid-cols-[minmax(0,0.95fr)_minmax(0,2.2fr)]'
            : 'lg:grid-cols-[minmax(0,2.2fr)_minmax(0,0.95fr)]',
        )}
      >
        <aside className={cx('lg:sticky lg:top-24', side === 'right' && 'lg:order-2')}>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-bold" style={{ color }}>
            <Icon size={16} aria-hidden="true" />0{index + 1} / 0{SEASONS.length}
          </p>
          <h2
            className="mt-4 text-[clamp(3.6rem,7.4vw,7rem)] leading-[0.9] font-extrabold tracking-[-0.05em]"
            style={{ color }}
          >
            {SEASONS[index].label}
          </h2>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-[15px] font-bold text-ink">
            <MapPin size={15} style={{ color }} aria-hidden="true" />
            {SEASON_PLACE[season]}
          </p>
          {extra ? (
            <div className="mt-5 max-w-[24rem]">{extra}</div>
          ) : (
            <>
              <p className="mt-5 max-w-[22rem] rounded-2xl bg-white/85 px-4 py-3 text-[16px] leading-relaxed text-ink">
                {aside.text}
              </p>
              <Postcard
                photo={aside.photo}
                className={cx('mt-6 hidden w-[230px] lg:block', side === 'left' ? '-rotate-3' : 'ml-auto rotate-3')}
              />
            </>
          )}
        </aside>
        <div className="space-y-5">{children}</div>
      </div>
    </section>
  )
}

/** «Окно» перед заявкой: контента нет, видно декорацию. Тоже остановка для сцены */
export function SeasonWindow({ season, title, note }: { season: Season; title: string; note: string }) {
  const stop = SEASONS.findIndex((s) => s.id === season)

  return (
    <section data-stop={stop} className="flex min-h-[64vh] flex-col items-center px-5 pt-[16vh] pb-10 text-center">
      <h2
        className="text-[clamp(3.6rem,9vw,7.5rem)] leading-[0.9] font-extrabold tracking-[-0.05em]"
        style={{ color: SEASON_COLOR[season] }}
      >
        {title}
      </h2>
      <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-[15px] font-bold text-ink">
        <MapPin size={15} style={{ color: SEASON_COLOR[season] }} aria-hidden="true" />
        {note}
      </p>
    </section>
  )
}

/** Панель с контентом поверх декорации; tint — мягкая заливка вместо белой, чтобы панели не сливались в столб */
export function Panel({ children, className, tint }: { children: ReactNode; className?: string; tint?: boolean }) {
  return (
    <div
      className={cx(
        'rounded-[32px] py-9 shadow-[0_30px_60px_-34px_rgb(18_48_61/0.55)] lg:py-11',
        tint ? 'bg-[#f1f8ee]' : 'bg-white/96',
        className,
      )}
    >
      {children}
    </div>
  )
}
