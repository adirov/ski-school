/**
 * Язык новой главной и общих блоков дизайна. Текущий язык ставит LangProvider во время рендера
 * (на сервере при сборке и в браузере), t() и perLang() читают его.
 */
export type Lang = 'ru' | 'en'

let current: Lang =
  typeof document !== 'undefined' && document.documentElement.lang === 'en' ? 'en' : 'ru'

export const setLang = (lang: Lang) => {
  current = lang
}
export const getLang = () => current
export const locale = () => (current === 'en' ? 'en-US' : 'ru-RU')
export const t = <T,>(ru: T, en: T): T => (current === 'en' ? en : ru)

/**
 * Константа, зависящая от языка: собирается один раз на каждый язык и читается как обычный объект или массив.
 * Так модульные списки (меню, программы, подсказки) не застывают на языке первой сборки.
 */
export function perLang<T extends object>(make: () => T): T {
  const cache = new Map<Lang, T>()
  const value = () => {
    let v = cache.get(current)
    if (!v) {
      v = make()
      cache.set(current, v)
    }
    return v
  }
  const target = (Array.isArray(value()) ? [] : {}) as T
  return new Proxy(target, {
    get: (_, key) => {
      const v = value() as Record<PropertyKey, unknown>
      const x = v[key]
      return typeof x === 'function' ? (x as (...a: unknown[]) => unknown).bind(v) : x
    },
    has: (_, key) => key in value(),
    ownKeys: () => Reflect.ownKeys(value()),
    getOwnPropertyDescriptor: (_, key) => {
      const d = Reflect.getOwnPropertyDescriptor(value(), key)
      if (d && key !== 'length') d.configurable = true
      return d
    },
  })
}

export const PHONE = '+7 777 525 98 85'
export const WA_NUMBER = '77775259885'
export const waLink = (text?: string) =>
  `https://wa.me/${WA_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`

/** Путь от корня сайта с учётом basePath (GitHub Pages). */
export const asset = (p: string) => `${(process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '')}/${p.replace(/^\//, '')}`
