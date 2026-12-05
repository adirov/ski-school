import { animate } from 'animejs'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { Level } from '@/data'

/** Профиль горы: пологий учебный склон слева, крутой верх справа. */
const LINE = 'M 10 132 C 130 130, 200 120, 270 100 S 390 62, 450 44 S 545 16, 590 10'
const AREA = `${LINE} L 590 150 L 10 150 Z`

/** Где на горе стоит райдер для каждого уровня: доля пути, зона и высота над уровнем моря. */
const STOPS: Record<Level, { t: number; zone: string; alt: number }> = {
  zero: { t: 0.1, zone: 'Учебный склон', alt: 2260 },
  mid: { t: 0.54, zone: 'Красные трассы', alt: 2840 },
  pro: { t: 0.94, zone: 'Чёрные трассы и парк', alt: 3200 },
}

/**
 * «Умная» деталь подбора: райдер едет по склону к зоне выбранного уровня,
 * за ним остаётся след в цвете рекомендованного формата (anime.js ведёт позицию и высоту).
 */
export function Slope({ level, color }: { level: Level; color: string }) {
  const line = useRef<SVGPathElement>(null)
  const trail = useRef<SVGPathElement>(null)
  const rider = useRef<SVGGElement>(null)
  const altitude = useRef<HTMLSpanElement>(null)
  const state = useRef({ t: STOPS[level].t, alt: STOPS[level].alt })
  const [marks, setMarks] = useState<{ x: number; y: number }[]>([])

  const place = () => {
    const path = line.current
    if (!path) return
    const length = path.getTotalLength()
    const point = path.getPointAtLength(length * state.current.t)
    rider.current?.setAttribute('transform', `translate(${point.x} ${point.y})`)
    trail.current?.setAttribute('stroke-dasharray', `${length * state.current.t} ${length}`)
    if (altitude.current) altitude.current.textContent = Math.round(state.current.alt).toLocaleString('ru-RU')
  }

  useLayoutEffect(() => {
    const path = line.current
    if (!path) return
    const length = path.getTotalLength()
    setMarks(
      Object.values(STOPS).map(({ t }) => {
        const point = path.getPointAtLength(length * t)
        return { x: point.x, y: point.y }
      }),
    )
    place()
  }, [])

  useEffect(() => {
    const target = STOPS[level]
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      state.current.t = target.t
      state.current.alt = target.alt
      place()
      return
    }
    const ride = animate(state.current, {
      t: target.t,
      alt: target.alt,
      duration: 950,
      ease: 'inOutQuart',
      onUpdate: place,
    })
    return () => {
      ride.pause()
    }
  }, [level])

  return (
    <figure className="border-t border-line pt-6">
      <figcaption className="eyebrow flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 text-mute">
        <span>Твоё место на горе</span>
        <span className="text-snow">
          {STOPS[level].zone} · <span ref={altitude} /> м
        </span>
      </figcaption>

      <svg viewBox="0 0 600 150" className="mt-4 block h-auto w-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id="slope-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.09" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={AREA} fill="url(#slope-fill)" />
        <path ref={line} d={LINE} fill="none" stroke="#3a3c43" strokeWidth="2" />
        <path
          ref={trail}
          d={LINE}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          style={{ transition: 'stroke 0.4s' }}
        />
        {marks.map((mark, i) => (
          <circle key={i} cx={mark.x} cy={mark.y} r="4" fill="#000" stroke="var(--color-mute)" strokeWidth="1.5" />
        ))}
        <g ref={rider}>
          <circle r="16" fill={color} opacity="0.22" style={{ transition: 'fill 0.4s' }} />
          <circle r="7.5" fill={color} stroke="#000" strokeWidth="2.5" style={{ transition: 'fill 0.4s' }} />
        </g>
      </svg>
    </figure>
  )
}
