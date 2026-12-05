import { useEffect, useRef } from 'react'
import { ArrowRight, Check, ChevronDown, X } from 'lucide-react'
import { OFFERS, waLink, INFO, INFO_META, PROGRAMS } from '../content'
import { tr } from '../lang'
import { WhatsAppIcon } from '../ui'

/** Тема окна под характер тура: каньон — терракота, озёра — бирюза, пустыня — песок, зима — синий */
const THEMES = {
  canyon: { color: '#b4612f', soft: '#f8e9dc' },
  lake: { color: '#1b7f8e', soft: '#def1f3' },
  dune: { color: '#a3752a', soft: '#f6edd9' },
  ring: { color: '#23893a', soft: '#e6f5e2' },
  snow: { color: '#0a6fc2', soft: '#dcebf9' },
}

const THEME_OF: Record<string, keyof typeof THEMES> = {
  charyn: 'canyon',
  bao: 'lake',
  express: 'lake',
  'lakes-2': 'lake',
  dune: 'dune',
  'altyn-2': 'dune',
  'ring-3': 'ring',
  'ring-4': 'ring',
}

/**
 * Окно тура: вся программа со страницы агентства — расписание по дням и часам, что входит,
 * что взять, проживание, частые вопросы и фото. Открывается с карточки и со схемы маршрутов.
 * В том же окне открываются статьи гида, проживание, услуги и «О компании» (pages.ts) — уже без кнопки заявки.
 */
export function TourDialog({
  id,
  onClose,
  onPick,
}: {
  id: string | null
  onClose: () => void
  onPick: (id: string) => void
}) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (id && !dialog.open) dialog.showModal()
    if (!id && dialog.open) dialog.close()
    // Пока окно открыто, страница под ним не прокручивается
    document.documentElement.style.overflow = id ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [id])

  const offer = OFFERS.find((o) => o.id === id)
  const meta = id ? INFO_META[id] : undefined
  const program = id ? (offer ? PROGRAMS[id] : INFO[id]) : undefined
  // Шапка окна: у тура — его фото и число дней, у страницы — своя подпись и фото
  const head = offer
    ? { id: offer.id, badge: offer.badge, src: offer.photo.src, pos: offer.photo.pos, name: offer.title }
    : meta && program
      ? { id: id!, badge: meta.badge, src: meta.src, pos: meta.pos, name: program.title }
      : undefined
  const theme = offer ? THEMES[(id && THEME_OF[id]) || 'snow'] : THEMES[(meta?.theme as keyof typeof THEMES) ?? 'ring']

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
      aria-label={head?.name}
      className="tour-dialog m-auto w-[min(1080px,100%-24px)] overflow-hidden rounded-[32px] bg-white p-0 text-ink shadow-[0_40px_120px_-30px_rgb(18_48_61/0.7)] backdrop:bg-ink/60"
      style={{ '--tour': theme.color, '--tour-soft': theme.soft } as React.CSSProperties}
    >
      {head && program && (
        <div key={head.id} className="max-h-[92vh] overflow-y-auto overscroll-contain">
          <header className="relative h-[300px] overflow-hidden">
            {head.src && (
              <img
                src={head.src}
                alt=""
                className="absolute inset-0 size-full object-cover"
                style={{ objectPosition: head.pos }}
              />
            )}
            <div
              aria-hidden="true"
              className={head.src ? 'absolute inset-0 bg-linear-to-t from-[var(--tour)] via-ink/30 to-transparent opacity-90' : 'absolute inset-0 bg-[var(--tour)]'}
            />
            <div className="absolute inset-x-6 bottom-6 lg:inset-x-10">
              <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-ink">{head.badge}</span>
              <h2 className="mt-3 max-w-[44rem] text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.08] font-extrabold tracking-[-0.02em] text-balance text-white">
                {program.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={tr('Закрыть', 'Close')}
              className="absolute top-4 right-4 flex size-11 cursor-pointer items-center justify-center rounded-full bg-white text-ink shadow-md transition-transform hover:scale-105"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </header>

          <div className="grid gap-10 p-6 lg:grid-cols-[1.45fr_1fr] lg:p-10">
            <div>
              {program.intro.map((text) => (
                <p key={text} className="mb-4 text-[17px] leading-relaxed text-body">
                  {text}
                </p>
              ))}

              {program.days.length > 0 && (
                <>
                  <h3 className="mt-8 mb-5 text-2xl font-extrabold tracking-[-0.02em]">{tr('Программа', 'Program')}</h3>
                  <div className="space-y-8">
                    {program.days.map((day, d) => (
                      <section key={d}>
                        {day.title && (
                          <h4 className="mb-3 text-sm font-extrabold tracking-[0.12em] text-[var(--tour)] uppercase">
                            {day.title}
                          </h4>
                        )}
                        <ol className="border-l-2 border-[var(--tour-soft)]">
                          {day.items.map(([time, text], i) => (
                            <li key={i} className="relative flex gap-4 py-1.5 pl-5 text-[16px] leading-snug">
                              <span
                                aria-hidden="true"
                                className={
                                  time
                                    ? 'absolute top-[11px] -left-[7px] size-3 rounded-full border-2 border-white bg-[var(--tour)]'
                                    : 'absolute top-[13px] -left-[4px] size-1.5 rounded-full bg-[var(--tour)] opacity-50'
                                }
                              />
                              <span className="w-12 shrink-0 font-extrabold tabular-nums">{time}</span>
                              <span className={time ? 'font-semibold text-ink' : 'text-body'}>{text}</span>
                            </li>
                          ))}
                        </ol>
                      </section>
                    ))}
                  </div>
                </>
              )}

              {program.sections.map((s) => (
                <section key={s.title} className="mt-8">
                  <h3 className="mb-3 text-xl font-extrabold tracking-[-0.01em]">{s.title}</h3>
                  {s.list.length > 0 && (
                    <ul className="space-y-2">
                      {s.list.map((item) => (
                        <li key={item} className="flex gap-3 text-[16px] leading-snug text-body">
                          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--tour)]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  {s.text.map((text) => (
                    <p key={text} className="mt-3 text-[16px] leading-relaxed text-body">
                      {text}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            <aside className="lg:sticky lg:top-6 lg:self-start">
              <div className="rounded-3xl bg-[var(--tour-soft)] p-6">
                {program.included.length > 0 && (
                  <>
                    <h3 className="text-lg font-extrabold">{tr('Что входит в стоимость', 'What the price includes')}</h3>
                    <ul className="mt-4 space-y-3">
                      {program.included.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-[15px] leading-snug font-semibold">
                          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--tour)] text-white">
                            <Check size={13} strokeWidth={3} aria-hidden="true" />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    {program.includedNote && (
                      <p className="mt-4 text-sm leading-relaxed text-body">{program.includedNote}</p>
                    )}
                  </>
                )}
                <p className={program.included.length ? 'mt-5 text-sm text-body' : 'text-sm text-body'}>
                  {offer
                    ? tr('Стоимость считаем под ваши даты и группу.', 'We price every trip for your dates and group.')
                    : tr('Ответим в WhatsApp и подскажем по датам и стоимости.', 'Message us on WhatsApp — we will help with dates and prices.')}
                </p>
                <a
                  href={waLink(
                    offer
                      ? tr(
                          `Здравствуйте! Интересует: ${offer.title}. Подскажите стоимость.`,
                          `Hello! I am interested in: ${offer.title}. Could you tell me the price?`,
                        )
                      : tr(`Здравствуйте! Вопрос по теме «${head.name}».`, `Hello! I have a question about “${head.name}”.`),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex h-13 items-center justify-center gap-2.5 rounded-full bg-leaf text-base font-bold text-white transition-colors hover:bg-leaf-deep"
                >
                  <WhatsAppIcon />
                  {offer ? tr('Узнать стоимость', 'Get a price') : tr('Написать в WhatsApp', 'Message us on WhatsApp')}
                </a>
                {offer && (
                  <button
                    type="button"
                    onClick={() => onPick(offer.id)}
                    className="mt-2 flex h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white text-base font-bold text-ink transition-colors hover:text-link"
                  >
                    {tr('Добавить в заявку', 'Add to request')}
                    <ArrowRight size={17} aria-hidden="true" />
                  </button>
                )}
              </div>
            </aside>
          </div>

          {program.faq.length > 0 && (
            <section className="px-6 pb-4 lg:px-10">
              <h3 className="mb-4 text-2xl font-extrabold tracking-[-0.02em]">{tr('Частые вопросы', 'Frequently asked questions')}</h3>
              <div className="grid items-start gap-3 md:grid-cols-2">
                {program.faq.map((f) => (
                  <details key={f.q} className="group rounded-2xl bg-[var(--tour-soft)]">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-5 py-4 text-[16px] font-extrabold -outline-offset-2 select-none [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <ChevronDown
                        size={20}
                        aria-hidden="true"
                        className="shrink-0 text-[var(--tour)] transition-transform duration-300 group-open:rotate-180"
                      />
                    </summary>
                    <p className="px-5 pb-4 text-[15px] leading-relaxed text-body">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {program.photos.length > 0 && (
            <section className="p-6 lg:p-10">
              <h3 className="mb-4 text-2xl font-extrabold tracking-[-0.02em]">{tr('Фото из поездок', 'Photos from our trips')}</h3>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                {program.photos.map((photo) => (
                  <img
                    key={photo.src}
                    src={photo.src}
                    alt={photo.alt}
                    decoding="async"
                    className="aspect-[4/3] w-full rounded-2xl bg-[var(--tour-soft)] object-cover"
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </dialog>
  )
}
