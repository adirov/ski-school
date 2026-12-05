import { useEffect, useRef } from 'react'

/** Тач-экран или узкое окно: наведения нет, эффекты включаем по скроллу. */
export const TOUCH_QUERY = '(hover: none), (max-width: 767px)'

/**
 * На телефоне нет наведения, поэтому карточка «включается» (атрибут data-active),
 * когда проходит через центр экрана. Стили цепляются через group-data-[active]:*.
 */
export function useCenterActive<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia(TOUCH_QUERY).matches) return
    // Записей может прийти несколько за раз — актуальна последняя
    const onChange: IntersectionObserverCallback = (entries) =>
      el.toggleAttribute('data-active', entries[entries.length - 1].isIntersecting)
    const rootMargin = '-38% -30% -38% -30%'
    let io: IntersectionObserver
    try {
      // root: document — считаем от своего окна, даже если страницу встроили в рамку
      io = new IntersectionObserver(onChange, { root: document, rootMargin })
    } catch {
      io = new IntersectionObserver(onChange, { rootMargin })
    }
    io.observe(el)
    return () => {
      io.disconnect()
      el.removeAttribute('data-active')
    }
  }, [])

  return ref
}
