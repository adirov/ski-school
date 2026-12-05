import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { OFFERS, SERVICES, waLink, PICK_PLACES, PLANS, TOUR_META } from '../content'
import { EN, tr } from '../lang'
import { Container, Eyebrow, Heading, Reveal, WhatsAppIcon, cx } from '../ui'
import { RouteView } from './RouteMap'

const DAY_OPTIONS: Array<number | null> = [null, 1, 2, 3, 4]
const dayLabel = (d: number | null) => (d === null ? tr('Не важно', 'Any') : d === 1 ? tr('1 день', '1 day') : EN ? `${d} days` : `${d} дня`)

/** Готовые туры, в которых есть все выбранные места; первым идёт самый «точный» — без лишних мест и дней */
function findTours(places: string[], days: number | null) {
  return PLANS.map((plan) => ({ id: plan.id, ...TOUR_META[plan.id] }))
    .filter((t) => (days === null || t.days === days) && places.every((place) => t.places.includes(place)))
    .sort((a, b) => a.places.length - b.places.length || a.days - b.days)
}

/**
 * Конструктор поездки вместо списка туров: гость отмечает места и число дней, сайт показывает один подходящий
 * тур — линию на схеме, программу и кнопки. Места показаны один раз, а не повторяются в восьми карточках.
 * Если готового тура нет, предлагаем собрать маршрут под гостя: агентство так и работает.
 */
export function TourBuilder({ onPick, onOpen }: { onPick: (id: string) => void; onOpen: (id: string) => void }) {
  const [places, setPlaces] = useState<string[]>(['kolsai', 'kaindy'])
  const [days, setDays] = useState<number | null>(2)

  const toggle = (id: string) => setPlaces((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]))

  const found = findTours(places, days)
  const best = found[0]
  // Те же места на другое число дней — чтобы было видно, что выбор есть
  const others = findTours(places, null).filter((t) => t.id !== best?.id)
  const names = PICK_PLACES.filter((p) => places.includes(p.id)).map((p) => p.label)
  const custom = `${tr('Здравствуйте! Хочу индивидуальный маршрут из Алматы', 'Hello! I would like a custom route from Almaty')}: ${
    names.join(', ') || tr('посоветуйте места', 'please suggest places')
  }${days ? `; ${dayLabel(days)}` : ''}.`

  return (
    <Container>
      <Reveal className="max-w-[40rem]">
        <Eyebrow>{tr('Соберите поездку', 'Build your trip')}</Eyebrow>
        <Heading className="mt-3">{tr('Куда хотите и на сколько?', 'Where to, and for how long?')}</Heading>
        <p className="mt-3 text-lg leading-relaxed text-body">
          {tr('Отметьте места и число дней — покажем готовый тур с дорогой и программой по часам.', 'Pick places and the number of days — we will show a ready tour with the route and an hour-by-hour program.')}
        </p>
      </Reveal>

      <div role="group" aria-label={tr('Что хотите увидеть', 'What you want to see')} className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {PICK_PLACES.map((place, i) => {
          const on = places.includes(place.id)
          return (
            <button
              key={place.id}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(place.id)}
              className={cx(
                'group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl text-left transition-[box-shadow,transform] duration-200',
                on ? 'shadow-[0_0_0_3px_var(--color-accent)]' : 'hover:-translate-y-0.5',
                i === PICK_PLACES.length - 1 && 'max-sm:col-span-2 max-sm:aspect-[2/1]',
              )}
            >
              <img
                src={place.src}
                alt=""
                loading="lazy"
                decoding="async"
                className={cx(
                  'absolute inset-0 size-full object-cover transition-[filter,transform] duration-500 group-hover:scale-105',
                  !on && 'saturate-[0.6]',
                )}
                style={{ objectPosition: place.pos }}
              />
              <span className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/10 to-transparent" aria-hidden="true" />
              <span
                className={cx(
                  'absolute top-2.5 right-2.5 flex size-7 items-center justify-center rounded-full transition-colors',
                  on ? 'bg-accent text-white' : 'bg-white/85 text-transparent',
                )}
              >
                <Check size={16} strokeWidth={3} aria-hidden="true" />
              </span>
              <span className="absolute inset-x-3 bottom-2.5 text-[15px] leading-tight font-extrabold text-white">
                {place.label}
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-[15px] font-bold text-ink">{tr('Сколько дней:', 'How many days:')}</span>
        {DAY_OPTIONS.map((d) => (
          <button
            key={String(d)}
            type="button"
            aria-pressed={days === d}
            onClick={() => setDays(d)}
            className={cx(
              'h-10 cursor-pointer rounded-full px-4 text-[15px] font-bold transition-colors duration-200',
              days === d
                ? 'bg-accent text-white'
                : 'bg-white text-body shadow-[inset_0_0_0_1px_var(--color-line)] hover:text-ink',
            )}
          >
            {dayLabel(d)}
          </button>
        ))}
      </div>

      <div className="mt-7">
        {best ? (
          <>
            <RouteView planId={best.id} onPick={onPick} onOpen={onOpen} />
            {others.length > 0 && (
              <p className="mt-4 flex flex-wrap items-center gap-2 text-[15px] text-body">
                <span className="font-bold text-ink">{tr('Те же места иначе:', 'Same places, other options:')}</span>
                {others.map((t) => {
                  const offer = OFFERS.find((o) => o.id === t.id)!
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setDays(t.days)}
                      className="cursor-pointer rounded-full bg-accent-soft px-3.5 py-1.5 text-sm font-bold text-ink hover:text-link"
                    >
                      {offer.badge} · {offer.title}
                    </button>
                  )
                })}
              </p>
            )}
          </>
        ) : (
          <div className="rounded-[28px] bg-accent-soft p-7 lg:p-9">
            <h3 className="text-[22px] leading-snug font-extrabold tracking-[-0.01em] text-ink">
              {tr('Готового тура с таким набором нет — соберём под вас', 'No ready-made tour for this mix — we will build one for you')}
            </h3>
            <p className="mt-3 max-w-[38rem] text-[16px] leading-relaxed text-body">
              {tr('Любой маршрут можно изменить: мы не работаем на поток и каждую поездку собираем под гостя. Отправьте этот набор — пришлём программу и стоимость.', 'Any route can be changed: we don\'t do mass tourism and plan every trip around our guests. Send us this selection and we will reply with a program and a price.')}
            </p>
            <p className="mt-5 max-w-[34rem] rounded-2xl rounded-bl-md bg-white px-4 py-3 text-[15px] leading-relaxed text-ink">
              {custom}
            </p>
            <a
              href={waLink(custom)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-12 items-center gap-2.5 rounded-full bg-leaf px-6 text-base font-bold text-white transition-colors hover:bg-leaf-deep"
            >
              <WhatsAppIcon />
              {tr('Отправить в WhatsApp', 'Send on WhatsApp')}
            </a>
          </div>
        )}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-2.5 border-t border-line pt-6">
        <span className="mr-2 text-[15px] font-bold text-ink">{tr('Ещё организуем:', 'We also arrange:')}</span>
        {SERVICES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onOpen(s.id)}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-accent-soft px-4 text-sm font-bold text-ink transition-colors hover:text-link"
          >
            {s.label}
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        ))}
      </div>
    </Container>
  )
}
