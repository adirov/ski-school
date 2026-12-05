import { animate, createScope, stagger } from 'animejs'
import { Menu as MenuIcon, MessageCircle, Phone, X } from 'lucide-react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { DISCIPLINE, type Discipline } from '@/data'
import { LANG, OTHER_LANG_HREF, PHONE, t, waLink } from '@/i18n'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '#picker', label: t('Подбор', 'Finder') },
  { href: '#programs', label: t('Цены', 'Prices') },
  { href: '#place', label: t('Курорты', 'Resorts') },
  { href: '#prepare', label: t('Как одеться', 'What to wear') },
  { href: '#faq', label: t('Вопросы', 'FAQ') },
]

const MENU = [
  { href: '#picker', label: t('Подбор', 'Finder') },
  { href: '#programs', label: t('Программы и цены', 'Lessons & prices') },
  { href: '#coaches', label: t('Инструкторы', 'Instructors') },
  { href: '#place', label: t('Где катаем', 'Where we ride') },
  { href: '#prepare', label: t('Как одеться', 'What to wear') },
  { href: '#booking', label: t('Запись', 'Booking') },
  { href: '#faq', label: t('Вопросы', 'FAQ') },
]

/** Переключатель языка: ссылка на вторую версию страницы. */
export function LangSwitch({ className }: { className?: string }) {
  return (
    <a
      href={OTHER_LANG_HREF}
      hrefLang={LANG === 'ru' ? 'en' : 'ru'}
      lang={LANG === 'ru' ? 'en' : 'ru'}
      aria-label={LANG === 'ru' ? 'English version' : 'Русская версия'}
      className={cn(
        'eyebrow grid h-11 min-w-11 place-items-center rounded-full border border-line bg-coal px-3 transition-colors hover:border-snow/50',
        className,
      )}
    >
      {LANG === 'ru' ? 'EN' : 'RU'}
    </a>
  )
}

export function DisciplineToggle({
  value,
  onChange,
  id,
  big = false,
  className,
}: {
  value: Discipline
  onChange: (d: Discipline) => void
  id: string
  /** Крупный вариант для нижней панели на телефоне: цель нажатия от 44 px. */
  big?: boolean
  className?: string
}) {
  return (
    <div
      role="group"
      aria-label={t('Дисциплина', 'Sport')}
      className={cn('inline-flex shrink-0 rounded-full border border-line bg-coal p-1', className)}
    >
      {(['ski', 'board'] as const).map((d) => {
        const active = value === d
        return (
          <button
            key={d}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(d)}
            className={cn(
              'eyebrow relative rounded-full transition-colors duration-300',
              big ? 'px-3 py-3.5' : 'px-3 py-2.5 sm:px-4',
              active ? 'text-ink' : 'text-mute hover:text-snow',
            )}
          >
            {active && (
              <motion.span
                layoutId={`${id}-pill`}
                className="absolute inset-0 rounded-full bg-snow"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative">{DISCIPLINE[d].label}</span>
          </button>
        )
      })}
    </div>
  )
}

export function Logo() {
  return (
    <a
      href="#top"
      className="flex shrink-0 items-center gap-2 sm:gap-2.5"
      aria-label={t('Almaty Snowboard School — в начало', 'Almaty Snowboard School — to the top')}
    >
      <svg viewBox="0 0 64 40" className="h-7 w-11" aria-hidden>
        <rect width="64" height="40" fill="var(--color-sun)" />
        <path d="M6 35 20 15l2.8 4L28 6l6.6 11.5 3-3.8L58 35h-7L44 25.8 41.6 29 34 17l-3.8 7.8L26 19.6 14 35z" fill="#000" />
      </svg>
      <span className="font-display font-black uppercase italic leading-[0.95] tracking-tight">
        <span className="eyebrow block not-italic text-mute">Almaty</span>
        <span className="block text-[0.95rem] sm:text-lg">
          Snow<span className="text-sun">board</span> School
        </span>
      </span>
    </a>
  )
}

/** Полноэкранное меню для телефона и планшета. */
function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)

    // anime.js: пункты меню выезжают из-под маски по очереди
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const scope = reduced
      ? null
      : createScope({ root }).add(() => {
          animate('.menu-link', {
            y: ['110%', '0%'],
            duration: 750,
            delay: stagger(55, { start: 140 }),
            ease: 'outExpo',
          })
          animate('.menu-fade', { opacity: [0, 1], duration: 500, delay: 520, ease: 'outQuad' })
        })

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      scope?.revert()
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={root}
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t('Меню', 'Menu')}
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink px-4 pb-8 pt-20 sm:px-8 2xl:hidden"
        >
          <nav aria-label={t('Разделы', 'Sections')} className="mt-2">
            {MENU.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="flex items-baseline gap-4 border-b border-line py-3.5"
              >
                <span className="eyebrow w-6 text-mute">0{i + 1}</span>
                <span className="-mx-[0.06em] overflow-hidden px-[0.06em] pt-[0.06em]">
                  <span className="menu-link display inline-block text-[clamp(1.75rem,8.4vw,4rem)]">
                    {item.label}
                  </span>
                </span>
              </a>
            ))}
          </nav>

          <div className="menu-fade mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-snow/80">
              <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="flex items-center gap-3">
                <Phone className="size-4 text-sun" /> {PHONE}
              </a>
              <a href={waLink()} target="_blank" rel="noreferrer" className="flex items-center gap-3">
                <MessageCircle className="size-4 text-sun" /> WhatsApp
              </a>
              <LangSwitch />
            </div>
            <p className="flex items-center gap-4 text-xs text-mute">
              <span className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-sun" /> {t('группа', 'group')}
              </span>
              <span className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-ice" /> {t('индивидуально', 'private')}
              </span>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function Header({
  discipline,
  onDiscipline,
}: {
  discipline: Discipline
  onDiscipline: (d: Discipline) => void
}) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const close = useCallback(() => setOpen(false), [])
  const riderLeft = useTransform(scrollYProgress, (v) => `${v * 100}%`)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300',
          open ? 'border-line bg-ink' : scrolled ? 'border-line bg-ink/80 backdrop-blur-md' : 'border-transparent',
        )}
      >
        <div className="relative flex h-16 items-center justify-between gap-3 px-4 lg:px-10">
          <Logo />

          <DisciplineToggle
            id="header"
            value={discipline}
            onChange={onDiscipline}
            className="max-md:hidden lg:absolute lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="flex items-center gap-3 2xl:gap-8">
            <nav className="eyebrow hidden items-center gap-7 text-mute 2xl:flex" aria-label={t('Разделы', 'Sections')}>
              {NAV.map((n) => (
                <a key={n.href} href={n.href} className="transition-colors hover:text-snow">
                  {n.label}
                </a>
              ))}
            </nav>
            <a
              href="#booking"
              className="eyebrow rounded-full bg-sun px-5 py-3 text-ink transition hover:brightness-110 max-md:hidden"
            >
              {t('Записаться', 'Book')}
            </a>
            <LangSwitch className="max-lg:hidden" />
            <button
              type="button"
              aria-label={open ? t('Закрыть меню', 'Close menu') : t('Открыть меню', 'Open menu')}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((v) => !v)}
              className="grid size-11 place-items-center rounded-full border border-line bg-coal 2xl:hidden"
            >
              {open ? <X className="size-5" /> : <MenuIcon className="size-5" />}
            </button>
          </div>
        </div>

        {/* На телефоне линию-след заменяет полоса прогресса: от жёлтого к голубому */}
        <motion.div
          aria-hidden
          style={{ scaleX: scrollYProgress }}
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-linear-to-r from-sun to-ice lg:hidden"
        />
        <motion.span
          aria-hidden
          style={{ left: riderLeft }}
          className="absolute -bottom-1 -ml-1.5 size-2.5 rounded-full bg-snow ring-2 ring-ink lg:hidden"
        />
      </header>

      <Menu open={open} onClose={close} />
    </>
  )
}
