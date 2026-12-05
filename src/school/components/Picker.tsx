'use client'

import { ArrowRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { FORMAT, PHOTOS, SIZE, img, priceText, recommend, type Discipline, type Goal, type Level, type Who } from '@/school/data'
import { t, perLang } from '@/school/i18n'
import { useCenterActive } from '@/school/lib/hooks'
import { cn } from '@/school/lib/utils'
import { EASE, FormatBadge, Reveal, SectionHead } from './ui'

const WHO: { value: Who; label: string }[] = perLang(() => ([
  { value: 'adult', label: t('Взрослый', 'Adult') },
  { value: 'kid', label: t('Ребёнок', 'Child') },
  { value: 'crew', label: t('Компания или семья', 'Friends or family') },
]))
const LEVEL: { value: Level; label: string }[] = perLang(() => ([
  { value: 'zero', label: t('С нуля', 'Beginner') },
  { value: 'mid', label: t('Уже катаюсь', 'I already ride') },
  { value: 'pro', label: t('Хочу технику', 'Want better technique') },
]))
const GOAL: { value: Goal; label: string }[] = perLang(() => ([
  { value: 'budget', label: t('Цена и компания', 'Price and company') },
  { value: 'fast', label: t('Быстрый результат', 'Fast progress') },
]))

function Question<T extends string>({
  step,
  title,
  options,
  value,
  onChange,
}: {
  step: number
  title: string
  options: { value: T; label: string }[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <fieldset className="border-t border-line py-6">
      <legend className="eyebrow float-left mb-4 flex w-full items-center gap-3 text-mute">
        <span className="text-snow">0{step}</span>
        {title}
      </legend>
      <div className="clear-both flex flex-wrap gap-2">
        {options.map((o) => {
          const active = o.value === value
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(o.value)}
              className={cn(
                'rounded-full border px-5 py-3 text-sm font-medium transition-colors duration-200',
                active
                  ? 'border-snow bg-snow text-ink'
                  : 'border-line bg-coal text-snow/80 hover:border-snow/50 hover:text-snow',
              )}
            >
              {o.label}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export function Picker({ discipline, onBook }: { discipline: Discipline; onBook: (id: string) => void }) {
  const [who, setWho] = useState<Who>('adult')
  const [level, setLevel] = useState<Level>('zero')
  const [goal, setGoal] = useState<Goal>('budget')

  const photoRef = useCenterActive<HTMLDivElement>()

  const result = recommend(discipline, who, level, goal)
  const f = FORMAT[result.format]
  const why =
    who === 'kid'
      ? t(
          'Детей учим с 5 лет. Формат и цену занятия согласуем с родителями при записи.',
          'We teach children from age 5. We agree the format and price with the parents when you book.',
        )
      : result.format === 'group'
        ? t(
            'Группа от 2 до 5 человек: приходите с друзьями или семьёй, цена с человека ниже.',
            'A group of 2 to 5 people: come with friends or family, and the price per person is lower.',
          )
        : t(
            'Всё внимание инструктора только вам: свой темп и быстрый прогресс.',
            "The instructor's full attention is on you: your own pace and faster progress.",
          )

  return (
    <section id="picker" className="relative px-4 py-20 lg:px-10 lg:py-32">
      <SectionHead
        index="01"
        kicker={t('Подобрать занятие', 'Find a lesson')}
        title={t(<>Подобрать<br />занятие</>, <>Find<br />a lesson</>)}
      >
        <p className="max-w-xs text-sm text-mute">
          {t(
            'Ответь на три вопроса: покажем формат, программу и цену в тенге.',
            'Answer three questions and we will show the format, lesson and price in tenge.',
          )}
        </p>
      </SectionHead>

      <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <Reveal>
          <Question step={1} title={t('Кто едет', 'Who is coming')} options={WHO} value={who} onChange={setWho} />
          <Question step={2} title={t('Уровень', 'Level')} options={LEVEL} value={level} onChange={setLevel} />
          <Question step={3} title={t('Что важнее', 'What matters more')} options={GOAL} value={goal} onChange={setGoal} />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative overflow-hidden bg-coal" aria-live="polite">
            <img
              src={img(PHOTOS.boardSlope.id, SIZE.texture)}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-15 grayscale"
            />
            <motion.div
              className="absolute inset-x-0 top-0 h-1"
              animate={{ backgroundColor: f.hex }}
              transition={{ duration: 0.4 }}
            />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={result.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="relative grid gap-6 p-5 sm:grid-cols-[minmax(0,0.8fr)_1fr] lg:p-8"
              >
                <div ref={photoRef} className="group aspect-4/5 overflow-hidden max-sm:aspect-video">
                  <img
                    src={img(result.photo.id, SIZE.card)}
                    alt={result.photo.alt}
                    className="h-full w-full object-cover grayscale transition duration-700 group-hover:grayscale-0 group-data-[active]:grayscale-0"
                  />
                </div>
                <div className="flex flex-col">
                  <p className="eyebrow text-mute">{t('Тебе подойдёт', 'Best for you')}</p>
                  <FormatBadge format={result.format} className="mt-4" />
                  <h3 className="display mt-3 text-[clamp(1.75rem,3vw,2.75rem)]">{result.name}</h3>
                  <p className="mt-4 text-sm text-snow/75">{result.blurb}</p>
                  <p className={cn('mt-3 text-sm', f.text)}>{why}</p>

                  <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-5 text-sm">
                    {[
                      [t('Уровень', 'Level'), result.level],
                      [t('Длится', 'Length'), result.hours],
                      [t('Состав', 'Group'), result.size],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <dt className="eyebrow text-mute">{k}</dt>
                        <dd className="mt-2 font-medium">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
                    <p>
                      <span className="font-display text-4xl font-extrabold">{priceText(result)}</span>
                      <span className="mt-1 block text-sm text-mute">
                        {result.price === null
                          ? t('уточним при записи', 'confirmed when you book')
                          : result.unit === 'person'
                            ? t('с человека', 'per person')
                            : t('за занятие', 'per lesson')}
                      </span>
                    </p>
                    <button
                      type="button"
                      onClick={() => onBook(result.id)}
                      className={cn(
                        'eyebrow inline-flex items-center gap-3 rounded-full px-6 py-4 text-ink transition hover:brightness-110',
                        f.bg,
                      )}
                    >
                      {t('Записаться', 'Book')} <ArrowRight className="size-4" strokeWidth={2.5} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
