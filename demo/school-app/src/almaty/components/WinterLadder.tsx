import { useState } from 'react'
import { ArrowRight, ListChecks } from 'lucide-react'
import { OFFERS, PROGRAMS } from '../content'
import { tr } from '../lang'
import { Container, Eyebrow, Heading, Img, Reveal, cx } from '../ui'

/** Ступени от «не катаюсь» до вертолёта; у каждой — свои программы из OFFERS */
const LEVELS = [
  { id: 'tour', title: tr('Не катаюсь', 'Don\'t ski'), hint: tr('экскурсия', 'sightseeing'), offers: ['winter-tour'] },
  { id: 'learn', title: tr('Учусь', 'Learning'), hint: tr('уроки', 'lessons'), offers: ['ski', 'snowboard'] },
  { id: 'ride', title: tr('Катаюсь', 'I ski'), hint: tr('курорты', 'resorts'), offers: ['resorts'] },
  { id: 'free', title: tr('Вне трасс', 'Off-piste'), hint: tr('фрирайд', 'freeride'), offers: ['freeride'] },
  { id: 'heli', title: tr('С вертолёта', 'By helicopter'), hint: tr('хели-ски', 'heli-ski'), offers: ['heli'] },
]

// Точки на склоне стоят над колонками кнопок: 10%, 30%, 50%, 70%, 90% ширины
const DOTS = [
  [80, 186],
  [240, 160],
  [400, 120],
  [560, 74],
  [720, 30],
]

/**
 * Зима «лестницей» вместо шести одинаковых карточек: склон поднимается от экскурсии до хели-ски,
 * гость выбирает свою ступень и видит только свои программы — крупно.
 */
export function WinterLadder({ onPick, onOpen }: { onPick: (id: string) => void; onOpen: (id: string) => void }) {
  const [level, setLevel] = useState(1)
  const offers = LEVELS[level].offers.map((id) => OFFERS.find((o) => o.id === id)!)

  return (
    <Container>
      <Reveal className="max-w-[40rem]">
        <Eyebrow>{tr('Зимние программы', 'Winter programs')}</Eyebrow>
        <Heading className="mt-3">{tr('Как вы катаетесь?', 'How do you ride?')}</Heading>
        <p className="mt-3 text-lg leading-relaxed text-body">
          {tr('Выберите свою ступень — от первого урока до заброски на вертолёте.', 'Pick your level — from a first lesson to a helicopter drop.')}
        </p>
      </Reveal>

      <div className="mt-6">
        <svg viewBox="0 0 800 210" aria-hidden="true" className="block h-auto w-full">
          <path d="M0 210V196c150-10 250-40 360-70s200-60 300-92l70-20 70 44v152Z" fill="var(--color-accent-soft)" />
          <path
            d="M80 186C200 172 300 146 400 120S620 56 720 30"
            fill="none"
            stroke="#b9c8cf"
            strokeWidth="2"
            strokeDasharray="2 8"
            strokeLinecap="round"
          />
          {DOTS.map(([x, y], i) => (
            <g key={x}>
              {i === level && <circle cx={x} cy={y} r="17" fill="var(--color-accent)" opacity="0.2" />}
              <circle
                cx={x}
                cy={y}
                r={i === level ? 10 : 6}
                fill={i <= level ? 'var(--color-accent)' : '#fff'}
                stroke={i <= level ? '#fff' : '#9db3c0'}
                strokeWidth="2.5"
              />
            </g>
          ))}
        </svg>
        <div
          role="group"
          aria-label={tr('Уровень катания', 'Skill level')}
          className="rail -mx-5 flex gap-1.5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:px-0 sm:pb-0"
        >
          {LEVELS.map((l, i) => (
            <button
              key={l.id}
              type="button"
              aria-pressed={i === level}
              onClick={() => setLevel(i)}
              className={cx(
                'shrink-0 cursor-pointer rounded-2xl px-4 py-2.5 text-center transition-colors duration-200 sm:px-1',
                i === level ? 'bg-accent text-white' : 'bg-white text-ink shadow-[inset_0_0_0_1px_var(--color-line)] hover:bg-accent-soft',
              )}
            >
              <span className="block text-[15px] leading-tight font-extrabold">{l.title}</span>
              <span className={cx('mt-0.5 block text-xs font-semibold', i === level ? 'text-white/80' : 'text-mute')}>
                {l.hint}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div key={level} className={cx('mt-6 grid gap-5', offers.length > 1 && 'xl:grid-cols-2')}>
        {offers.map((offer) => (
          <article
            key={offer.id}
            className={cx(
              'grid overflow-hidden rounded-3xl bg-white shadow-[0_0_0_1px_var(--color-line),0_18px_36px_-26px_rgb(18_48_61/0.5)]',
              offers.length === 1 && 'md:grid-cols-[0.9fr_1.1fr]',
            )}
          >
            <button
              type="button"
              onClick={() => onOpen(offer.id)}
              aria-label={`${offer.title}: ${tr('открыть программу', 'open program')}`}
              className={cx('relative block w-full cursor-pointer overflow-hidden', offers.length === 1 ? 'min-h-[260px]' : 'aspect-[16/9]')}
            >
              <Img photo={offer.photo} className="absolute inset-0" />
              <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-ink">
                {offer.badge}
              </span>
            </button>
            <div className="flex flex-col p-6">
              <h3 className="text-[24px] leading-tight font-extrabold tracking-[-0.02em] text-ink">{offer.title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-body">{PROGRAMS[offer.id]?.intro[0] ?? offer.text}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                <button
                  type="button"
                  onClick={() => onOpen(offer.id)}
                  className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full bg-accent px-5 text-[15px] font-bold text-white transition-colors hover:bg-leaf-deep"
                >
                  <ListChecks size={16} aria-hidden="true" />
                  {tr('Подробнее', 'Details')}
                </button>
                <button
                  type="button"
                  onClick={() => onPick(offer.id)}
                  className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full bg-accent-soft px-5 text-[15px] font-bold text-accent transition-colors hover:bg-accent hover:text-white"
                >
                  {tr('Стоимость', 'Price')}
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Container>
  )
}
