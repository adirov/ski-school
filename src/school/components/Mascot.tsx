'use client'

import { X } from 'lucide-react'
import { Suspense, lazy, useEffect, useId, useState } from 'react'
import { t, perLang } from '@/school/i18n'
import { cn } from '@/school/lib/utils'

// 3D-модель и three.js грузятся отдельным куском и не задерживают первый экран
const Mascot3D = lazy(() => import('./Mascot3D'))

/**
 * Пробный маскот: пара лыж как один герой — в горнолыжной маске, с варежками
 * (и для лыж, и для сноуборда: модели доски нет). На десктопе он едет по линии (см. CarveLine), а когда
 * линия ныряет под контент — выглядывает из правого нижнего угла и говорит подсказку.
 * На телефоне линии нет: он выглядывает из-за нижней панели на каждом разделе.
 * В углу показывается 3D-модель (Mascot3D); плоский рисунок остаётся запасным —
 * пока модель грузится и если WebGL недоступен.
 */

/** hidden — спрятан; peek — выглянул и говорит; low — договорил, торчат только глаза; cheer — радуется. */
type State = 'hidden' | 'low' | 'peek' | 'cheer'

/** Где сейчас маскот на линии: none — линии ещё нет, line — едет на виду, behind — нырнул под контент. */
export type LinePlace = 'none' | 'line' | 'behind'

/** Событие от линии: кончик показался или спрятался. В detail — LinePlace. */
export const LINE_EVENT = 'snowschool:line'

/** Событие от формы записи: заявка собрана и открыт WhatsApp. */
export const BOOKED_EVENT = 'snowschool:booked'

/** Подсказки по разделам страницы (ключ — id секции): идут по кругу, каждое появление — новая. */
const TIPS: Record<string, string[]> = perLang(() => ({
  picker: [
    t('Привет! Ответь на три вопроса, подберу программу и покажу цену.', 'Hi! Answer three questions and I will pick a lesson and show the price.'),
    t('Меняй ответы, и программа справа подстроится.', 'Change the answers and the lesson on the right will update.'),
  ],
  programs: [
    t('Жёлтые карточки — группа, голубые — один на один.', 'Yellow cards are group lessons, blue ones are one to one.'),
    t('В группе от 2 до 5 человек, цена с человека.', 'Groups are 2 to 5 people, priced per person.'),
    t('Нажми «Записаться», и программа сразу подставится в форму.', 'Press “Book” and the lesson goes straight into the form.'),
  ],
  coaches: [
    t('Инструкторы с опытом от 10 до 40 лет.', 'Instructors with 10 to 40 years of experience.'),
    t('Яркая плашка — инструкторы по твоей дисциплине.', 'The bright label marks instructors for your sport.'),
  ],
  place: [
    t('Катаем на четырёх курортах под Алматы.', 'We ride at four resorts near Almaty.'),
    t('Ски-пасс покупаешь сам в кассе курорта.', 'You buy the ski pass yourself at the resort.'),
  ],
  prepare: [
    t('Шлем и перчатки обязательны!', 'Helmet and gloves are a must!'),
    t('Урок начинается строго по времени: приходи уже в экипировке.', 'The lesson starts on time: come fully equipped.'),
  ],
  booking: [
    t('Выбери курорт и дату, а я соберу сообщение в WhatsApp.', 'Pick a resort and a date, and I will put together a WhatsApp message.'),
    t('Заявка — это запрос: время и инструктора подтвердим в ответ.', 'A request is an enquiry: we confirm the time and instructor in reply.'),
  ],
}))

/** Реплика после отправки заявки. */
const bookedTip = () => t('Отлично! Отправь сообщение в WhatsApp, и мы подтвердим время.', 'Great! Send the WhatsApp message and we will confirm the time.')

const SECTIONS = ['picker', 'programs', 'coaches', 'place', 'prepare', 'booking']

function Face({ lens }: { lens: string }) {
  return (
    <g>
      {/* ремешок, оправа и тёмная линза; глаза рисуются поверх линзы */}
      <rect x="24" y="62" width="112" height="20" fill="#111" />
      <rect x="22" y="46" width="116" height="56" rx="24" fill="#f4f4f1" stroke="#000" strokeWidth="3" />
      <rect x="30" y="54" width="100" height="40" rx="18" fill={`url(#${lens})`} />
      <path d="M40 59 H58 L46 89 H36 Z" fill="#fff" opacity="0.14" />
      <g className="peeker-eyes">
        <ellipse cx="60" cy="74" rx="11" ry="12" fill="#fff" />
        <ellipse cx="100" cy="74" rx="11" ry="12" fill="#fff" />
        <g className="peeker-pupils">
          <circle cx="61" cy="75" r="5.4" fill="#000" />
          <circle cx="101" cy="75" r="5.4" fill="#000" />
          <circle cx="63" cy="72.5" r="1.7" fill="#fff" />
          <circle cx="103" cy="72.5" r="1.7" fill="#fff" />
        </g>
      </g>
      {/* рот: улыбка, а пока говорит — открывается */}
      <path
        className="peeker-smile"
        d="M66 118 Q80 131 94 118"
        fill="none"
        stroke="#000"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <ellipse className="peeker-open" cx="80" cy="122" rx="8.5" ry="7" fill="#000" />
    </g>
  )
}

/** Тело маскота: носки вверх, остальное уходит вниз за край. Рисунок 160×300. */
export function MascotArt() {
  const lens = useId()
  return (
    <svg viewBox="0 0 160 300" width="160" height="300" className="block" aria-hidden>
      <defs>
        <linearGradient id={lens} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0c1a25" />
          <stop offset="1" stopColor="#23485e" />
        </linearGradient>
      </defs>
      {/* две лыжи — два цвета сайта; маска поверх обеих делает их одним героем */}
      <path d="M32 300 V31 A23 23 0 0 1 78 31 V300 Z" fill="#f1ed0e" stroke="#000" strokeWidth="3" />
      <path d="M82 300 V31 A23 23 0 0 1 128 31 V300 Z" fill="#2fb4ff" stroke="#000" strokeWidth="3" />
      <path d="M55 150 V300 M105 150 V300" stroke="#000" strokeOpacity="0.22" strokeWidth="3" />
      <Face lens={lens} />
    </svg>
  )
}

function Mitten({ side }: { side: 'l' | 'r' }) {
  return (
    <svg
      viewBox="0 0 46 44"
      width="46"
      height="44"
      aria-hidden
      className={cn('peeker-hand absolute -bottom-3.5', side === 'l' ? 'peeker-hand-l left-0' : 'peeker-hand-r right-0')}
    >
      <g transform={side === 'l' ? 'translate(46 0) scale(-1 1)' : undefined}>
        <ellipse cx="37" cy="21" rx="6.5" ry="10" fill="#f4f4f1" stroke="#000" strokeWidth="3" transform="rotate(22 37 21)" />
        <rect x="6" y="2" width="30" height="36" rx="13" fill="#f4f4f1" stroke="#000" strokeWidth="3" />
        <rect x="4" y="30" width="34" height="12" rx="4" fill={side === 'l' ? '#f1ed0e' : '#2fb4ff'} stroke="#000" strokeWidth="3" />
      </g>
    </svg>
  )
}

export function Mascot() {
  const [state, setState] = useState<State>('hidden')
  const [talk, setTalk] = useState(false)
  const [tip, setTip] = useState(TIPS.picker[0])
  /** На телефоне маскот стоит на нижней панели; когда она прячется — опускается на край экрана. */
  const [lifted, setLifted] = useState(true)
  /** armed — пора грузить 3D (после первого экрана); solid — модель загрузилась и показана. */
  const [armed, setArmed] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setArmed(true), 2500)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    let section = '' // раздел в центре экрана
    let place: LinePlace = 'none'
    let cheering = false
    const turn: Record<string, number> = {} // какая подсказка раздела следующая
    let settle = 0
    let talkTimer = 0
    let hideTimer = 0
    let cheerTimer = 0

    /** Следующая подсказка раздела. false — про этот раздел сказать нечего. */
    const say = (key: string) => {
      const list = TIPS[key]
      if (!list) return false
      const i = turn[key] ?? 0
      turn[key] = (i + 1) % list.length
      setTip(list[i])
      setTalk(true)
      return true
    }

    // Десктоп: выглянул — всегда с подсказкой; договорил — опустился до глаз и ждёт
    const appear = () => {
      window.clearTimeout(talkTimer)
      if (!say(section)) {
        setState('hidden')
        setTalk(false)
        return
      }
      setState('peek')
      talkTimer = window.setTimeout(() => {
        setTalk(false)
        if (place === 'behind' && !cheering) setState('low')
      }, 6000)
    }

    const vanish = () => {
      window.clearTimeout(talkTimer)
      setTalk(false)
      setState('hidden')
    }

    // Линия может нырнуть под мелкий объект на долю секунды — на такое не реагируем
    const onLine = (e: Event) => {
      const next = (e as CustomEvent<LinePlace>).detail
      window.clearTimeout(settle)
      settle = window.setTimeout(
        () => {
          if (next === place) return
          place = next
          if (cheering || !desktop.matches) return
          if (place === 'behind') appear()
          else vanish()
        },
        next === 'behind' ? 280 : 400,
      )
    }
    window.addEventListener(LINE_EVENT, onLine)

    const io = new IntersectionObserver(
      (entries) => {
        const entered = entries.filter((e) => e.isIntersecting).at(-1)
        if (!entered || entered.target.id === section) return
        section = entered.target.id
        if (cheering) return
        if (desktop.matches) {
          // Новый раздел, а он уже в углу — выглядывает снова с новой подсказкой
          if (place === 'behind') appear()
          return
        }
        // Телефон: выглядывает на каждом разделе, каждый раз
        if (!say(section)) return
        setState('peek')
        window.clearTimeout(hideTimer)
        hideTimer = window.setTimeout(vanish, 7500)
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    for (const id of SECTIONS) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }

    // Заявка принята — радуется, где бы ни был
    const onBooked = () => {
      cheering = true
      window.clearTimeout(talkTimer)
      window.clearTimeout(hideTimer)
      window.clearTimeout(cheerTimer)
      setTip(bookedTip())
      setState('cheer')
      setTalk(true)
      cheerTimer = window.setTimeout(() => {
        cheering = false
        if (desktop.matches && place === 'behind') {
          setTalk(false)
          setState('low')
        } else {
          vanish()
        }
      }, 5500)
    }
    window.addEventListener(BOOKED_EVENT, onBooked)

    return () => {
      window.removeEventListener(LINE_EVENT, onLine)
      window.removeEventListener(BOOKED_EVENT, onBooked)
      window.clearTimeout(settle)
      window.clearTimeout(talkTimer)
      window.clearTimeout(hideTimer)
      window.clearTimeout(cheerTimer)
      io.disconnect()
    }
  }, [])

  // Нижняя панель телефона прячется на форме записи (см. Dock) — тогда и опора маскота ниже
  useEffect(() => {
    const target = document.getElementById('booking')
    if (!target) return
    const io = new IntersectionObserver(([entry]) => setLifted(!entry.isIntersecting), {
      rootMargin: '0px 0px -35% 0px',
    })
    io.observe(target)
    return () => io.disconnect()
  }, [])

  return (
    <div
      data-state={state}
      data-talk={talk}
      data-solid={solid}
      className={cn(
        'peeker pointer-events-none fixed right-2 z-20 transition-[bottom] duration-300 md:right-5 md:z-40',
        lifted ? 'bottom-[calc(4rem+env(safe-area-inset-bottom))] md:bottom-0' : 'bottom-0',
      )}
    >
      <div
        role="status"
        className="peeker-bubble absolute bottom-6 right-[104px] w-[min(62vw,15.5rem)] rounded-2xl rounded-br-none bg-snow py-3 pl-4 pr-9 text-sm font-medium leading-snug text-ink shadow-[0_12px_40px_rgb(0_0_0/0.6)] md:bottom-24 md:right-[166px]"
      >
        {tip}
        <button
          type="button"
          onClick={() => setTalk(false)}
          aria-label={t('Закрыть подсказку', 'Close tip')}
          tabIndex={talk ? 0 : -1}
          className={cn(
            'absolute right-1 top-1 grid size-7 place-items-center rounded-full text-ink/50 transition hover:bg-ink/10 hover:text-ink',
            talk && 'pointer-events-auto',
          )}
        >
          <X className="size-3.5" strokeWidth={3} />
        </button>
      </div>

      {/* Окно, за нижним краем которого маскот прячется */}
      <div aria-hidden className="relative h-[134px] w-[100px] overflow-hidden md:h-[216px] md:w-[160px]">
        <div className="absolute bottom-0 left-0 h-[216px] w-[160px] origin-bottom-left scale-[0.62] md:scale-100">
          <div className="peeker-body absolute inset-x-0 top-1">
            {armed && (
              <Suspense fallback={null}>
                <Mascot3D pose={state} talk={talk} onReady={() => setSolid(true)} />
              </Suspense>
            )}
            <div className={cn(solid && 'invisible')}>
              <MascotArt />
            </div>
          </div>
          {/* У 3D-модели варежки свои */}
          {!solid && (
            <>
              <Mitten side="l" />
              <Mitten side="r" />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
