'use client'

import { animate, createScope, stagger } from 'animejs'
import { Menu as MenuIcon, MessageCircle, Phone, X } from 'lucide-react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { DISCIPLINE, type Discipline } from '@/school/data'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { asset, getLang, perLang, PHONE, setLang, t, waLink, type Lang } from '@/school/i18n'
import { setDiscipline, useDiscipline } from '@/school/store'

const BASE = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '')
import { cn } from '@/school/lib/utils'

export type NavLink = { href: string; label: string }

/** Разделы главной: на главной это якоря, на других страницах ведут на главную к разделу. */
const SECTIONS = perLang(() => [
  { id: 'picker', label: t('Подобрать занятие', 'Find a lesson') },
  { id: 'programs', label: t('Занятия и цены', 'Lessons and prices') },
  { id: 'prepare', label: t('Как одеться', 'What to wear') },
  { id: 'booking', label: t('Записаться', 'Book a lesson') },
])

/** Переключатель языка: та же страница на другом языке, если перевод есть, иначе главная. */
export function LangSwitch({ pathsByLocale, className }: { pathsByLocale: Record<string, string[]>; className?: string }) {
  const lang = getLang()
  const other = lang === 'ru' ? 'en' : 'ru'
  const pathname = usePathname() || `/${lang}/`
  const rest = pathname.replace(/^\/[a-z]{2}(?=\/|$)/, '') || '/'
  const normalized = rest.endsWith('/') ? rest : `${rest}/`
  const href = `/${other}${pathsByLocale[other]?.includes(normalized) ? normalized : '/'}`
  return (
    <Link
      href={href}
      hrefLang={other}
      lang={other}
      aria-label={other === 'en' ? 'English version' : 'Русская версия'}
      className={cn(
        'eyebrow grid h-11 min-w-11 place-items-center rounded-full border border-line bg-coal px-3 text-snow transition-colors hover:border-snow/50',
        className,
      )}
    >
      {other.toUpperCase()}
    </Link>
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
    <Link
      href={`/${getLang()}/`}
      className="flex shrink-0 items-center gap-2 text-snow sm:gap-2.5"
      aria-label={t('Almaty Snowboard School — на главную', 'Almaty Snowboard School — home')}
    >
      <img src={asset('brand/logo.svg')} alt="" width={51} height={32} className="h-8 w-[3.2rem] rounded-sm ring-1 ring-line" />
      <span className="font-display text-[0.8rem] font-extrabold uppercase leading-tight tracking-wide sm:text-sm">
        Almaty
        <br />
        Snowboard School
      </span>
    </Link>
  )
}

/** Полноэкранное меню для телефона и планшета. */
function Menu({
  open,
  onClose,
  links,
  home,
  pathsByLocale,
}: {
  open: boolean
  onClose: () => void
  links: NavLink[]
  home: boolean
  pathsByLocale: Record<string, string[]>
}) {
  const items = [
    ...SECTIONS.map((x) => ({ href: home ? `#${x.id}` : `/${getLang()}/#${x.id}`, label: x.label })),
    ...links,
  ]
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
            {items.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="flex items-baseline gap-4 border-b border-line py-3 text-snow"
              >
                <span className="eyebrow w-6 text-mute">{String(i + 1).padStart(2, '0')}</span>
                <span className="-mx-[0.06em] overflow-hidden px-[0.06em] pt-[0.06em]">
                  <span className="menu-link display inline-block text-[clamp(1.5rem,6.4vw,3.25rem)]">
                    {item.label}
                  </span>
                </span>
              </Link>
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
              <LangSwitch pathsByLocale={pathsByLocale} />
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
  lang,
  links,
  pathsByLocale,
}: {
  lang: Lang
  links: NavLink[]
  pathsByLocale: Record<string, string[]>
}) {
  setLang(lang)
  const pathname = usePathname() || ''
  const home = /^\/(ru|en)\/?$/.test(pathname.replace(BASE, '')) || pathname.replace(BASE, '') === ''
  const discipline = useDiscipline()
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
  useEffect(() => setOpen(false), [pathname])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300',
          open ? 'border-line bg-ink' : scrolled || !home ? 'border-line bg-ink/85 backdrop-blur-md' : 'border-transparent',
        )}
      >
        <div className="relative flex h-16 items-center justify-between gap-3 px-4 lg:px-10">
          <Logo />

          {home && (
            <DisciplineToggle
              id="header"
              value={discipline}
              onChange={setDiscipline}
              className="max-md:hidden lg:absolute lg:left-1/2 lg:-translate-x-1/2"
            />
          )}

          <div className="flex items-center gap-3 2xl:gap-8">
            <nav className="eyebrow hidden items-center gap-6 text-mute 2xl:flex" aria-label={t('Разделы сайта', 'Site sections')}>
              {links.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={pathname.replace(BASE, '') === n.href ? 'page' : undefined}
                  className="text-mute transition-colors hover:text-snow aria-[current=page]:text-snow"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
            <Link
              href={home ? '#booking' : `/${lang}/#booking`}
              className="eyebrow rounded-full bg-sun px-5 py-3 text-ink transition hover:brightness-110 max-md:hidden"
              data-track="booking_click"
              data-track-item="header"
            >
              {t('Записаться', 'Book')}
            </Link>
            <LangSwitch pathsByLocale={pathsByLocale} className="max-lg:hidden" />
            <button
              type="button"
              aria-label={open ? t('Закрыть меню', 'Close menu') : t('Открыть меню', 'Open menu')}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((v) => !v)}
              className="grid size-11 place-items-center rounded-full border border-line bg-coal text-snow 2xl:hidden"
            >
              {open ? <X className="size-5" /> : <MenuIcon className="size-5" />}
            </button>
          </div>
        </div>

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

      <Menu open={open} onClose={close} links={links} home={home} pathsByLocale={pathsByLocale} />
    </>
  )
}
