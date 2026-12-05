/** Язык страницы берём из <html lang>: /hybrid/ — русский, /hybrid/en/ — английский. */
export type Lang = 'ru' | 'en'
export const LANG: Lang = document.documentElement.lang === 'en' ? 'en' : 'ru'
export const LOCALE = LANG === 'en' ? 'en-US' : 'ru-RU'
export const t = <T,>(ru: T, en: T): T => (LANG === 'en' ? en : ru)

/** Ссылка на другую языковую версию (относительно текущей страницы). */
export const OTHER_LANG_HREF = LANG === 'en' ? '../' : 'en/'

export const PHONE = '+7 777 525 98 85'
export const WA_NUMBER = '77775259885'
export const waLink = (text?: string) =>
  `https://wa.me/${WA_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`
