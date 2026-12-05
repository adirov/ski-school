import { ArrowRight, Car, Check, Compass, Handshake, Ticket, type LucideIcon } from 'lucide-react'
import { ABOUT, INCLUDED, STAYS, STEPS } from '../content'
import { EN, tr } from '../lang'
import { Container, Eyebrow, Heading, Img, Reveal } from '../ui'

const POINT_ICONS: LucideIcon[] = [Car, Compass, Handshake, Ticket]

/** Осень, блок 1: кто мы — туроператор с лицензией, свои машины, проверенные партнёры */
type Open = (id: string) => void

export function About({ onOpen }: { onOpen: Open }) {
  return (
    <Container className="grid gap-10 xl:grid-cols-[0.9fr_1.1fr] xl:gap-14">
      <Reveal>
        <Eyebrow>{tr('О компании', 'About us')}</Eyebrow>
        <Heading className="mt-3">{ABOUT.title}</Heading>
        <p className="mt-5 text-lg leading-relaxed text-body">{ABOUT.text}</p>
        <button
          type="button"
          onClick={() => onOpen('about')}
          className="mt-6 inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full bg-white px-5 text-[15px] font-bold text-ink shadow-[inset_0_0_0_1px_var(--color-line)] hover:text-link"
        >
          {tr('Подробнее о компании', 'More about us')}
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2">
        {ABOUT.points.map((point, i) => {
          const Icon = POINT_ICONS[i]
          return (
            <Reveal key={point.title} delay={i * 70}>
              <div className="h-full rounded-3xl bg-accent-soft p-6">
                <Icon size={26} className="text-accent" aria-hidden="true" />
                <h3 className="mt-4 text-[19px] font-extrabold text-ink">{point.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-body">{point.text}</p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Container>
  )
}

/** Осень, блок 3: где ночуем и что едим в многодневных турах — настоящие фото с сайта агентства */
export function Stays({ onOpen }: { onOpen: Open }) {
  return (
    <Container>
      <Reveal className="max-w-[42rem]">
        <Eyebrow>{tr('Многодневные туры', 'Multi-day tours')}</Eyebrow>
        <Heading className="mt-3">{tr('Где ночуем и что едим', 'Where we stay and eat')}</Heading>
        <p className="mt-4 text-lg leading-relaxed text-body">
          {tr('Отели, гостевые дома и рестораны выбираем лучшие из возможных. Удобства в номерах всегда внутри.', 'We pick the best hotels, guesthouses and restaurants available. Rooms always have private facilities.')}
        </p>
      </Reveal>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {STAYS.map((stay, i) => (
          <Reveal key={stay.title} delay={(i % 2) * 70}>
            <button
              type="button"
              onClick={() => onOpen(stay.id)}
              className="group flex size-full cursor-pointer items-center gap-4 overflow-hidden rounded-3xl bg-white p-3 text-left shadow-[0_0_0_1px_var(--color-line)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              <div className="size-[116px] shrink-0 overflow-hidden rounded-2xl">
                <Img photo={stay.photo} className="transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="pr-2">
                <h3 className="flex items-center gap-1.5 text-[18px] leading-snug font-extrabold text-ink">
                  {stay.title}
                  <ArrowRight size={16} className="shrink-0 text-accent" aria-hidden="true" />
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-body">{stay.text}</p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
    </Container>
  )
}

export function Included() {
  return (
    <Container>
      <div id="included">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <figure className="relative overflow-hidden rounded-[32px]">
                <img
                  src="/almaty/vehicles.webp"
                  alt={tr('Четыре внедорожника Kazakhstan Travel на краю Чарынского каньона', 'Four Kazakhstan Travel SUVs at the edge of Charyn Canyon')}
                  width={1000}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-white/92 px-4 py-2 text-sm font-bold text-ink">
                  {tr('Наши внедорожники у Чарынского каньона', 'Our SUVs at Charyn Canyon')}
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={80}>
              <Eyebrow>{tr('Как устроены поездки', 'How our trips work')}</Eyebrow>
              <Heading className="mt-3">{tr('Что входит в стоимость', 'What the price includes')}</Heading>
              <ul className="mt-7 space-y-4">
                {INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-3.5 text-lg leading-snug font-semibold text-ink">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                      <Check size={15} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-7 rounded-2xl bg-accent-soft px-5 py-4 text-[15px] leading-relaxed text-ink">
                {EN ? (
                  <>Meals and accommodation are paid separately or as an <b>All inclusive</b> package. Any route can be changed, and we never add strangers to your group.</>
                ) : (
                  <>Питание и проживание — отдельно или пакетом <b>All inclusive</b>. Любой маршрут можно изменить, и мы никогда не подсаживаем к вам чужих людей.</>
                )}
              </p>
            </Reveal>
          </div>

          <div role="list" className="mt-14 grid gap-5 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 90}>
                <div
                  role="listitem"
                  className="flex h-full gap-5 rounded-3xl bg-white p-6 shadow-[0_0_0_1px_var(--color-line)]"
                >
                  <span className="text-5xl leading-none font-extrabold tracking-[-0.04em] text-accent">{i + 1}</span>
                  <span>
                    <span className="block text-[19px] font-extrabold text-ink">{s.title}</span>
                    <span className="mt-1.5 block text-[15px] leading-relaxed text-body">{s.text}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
      </div>
    </Container>
  )
}
