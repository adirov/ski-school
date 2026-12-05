// Язык страницы: выбирается при загрузке (?lang=en или прошлый выбор), переключатель перезагружает страницу

export type Lang = 'ru' | 'en'

const KEY = 'almaty-lang'
const SCROLL_KEY = 'almaty-scroll'

function detect(): Lang {
  const asked = new URLSearchParams(window.location.search).get('lang')
  if (asked === 'ru' || asked === 'en') return asked
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'ru' || saved === 'en') return saved
  } catch {
    // хранилище может быть недоступно — тогда просто русский
  }
  return 'ru'
}

export const LANG: Lang = detect()
export const EN = LANG === 'en'

/** Строка на текущем языке: tr('Программа', 'Program') */
export const tr = (ru: string, en: string) => (EN ? en : ru)

/** Переключает язык с сохранением места на странице */
export function switchLang(next: Lang) {
  if (next === LANG) return
  try {
    localStorage.setItem(KEY, next)
    sessionStorage.setItem(SCROLL_KEY, String(Math.round(window.scrollY)))
  } catch {
    // без хранилища просто откроем страницу с начала
  }
  const url = new URL(window.location.href)
  url.searchParams.set('lang', next)
  window.location.replace(url)
}

/** После переключения возвращает прокрутку туда, где был гость */
export function restoreScroll() {
  let y: string | null = null
  try {
    y = sessionStorage.getItem(SCROLL_KEY)
    sessionStorage.removeItem(SCROLL_KEY)
  } catch {
    return
  }
  if (y) setTimeout(() => window.scrollTo({ top: Number(y), behavior: 'instant' }), 60)
}
