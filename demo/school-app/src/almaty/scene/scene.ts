import './scene.css'
import { SCENE_MARKUP } from './art'

// Небо и солнце для каждой локации: лето, осень, зима, весна
const SKY = {
  top: ['#7fb8e6', '#9cc3de', '#9dbddc', '#86c1ea'],
  bot: ['#dcebf2', '#f6e3cc', '#eef3f8', '#e6f2ea'],
  sun: ['#fff1b8', '#ffd08a', '#fffaf0', '#fff1b8'],
}
const SUN_Y = [10, 22, 30, 14]

/**
 * Как одна локация сменяет другую:
 * pan  — камера едет вбок: слои уплывают влево с разной скоростью и растворяются, новые наплывают справа;
 * zoom — камера летит вперёд: слои увеличиваются и растворяются;
 * rise — смена декораций: старая опускается за нижний край, новая поднимается.
 * У каждой смены сезона свой переход (TRANSITIONS). Для проверки один режим на все смены можно задать в адресе: ?t=pan.
 */
type Mode = 'pan' | 'zoom' | 'rise'
const MODES: Mode[] = ['pan', 'zoom', 'rise']

/** Переход по номеру локации, которая приходит; dir — в какую сторону едет камера при pan */
const TRANSITIONS: Array<{ mode: Mode; dir: 1 | -1 }> = [
  { mode: 'pan', dir: -1 }, // весна → лето: возвращаемся, камера едет обратно
  { mode: 'pan', dir: 1 }, // лето → осень: едем дальше, камера уходит вбок
  { mode: 'zoom', dir: 1 }, // осень → зима: летим вперёд, в горы
  { mode: 'rise', dir: 1 }, // зима → весна: снег сходит вниз, степь поднимается
]

const MAX_DEPTH = 4
const STAGGER = 0.08
const SPAN = 1 - MAX_DEPTH * STAGGER

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const clamp = (v: number) => Math.min(1, Math.max(0, v))
const mix = (a: number, b: number, k: number) => a + (b - a) * k

function blend(colors: string[], a: number, b: number, k: number) {
  const ca = hex(colors[a])
  const cb = hex(colors[b])
  return `rgb(${ca.map((v, i) => Math.round(mix(v, cb[i], k))).join(' ')})`
}

interface Layer {
  el: SVGGElement
  /** Последние записанные значения — чтобы не трогать стили без изменений */
  transform: string
  opacity: string
  depth: number
  /** На сколько единиц опустить слой, чтобы он ушёл за нижний край (режим rise) */
  travel: number
}

/**
 * Ставит декорацию в host и связывает её со скроллом.
 * Остановки — элементы страницы с data-stop="0…3" (номер локации), в порядке следования.
 * Локация держится, пока читают её блок, и меняется только когда на экран въезжает следующая остановка
 * («окно» сезона): смена идёт, пока верх окна проезжает от низа экрана к его верхней четверти.
 */
export function mountScene(host: HTMLElement, onSeason?: (index: number) => void) {
  const asked = new URLSearchParams(window.location.search).get('t') as Mode | null
  const forced = asked && MODES.includes(asked) ? asked : null

  host.classList.add('scn')
  host.setAttribute('aria-hidden', 'true')
  host.innerHTML = SCENE_MARKUP

  const sets = [...host.querySelectorAll<SVGGElement>('.scn-set')].map((set) => ({
    el: set,
    layers: [...set.querySelectorAll<SVGGElement>('.scn-l')].map(
      (el): Layer => ({ el, transform: '', opacity: '', depth: Number(el.dataset.d), travel: 680 - Number(el.dataset.top) }),
    ),
  }))

  // Снег: мелкие хлопья, видны только зимой
  const bits = host.querySelector<HTMLElement>('.scn-bits')!
  const sky = host.querySelector<HTMLElement>('.scn-sky')!
  const sun = host.querySelector<HTMLElement>('.scn-sun')!
  const written = new Map<string, string>()
  const write = (el: HTMLElement, prop: string, value: string) => {
    const key = el.className + prop
    if (written.get(key) === value) return
    written.set(key, value)
    el.style.setProperty(prop, value)
  }
  const shown: boolean[] = []
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
  for (let i = 0; i < 40; i++) {
    const el = document.createElement('i')
    el.className = 'scn-bit'
    el.style.left = `${(rnd() * 100).toFixed(1)}%`
    el.style.animationDuration = `${(9 + rnd() * 9).toFixed(1)}s`
    el.style.animationDelay = `${(-rnd() * 18).toFixed(1)}s`
    bits.appendChild(el)
  }

  /** enter и exit: 0…1, насколько локация уже пришла и насколько уже ушла */
  const place = (index: number, enter: number, exit: number, mode: Mode = 'rise', dir = 1) => {
    const set = sets[index]
    const hidden = enter <= 0 || exit >= 1
    if (shown[index] !== !hidden) {
      shown[index] = !hidden
      set.el.style.display = hidden ? 'none' : ''
    }
    if (hidden) return
    for (const l of set.layers) {
      // Приход с замедлением в конце, уход с разгоном; ближние слои уходят первыми, дальние приходят первыми
      const come = 1 - (1 - clamp((enter - l.depth * STAGGER) / SPAN)) ** 3
      const gone = clamp((exit - (MAX_DEPTH - l.depth) * STAGGER) / SPAN) ** 2
      const style = l.el.style

      let transform = ''
      let opacity = ''
      if (mode === 'rise') {
        const y = (1 - come) * l.travel + gone * l.travel
        if (y) transform = `translateY(${y.toFixed(1)}px)`
      } else {
        const o = come * (1 - gone)
        if (o < 0.999) opacity = o.toFixed(3)
        if (mode === 'pan') {
          // Чем ближе слой, тем дальше он уезжает — отсюда ощущение глубины
          const shift = 70 + l.depth * 95
          const x = ((1 - come) * shift - gone * shift) * dir
          if (x) transform = `translateX(${x.toFixed(1)}px)`
        } else {
          const k = 0.04 + l.depth * 0.05
          const scale = 1 - (1 - come) * k * 0.7 + gone * k * 2
          if (scale !== 1) transform = `scale(${scale.toFixed(4)})`
        }
      }
      if (transform !== l.transform) {
        l.transform = transform
        style.transform = transform
      }
      if (opacity !== l.opacity) {
        l.opacity = opacity
        style.opacity = opacity
      }
    }
  }

  let frame = 0
  let season = -1

  const update = () => {
    frame = 0
    const stops = [...document.querySelectorAll<HTMLElement>('[data-stop]')]
    if (!stops.length) return
    const vh = window.innerHeight

    // Идём по остановкам сверху вниз: последняя, что уже показалась на экране, задаёт текущую смену
    let a = Number(stops[0].dataset.stop)
    let b = a
    let e = 0
    for (let i = 1; i < stops.length; i++) {
      const p = clamp((vh * 0.92 - stops[i].getBoundingClientRect().top) / (vh * 0.7))
      if (p <= 0) break
      a = Number(stops[i - 1].dataset.stop)
      b = Number(stops[i].dataset.stop)
      e = p
    }

    const { mode, dir } = forced ? { mode: forced, dir: 1 } : TRANSITIONS[b]
    // В режиме rise локации меняются встык, в остальных — растворяются друг в друге
    const overlap = mode === 'rise' ? 0.4 : 0.25
    for (let k = 0; k < sets.length; k++) {
      if (a === b || e <= 0) place(k, k === a ? 1 : 0, 0)
      else if (k === a) place(k, 1, clamp(e / (1 - overlap)), mode, dir)
      else if (k === b) place(k, clamp((e - overlap) / (1 - overlap)), 0, mode, dir)
      else place(k, 0, 0)
    }

    write(sky, '--scn-sky-top', blend(SKY.top, a, b, e))
    write(sky, '--scn-sky-bot', blend(SKY.bot, a, b, e))
    write(sun, '--scn-sun', blend(SKY.sun, a, b, e))
    write(sun, '--scn-sun-y', mix(SUN_Y[a], SUN_Y[b], e).toFixed(1))
    const snow = (a === 2 ? 1 - e : 0) + (b === 2 && a !== 2 ? e : 0)
    write(bits, 'opacity', snow.toFixed(2))

    // Сезон для шапки и акцентного цвета меняется в самом конце, когда прошлый блок почти уехал
    const now = e < 0.9 ? a : b
    if (now !== season) {
      season = now
      onSeason?.(now)
    }
  }

  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update)
  }

  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  window.addEventListener('load', onScroll)

  return () => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
    window.removeEventListener('load', onScroll)
    cancelAnimationFrame(frame)
    host.innerHTML = ''
  }
}
