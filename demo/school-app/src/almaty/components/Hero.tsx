import { ArrowDown } from 'lucide-react'
import { HERO } from '../content'
import { tr } from '../lang'
import { Container, Postcard, WaButton } from '../ui'

/** Первый экран: текст на небе, ниже видно декорацию — летнее озеро. Он же первая остановка сцены */
export function Hero() {
  return (
    <section id="top" data-stop="0" className="relative min-h-screen pt-[72px]">
      <Container className="grid gap-10 pt-8 lg:grid-cols-[1.2fr_0.8fr] lg:pt-12">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full bg-white/85 px-4 py-2 text-sm font-bold text-ink">
            <span className="size-2 rounded-full bg-sun" aria-hidden="true" />
            {tr('Kazakhstan Travel · частные туры с 2011 года', 'Kazakhstan Travel · private tours since 2011')}
          </p>
          <h1 className="mt-5 max-w-[660px] text-[clamp(2.2rem,3.9vw,3.5rem)] leading-[1.03] font-extrabold tracking-[-0.03em] text-balance text-ink">
            {HERO.title[0]} <span className="text-accent">{HERO.title[1]}</span>
          </h1>
          <p className="mt-5 max-w-[33rem] text-lg leading-relaxed text-ink/80">{HERO.text}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <WaButton text={HERO.wa} size="lg">
              {tr('Подобрать тур в WhatsApp', 'Plan my trip on WhatsApp')}
            </WaButton>
            <a
              href="#summer"
              className="inline-flex h-14 items-center gap-2 rounded-full bg-white px-6 text-base font-bold whitespace-nowrap text-ink shadow-[inset_0_0_0_1px_var(--color-line)] transition-colors hover:text-link"
            >
              {tr('Листать год', 'Scroll through the year')}
              <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative mx-auto hidden h-[350px] w-full max-w-[440px] lg:block">
          <Postcard photo={HERO.photos[0]} eager className="absolute top-0 right-0 w-[240px] rotate-3" />
          <Postcard photo={HERO.photos[1]} eager className="absolute top-12 left-0 w-[220px] -rotate-3" />
          <figure className="absolute -bottom-16 left-28 w-[250px] rounded-2xl bg-white p-4 shadow-[0_18px_40px_-18px_rgb(18_48_61/0.5)]">
            <blockquote lang="en" className="text-[15px] leading-snug font-semibold text-ink">
              {HERO.quote.text}
            </blockquote>
            <figcaption className="mt-2 text-xs font-semibold text-mute">{HERO.quote.author}</figcaption>
          </figure>
        </div>
      </Container>
    </section>
  )
}
