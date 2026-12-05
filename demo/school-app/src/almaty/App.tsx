import { useCallback, useState } from 'react'
import { ListChecks } from 'lucide-react'
import { FACTS, PROGRAMS, REVIEWS, type Season } from './content'
import { tr } from './lang'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About, Included, Stays } from './components/Included'
import { Request } from './components/Request'
import { Panel, Scene, SeasonBlock, SeasonWindow } from './components/SeasonIntro'
import { TourBuilder } from './components/TourBuilder'
import { TourDialog } from './components/TourDialog'
import { WinterLadder } from './components/WinterLadder'
import { Faq, Gallery, Guide, Reviews } from './components/Trust'

/**
 * Страница листается как год. За контентом стоит нарисованная декорация (Scene): у каждого сезона своё место —
 * озеро, Чарын, Шымбулак, Алтын-Эмель. Сезон — это блок в две колонки (SeasonBlock): название сезона с одной
 * стороны, панели с контентом с другой; сторона чередуется, поэтому страница не идёт одним столбиком.
 * Между блоками оставлены просветы, где декорацию видно целиком, — там локации и сменяют друг друга.
 */
/** В боковой колонке каждого сезона — своё содержимое, чтобы блоки не выглядели однотипно */
const card = 'rounded-3xl bg-white/92 p-5 shadow-[0_18px_40px_-24px_rgb(18_48_61/0.5)]'

function FactsAside() {
  return (
    <dl className="grid grid-cols-2 gap-3">
      {FACTS.map((f) => (
        <div key={f.label} className={card}>
          <dt className="sr-only">{f.label}</dt>
          <dd>
            <span className="block text-[26px] leading-none font-extrabold tracking-[-0.02em] whitespace-nowrap text-ink">
              {f.value}
            </span>
            <span className="mt-1.5 block text-sm text-body">{f.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}

function SchoolAside({ onOpen }: { onOpen: (id: string) => void }) {
  const prices = PROGRAMS.snowboard.sections[0]?.list.slice(0, 3) ?? []
  return (
    <div className={card}>
      <p className="text-sm font-extrabold tracking-[0.12em] text-[#0a6fc2] uppercase">{tr('Школа сноуборда', 'Snowboard school')}</p>
      <ul className="mt-3 space-y-2.5">
        {prices.map((item) => (
          <li key={item} className="text-[15px] leading-snug text-ink">
            {item}
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => onOpen('snowboard')}
        className="mt-4 inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#dcebf9] px-4 text-sm font-bold text-ink hover:text-link"
      >
        <ListChecks size={15} aria-hidden="true" />
        {tr('Все условия', 'All details')}
      </button>
    </div>
  )
}

function QuoteAside() {
  const review = REVIEWS[1]
  return (
    <figure className={card}>
      <blockquote lang="en" className="text-[20px] leading-snug font-bold tracking-[-0.01em] text-ink">
        {review.text}
      </blockquote>
      <figcaption className="mt-4 text-sm font-semibold text-mute">
        {review.author} · Google · {review.date}
      </figcaption>
    </figure>
  )
}

export default function App() {
  const [active, setActive] = useState<Season>('summer')
  const [pick, setPick] = useState('')
  const [tour, setTour] = useState<string | null>(null)

  // Сцена сообщает сезон: по нему подсвечивается сезон в шапке
  const onSeason = useCallback((season: Season) => {
    document.documentElement.dataset.season = season
    setActive(season)
  }, [])

  // «Стоимость» на карточке и «Добавить в заявку» в окне тура подставляют маршрут в заявку и ведут к ней
  const pickOffer = (id: string) => {
    setTour(null)
    setPick(id)
    // Окно тура возвращает странице прокрутку на следующем кадре — едем к заявке после этого
    requestAnimationFrame(() =>
      document.getElementById('request')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    )
  }

  return (
    <>
      <Scene onSeason={onSeason} />
      <Header active={active} />
      <main className="relative z-10">
        <Hero />

        <div className="space-y-[36vh]">
          <SeasonBlock id="summer" season="summer" side="left">
            <Panel>
              <TourBuilder onPick={pickOffer} onOpen={setTour} />
            </Panel>
          </SeasonBlock>

          {/* Осень и весна — переходные сезоны: здесь рассказ о компании и отзывы */}
          <SeasonBlock id="autumn" season="autumn" side="right" aside={<FactsAside />}>
            <Panel tint className="lg:mr-10">
              <About onOpen={setTour} />
            </Panel>
            <Panel>
              <Included />
            </Panel>
            <Panel className="lg:ml-10">
              <Stays onOpen={setTour} />
            </Panel>
          </SeasonBlock>

          <SeasonBlock id="winter" season="winter" side="left" aside={<SchoolAside onOpen={setTour} />}>
            <Panel>
              <WinterLadder onPick={pickOffer} onOpen={setTour} />
            </Panel>
          </SeasonBlock>

          <SeasonBlock id="spring" season="spring" side="right" aside={<QuoteAside />}>
            <Panel className="lg:ml-10">
              <Reviews />
            </Panel>
            <Panel>
              <Gallery />
            </Panel>
            <Panel tint className="lg:mr-10">
              <Guide onOpen={setTour} />
            </Panel>
          </SeasonBlock>
        </div>

        {/* Год замкнулся: снова летнее озеро и заявка */}
        <div className="mt-[16vh]">
          <SeasonWindow season="summer" title={tr('Когда едем?', 'When do we go?')} note={tr('Год замкнулся — снова лето', 'The year comes full circle — summer again')} />
        </div>
        <div className="mx-auto w-[min(1280px,100%-24px)] space-y-6 pb-24 sm:w-[min(1280px,100%-48px)]">
          <Request pick={pick} onPick={setPick} />
          <Panel>
            <Faq />
          </Panel>
        </div>
      </main>
      <Footer />
      <TourDialog id={tour} onClose={() => setTour(null)} onPick={pickOffer} />
    </>
  )
}
