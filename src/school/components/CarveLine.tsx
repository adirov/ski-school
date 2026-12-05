'use client'

import { useMotionValueEvent, useScroll, useSpring } from 'motion/react'
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { cn } from '@/school/lib/utils'
import { LINE_EVENT, MascotArt, type LinePlace } from './Mascot'
import { SPRITE_EVENT } from '@/school/lib/events'

/** На какой высоте экрана держится кончик линии. */
const HOLD = 0.55

/** Края, между которыми гуляет линия (доли ширины), и длина дуг: чередуются, чтобы кривые не были одинаковыми. */
const EDGES = [0.88, 0.14, 0.8, 0.1, 0.9, 0.2]
const STEPS = [760, 680, 840, 720]

/**
 * Что считается «объектом», под который линия ныряет: карточки, фото, формы и блоки
 * со сплошным фоном. Заголовки и абзацы сюда не входят — над ними маскот проезжает,
 * иначе он нырял бы и выныривал каждые пару секунд.
 */
const SOLID = 'article, img, form, table, [data-cover], .bg-coal, .bg-ink, .bg-snow'

/** Точки линии с шагом по дуге: считаются формулой Безье, без медленного getPointAtLength. */
interface Geometry {
  d: string
  xs: Float32Array
  ys: Float32Array
  lens: Float32Array
  total: number
}

const SAMPLES = 48

/** Строит «след карвинга»: плавные дуги от края к краю через всю высоту страницы. */
function buildPath(w: number, h: number): Geometry {
  let d = `M ${w * EDGES[0]} 0`
  const xs: number[] = [w * EDGES[0]]
  const ys: number[] = [0]
  const lens: number[] = [0]
  let y = 0
  let i = 0
  while (y < h) {
    const next = Math.min(y + STEPS[i % STEPS.length], h)
    const x0 = w * EDGES[i % EDGES.length]
    const x1 = w * EDGES[(i + 1) % EDGES.length]
    const span = next - y
    const c1y = y + span * 0.55
    const c2y = y + span * 0.45
    // Касательные на концах вертикальны: дуги стыкуются без изломов, высота только растёт
    d += ` C ${x0} ${c1y}, ${x1} ${c2y}, ${x1} ${next}`
    for (let k = 1; k <= SAMPLES; k++) {
      const t = k / SAMPLES
      const u = 1 - t
      const a = u * u * u
      const b = 3 * u * u * t
      const c = 3 * u * t * t
      const e = t * t * t
      const px = a * x0 + b * x0 + c * x1 + e * x1
      const py = a * y + b * c1y + c * c2y + e * next
      const last = xs.length - 1
      lens.push(lens[last] + Math.hypot(px - xs[last], py - ys[last]))
      xs.push(px)
      ys.push(py)
    }
    y = next
    i++
  }
  return {
    d,
    xs: Float32Array.from(xs),
    ys: Float32Array.from(ys),
    lens: Float32Array.from(lens),
    total: lens[lens.length - 1],
  }
}

/**
 * Фирменная линия — «след карвинга» — и маскот на её кончике. Линия тянется плавными
 * кривыми через всю страницу позади контента и рисуется по мере скролла.
 * Маскот едет по ней, пока её видно; когда линия ныряет под карточку или блок,
 * он прячется вместе с ней и выглядывает из угла экрана (см. Mascot).
 */
export function CarveLine() {
  const svg = useRef<SVGSVGElement>(null)
  const trail = useRef<SVGPathElement>(null)
  const fresh = useRef<SVGPathElement>(null)
  const rider = useRef<HTMLDivElement>(null)
  const gradient = useId()
  const [size, setSize] = useState({ w: 0, h: 0 })
  /** Картинка 3D-модели: приходит, когда модель загрузилась. До этого — плоский рисунок. */
  const [sprite, setSprite] = useState('')
  const solid = sprite !== ''
  /** Где маскот сейчас и когда это проверяли в последний раз. */
  const place = useRef<LinePlace>('none')
  const checked = useRef(0)
  const { scrollY } = useScroll()
  const smooth = useSpring(scrollY, { stiffness: 120, damping: 28, mass: 0.4 })

  useEffect(() => {
    const host = svg.current?.parentElement
    if (!host) return
    // Линия есть только на десктопе. Высота страницы меняется при каждом фильтре и раскрытии:
    // пересчитываем не чаще раза в 150 мс и только если размер правда поменялся
    const desktop = window.matchMedia('(min-width: 1024px)')
    let timer = 0
    const measure = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        if (!desktop.matches) return
        const w = host.clientWidth
        const h = host.scrollHeight
        setSize((old) => (Math.abs(old.w - w) < 2 && Math.abs(old.h - h) < 2 ? old : { w, h }))
      }, 150)
    }
    const ro = new ResizeObserver(measure)
    ro.observe(host)
    desktop.addEventListener('change', measure)
    return () => {
      ro.disconnect()
      desktop.removeEventListener('change', measure)
      window.clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    const onSprite = (e: Event) => setSprite((e as CustomEvent<string>).detail)
    window.addEventListener(SPRITE_EVENT, onSprite)
    return () => window.removeEventListener(SPRITE_EVENT, onSprite)
  }, [])

  const geo = useMemo(() => (size.h > 0 ? buildPath(size.w, size.h) : null), [size])
  const d = geo?.d ?? ''

  const update = (scroll: number) => {
    const path = trail.current
    const lookup = geo
    const frame = svg.current
    if (!path || !lookup || !frame) return

    // Кончик линии держится на высоте HOLD экрана; до начала скролла линии не видно
    const targetY = scroll < 8 ? 0 : scroll + window.innerHeight * HOLD
    const { xs, ys, lens, total } = lookup
    let lo = 0
    let hi = ys.length - 1
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1
      if (ys[mid] < targetY) lo = mid
      else hi = mid
    }
    const part = Math.min(1, Math.max(0, (targetY - ys[lo]) / (ys[hi] - ys[lo] || 1)))
    const length = targetY <= 0 ? 0 : lens[lo] + (lens[hi] - lens[lo]) * part

    path.style.strokeDasharray = `${length} ${total}`
    // Свежий след: последние 320 px ярче и толще остальной линии
    const tail = Math.min(320, length)
    if (fresh.current) fresh.current.style.strokeDasharray = `0 ${length - tail} ${tail} ${total}`

    // Маскот на кончике: носками вперёд по ходу линии
    const point = { x: xs[lo] + (xs[hi] - xs[lo]) * part, y: ys[lo] + (ys[hi] - ys[lo]) * part }
    const turn = (Math.atan2(ys[hi] - ys[lo], xs[hi] - xs[lo]) * 180) / Math.PI + 90
    if (rider.current) {
      rider.current.style.transform = `translate(${point.x}px, ${point.y}px) rotate(${turn}deg)`
    }

    // Нырнул ли кончик под объект: смотрим, что лежит поверх него на экране.
    // Проверка недешёвая, поэтому не чаще раза в 90 мс.
    const now = performance.now()
    if (now - checked.current < 90) return
    checked.current = now
    let next: LinePlace = 'none'
    if (length > 1) {
      const box = frame.getBoundingClientRect()
      const above = document.elementFromPoint(box.left + point.x, box.top + point.y)
      next = above?.closest(SOLID) ? 'behind' : 'line'
    }
    if (rider.current) rider.current.style.opacity = next === 'line' ? '1' : '0'
    if (next !== place.current) {
      place.current = next
      window.dispatchEvent(new CustomEvent<LinePlace>(LINE_EVENT, { detail: next }))
    }
  }

  useLayoutEffect(() => {
    if (!trail.current || !geo) return
    checked.current = 0
    update(smooth.get())
    // update читает актуальную таблицу, пересчитанную в этом же эффекте
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geo])

  useMotionValueEvent(smooth, 'change', update)

  return (
    <>
      <svg
        ref={svg}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
        viewBox={`0 0 ${size.w || 1} ${size.h || 1}`}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={gradient} x1="0" y1="0" x2="0" y2={size.h || 1} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#f1ed0e" />
            <stop offset="0.5" stopColor="#f1ed0e" />
            <stop offset="1" stopColor="#2fb4ff" />
          </linearGradient>
        </defs>
        {d && (
          <>
            <path
              ref={trail}
              d={d}
              fill="none"
              stroke={`url(#${gradient})`}
              strokeOpacity={0.4}
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeDasharray="0 1"
            />
            <path
              ref={fresh}
              d={d}
              fill="none"
              stroke={`url(#${gradient})`}
              strokeOpacity={0.9}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeDasharray="0 1"
            />
          </>
        )}
      </svg>

      {/* Маскот на линии: видна верхняя часть с лицом. Лежит в том же слое, что и линия, — под контентом */}
      <div
        ref={rider}
        aria-hidden
        className={cn(
          'pointer-events-none absolute left-0 top-0 z-0 hidden overflow-hidden opacity-0 transition-opacity duration-300 will-change-transform lg:block',
          solid ? '-ml-[28px] -mt-[52px] h-[104px] w-[56px]' : '-ml-[27px] -mt-[30px] h-[60px] w-[54px]',
        )}
      >
        {solid ? (
          <img src={sprite} alt="" className="h-full w-full object-contain" />
        ) : (
          <div className="origin-top-left scale-[0.34]">
            <MascotArt />
          </div>
        )}
      </div>
    </>
  )
}
