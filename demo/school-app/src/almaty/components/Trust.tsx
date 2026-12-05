import { ArrowRight, ArrowUpRight, ChevronDown, MapPin, Play } from 'lucide-react'
import { FAQ, GALLERY, GOOGLE_REVIEWS, GUIDE, INSTAGRAM, REVIEWS, VIDEO } from '../content'
import { tr } from '../lang'
import { Container, Eyebrow, Heading, Img, Reveal, WaButton, cx } from '../ui'

// Мозаика 4×2: широкий кадр, квадрат, высокий на два ряда; во втором ряду квадрат и широкий
const GALLERY_SPAN = ['lg:col-span-2', '', 'lg:row-span-2', '', 'lg:col-span-2']

/** Весна, блок 2: настоящие гости агентства в поездках */
export function Gallery() {
  return (
    <Container>
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-[40rem]">
          <Eyebrow>{tr('Кадры из поездок', 'From our trips')}</Eyebrow>
          <Heading className="mt-3">{tr('Так это выглядит на месте', 'What it looks like on the ground')}</Heading>
        </div>
        <a
          href={INSTAGRAM}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-bold text-link shadow-[inset_0_0_0_1px_var(--color-line)] hover:underline"
        >
          Instagram @kazakhstan_travel
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </Reveal>
      <div className="mt-8 grid grid-cols-2 gap-4 lg:auto-rows-[200px] lg:grid-cols-4">
        {GALLERY.map((photo, i) => (
          <Reveal key={photo.src} delay={i * 60} className={cx(i === GALLERY.length - 1 ? 'max-lg:col-span-2 max-lg:aspect-[2/1]' : 'max-lg:aspect-square', GALLERY_SPAN[i])}>
            <figure className="group relative size-full overflow-hidden rounded-3xl">
              <Img photo={photo} className="transition-transform duration-700 group-hover:scale-105" />
              <figcaption className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1.5 text-xs font-bold text-ink">
                <MapPin size={13} className="text-accent" aria-hidden="true" />
                {photo.label}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Container>
  )
}

/** Весна, блок 3: практические статьи агентства — что решить до поездки */
export function Guide({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <Container>
      <Reveal className="max-w-[42rem]">
        <Eyebrow>{tr('Перед поездкой', 'Before you go')}</Eyebrow>
        <Heading className="mt-3">{tr('Что стоит решить заранее', 'What to decide in advance')}</Heading>
      </Reveal>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {GUIDE.map((item, i) => (
          <Reveal key={item.id} delay={(i % 2) * 70}>
            <button
              type="button"
              onClick={() => onOpen(item.id)}
              className="group flex size-full cursor-pointer gap-5 rounded-3xl bg-accent-soft p-6 text-left transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span className="text-3xl leading-none font-extrabold tracking-[-0.04em] text-accent">0{i + 1}</span>
              <span className="flex-1">
                <span className="block text-[19px] leading-snug font-extrabold text-ink group-hover:text-link">
                  {item.title}
                </span>
                <span className="mt-2 block text-[15px] leading-relaxed text-body">{item.text}</span>
              </span>
              <ArrowRight size={20} className="shrink-0 text-accent" aria-hidden="true" />
            </button>
          </Reveal>
        ))}
      </div>
    </Container>
  )
}

export function Reviews() {
  return (
    <Container>
      <div id="reviews">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[40rem]">
              <Eyebrow>{tr('Google Отзывы', 'Google reviews')}</Eyebrow>
              <Heading className="mt-3">{tr('Гости о поездках', 'What our guests say')}</Heading>
            </div>
            <a
              href={GOOGLE_REVIEWS}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-bold text-link shadow-[inset_0_0_0_1px_var(--color-line)] hover:underline"
            >
              {tr('Все отзывы в Google', 'All reviews on Google')}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </Reveal>

          <div className="mt-8 grid gap-5 xl:grid-cols-3">
            {REVIEWS.map((r, i) => (
              <Reveal key={r.author} delay={i * 80}>
                <figure className="flex h-full flex-col justify-between rounded-3xl bg-white p-7 shadow-[0_0_0_1px_var(--color-line)]">
                  <blockquote lang="en" className="text-[22px] leading-snug font-bold tracking-[-0.01em] text-ink">
                    {r.text}
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex size-11 items-center justify-center rounded-full bg-accent text-lg font-extrabold text-white"
                    >
                      {r.author[0]}
                    </span>
                    <span>
                      <span className="block text-[15px] font-extrabold text-ink">{r.author}</span>
                      <span className="block text-sm text-mute">Google · {r.date}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}

            <Reveal delay={160}>
              <a
                href={VIDEO}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block h-full min-h-[260px] overflow-hidden rounded-3xl"
              >
                <img
                  src="/almaty/video-poster.jpg"
                  alt={tr('Гости летят на параплане над горами', 'Guests paragliding over the mountains')}
                  width={480}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/10 to-transparent" aria-hidden="true" />
                <span className="absolute inset-x-6 bottom-6 flex items-center gap-4 text-white">
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white text-ink">
                    <Play size={22} fill="currentColor" aria-hidden="true" />
                  </span>
                  <span className="text-[19px] leading-snug font-extrabold">{tr('Смотреть видео о путешествиях', 'Watch our travel video')}</span>
                </span>
              </a>
            </Reveal>
          </div>
      </div>
    </Container>
  )
}

export function Faq() {
  return (
    <section id="faq">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <Eyebrow>{tr('Частые вопросы', 'FAQ')}</Eyebrow>
          <Heading className="mt-3">{tr('Коротко о главном', 'The essentials')}</Heading>
          <p className="mt-4 text-lg leading-relaxed text-body">
            {tr('Не нашли ответ? Спросите в WhatsApp — так быстрее всего согласовать маршрут.', 'Didn\'t find your answer? Ask on WhatsApp — it\'s the fastest way to agree on a route.')}
          </p>
          <WaButton text={tr('Здравствуйте! У меня вопрос по туру.', 'Hello! I have a question about a tour.')} size="lg" className="mt-7">
            {tr('Задать вопрос', 'Ask a question')}
          </WaButton>
        </Reveal>

        <Reveal delay={80} className="space-y-3">
          {FAQ.map((f, i) => (
            <details
              key={f.q}
              open={i === 0}
              className="group rounded-3xl bg-white shadow-[0_0_0_1px_var(--color-line)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-3xl px-6 py-5 text-[19px] font-extrabold text-ink -outline-offset-2 select-none [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown
                  size={22}
                  aria-hidden="true"
                  className="shrink-0 text-accent transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <p className="px-6 pb-6 text-[17px] leading-relaxed text-body">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </Container>
    </section>
  )
}
