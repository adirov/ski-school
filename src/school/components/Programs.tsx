'use client'

import { ArrowUpRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState, type UIEvent } from 'react'
import Link from 'next/link'
import { DISCIPLINE, FORMAT, PROGRAMS, priceText, serviceSlug, type Discipline, type Format, type Program } from '@/school/data'
import { getLang, t, perLang } from '@/school/i18n'
import { useCenterActive } from '@/school/lib/hooks'
import { cn } from '@/school/lib/utils'
import { EASE, SectionHead, Shot } from './ui'

export type Filter = Format | 'all'

const FILTERS: { value: Filter; label: string; dot?: string }[] = perLang(() => ([
  { value: 'all', label: t('Все', 'All') },
  { value: 'group', label: t('Групповые', 'Group'), dot: 'bg-sun' },
  { value: 'solo', label: t('Индивидуальные', 'Private'), dot: 'bg-ice' },
]))

function Card({ program, index, onBook }: { program: Program; index: number; onBook: (id: string) => void }) {
  const f = FORMAT[program.format]
  const ref = useCenterActive<HTMLElement>()

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: EASE }}
      className="group relative flex aspect-4/5 w-[80vw] shrink-0 snap-center flex-col justify-end overflow-hidden bg-coal sm:w-auto xl:aspect-square"
    >
      <Shot
        photo={program.photo}
        eager
        className="absolute inset-0 scale-105 group-hover:scale-100 group-data-[active]:scale-100"
      />
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/65 to-transparent" />
      <div className={cn('absolute inset-x-0 top-0 h-1', f.bg)} />
      <span
        className={cn('eyebrow absolute left-0 top-6 px-1.5 py-3 text-ink [writing-mode:vertical-rl]', f.bg)}
      >
        {f.tag}
      </span>
      <span className="eyebrow absolute right-4 top-6 rounded-full border border-snow/25 bg-ink/50 px-3 py-2 backdrop-blur-sm">
        {program.level}
      </span>

      <div className="relative p-5 pl-10 lg:p-6 lg:pl-11">
        <h3
          className={cn(
            'display text-2xl transition-colors duration-300 lg:text-[2rem]',
            f.hoverText,
            f.activeText,
          )}
        >
          <Link href={`/${getLang()}/services/${serviceSlug(program)}/`} className="text-inherit">
            {program.name}
          </Link>
        </h3>
        <p className="mt-3 max-w-sm text-sm text-snow/75">{program.blurb}</p>

        <div className="mt-5 flex items-end justify-between gap-3 border-t border-snow/15 pt-4">
          <p>
            <span
              className={cn(
                'font-display font-extrabold',
                program.price === null ? 'text-xl lg:text-2xl' : 'text-2xl lg:text-3xl',
              )}
            >
              {priceText(program)}
            </span>
            <span className="eyebrow mt-1.5 block text-snow/60">
              {program.price === null
                ? t('цена', 'price')
                : program.unit === 'person'
                  ? t('с человека', 'per person')
                  : t('за занятие', 'per lesson')}{' '}
              · {program.hours}
              {program.format === 'group' && <span className="max-sm:hidden"> · {program.size}</span>}
            </span>
          </p>
          <button
            type="button"
            onClick={() => onBook(program.id)}
            aria-label={`${t('Записаться', 'Book')}: ${program.name}, ${program.hours}`}
            className={cn(
              'eyebrow inline-flex shrink-0 items-center gap-2 rounded-full border bg-ink/40 px-4 py-3 backdrop-blur-sm transition-colors duration-300',
              f.border,
              f.text,
              program.format === 'group' ? 'hover:bg-sun hover:text-ink' : 'hover:bg-ice hover:text-ink',
            )}
          >
            <span className="max-sm:sr-only">{t('Записаться', 'Book')}</span>
            <ArrowUpRight className="size-4" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </motion.article>
  )
}

export function Programs({
  discipline,
  filter,
  onFilter,
  onBook,
}: {
  discipline: Discipline
  filter: Filter
  onFilter: (f: Filter) => void
  onBook: (id: string) => void
}) {
  const list = PROGRAMS[discipline].filter((x) => filter === 'all' || x.format === filter)
  const view = `${discipline}-${filter}`
  const [pos, setPos] = useState({ view, page: 0 })
  const page = pos.view === view ? pos.page : 0

  // На телефоне карточки листаются вбок: считаем, какая сейчас по центру
  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const card = el.firstElementChild as HTMLElement | null
    if (!card) return
    const next = Math.round(el.scrollLeft / (card.offsetWidth + 6))
    if (next !== page) setPos({ view, page: next })
  }

  return (
    <section id="programs" className="relative px-4 py-20 lg:px-10 lg:py-32">
      <SectionHead
        index="02"
        kicker={`${t('Занятия', 'Lessons')} · ${DISCIPLINE[discipline].label}`}
        title={t(<>Занятия<br />и цены</>, <>Lessons<br />and prices</>)}
      >
        <div role="group" aria-label={t('Фильтр по формату', 'Filter by format')} className="flex flex-wrap gap-2">
          {FILTERS.map((x) => {
            const active = filter === x.value
            return (
              <button
                key={x.value}
                type="button"
                aria-pressed={active}
                onClick={() => onFilter(x.value)}
                className={cn(
                  'eyebrow inline-flex items-center gap-2.5 rounded-full border px-4 py-3.5 transition-colors duration-200 sm:px-5',
                  active ? 'border-snow bg-snow text-ink' : 'border-line bg-coal text-snow/80 hover:border-snow/50',
                )}
              >
                {x.dot && <span className={cn('size-2 rounded-full', x.dot)} />}
                {x.label}
              </button>
            )
          })}
        </div>
      </SectionHead>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={view}
          onScroll={onScroll}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className={cn(
            '-mx-4 flex snap-x snap-mandatory gap-1.5 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden',
            // Последняя карточка в неполном ряду растягивается на остаток ряда и становится широкой и низкой
            'sm:max-lg:[&>article:last-child:nth-child(odd)]:col-span-2 sm:max-lg:[&>article:last-child:nth-child(odd)]:aspect-[5/2]',
            'lg:[&>article:last-child:nth-child(3n+1)]:col-span-3 lg:[&>article:last-child:nth-child(3n+1)]:aspect-[3/1] xl:[&>article:last-child:nth-child(3n+1)]:aspect-[4/1]',
            'lg:[&>article:last-child:nth-child(3n+2)]:col-span-2 lg:[&>article:last-child:nth-child(3n+2)]:aspect-[8/5] xl:[&>article:last-child:nth-child(3n+2)]:aspect-[2/1]',
          )}
        >
          {list.map((program, i) => (
            <Card key={program.id} program={program} index={i} onBook={onBook} />
          ))}
        </motion.div>
      </AnimatePresence>

      <p className="mt-6 max-w-2xl text-sm text-mute">
        {t(
          'Цены одинаковые для лыж и сноуборда. Ски-пасс и прокат снаряжения в стоимость урока не входят: ски-пасс покупаете сами в кассе курорта.',
          'Prices are the same for skiing and snowboarding. Ski pass and equipment rental are not included: you buy the ski pass yourself at the resort ticket office.',
        )}
      </p>

      {/* Точки для телефона: цвет точки = формат карточки */}
      <div className="mt-5 flex items-center justify-between sm:hidden" aria-hidden>
        <div className="flex items-center gap-1.5">
          {list.map((program, i) => (
            <span
              key={program.id}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300',
                FORMAT[program.format].bg,
                i === page ? 'w-7' : 'w-1.5 opacity-40',
              )}
            />
          ))}
        </div>
        <span className="eyebrow text-mute">
          0{page + 1} / 0{list.length} · {t('листай', 'swipe')}
        </span>
      </div>
    </section>
  )
}
