import { useEffect, useState } from 'react'
import { PHONE, PHONE_HREF, SEASONS, SEASON_COLOR, waLink, type Season } from '../content'
import { LANG, switchLang, tr } from '../lang'
import { Container, Logo, WaButton, WhatsAppIcon, cx } from '../ui'
import { SEASON_ICON } from './SeasonIntro'

/**
 * Четыре сезона вместо меню: страница листается как год, здесь видно, где мы сейчас,
 * и можно сразу перейти к нужному сезону (тому, кто пришёл за лыжами, не надо листать лето).
 */
function SeasonNav({ active }: { active: Season | '' }) {
  const index = SEASONS.findIndex((s) => s.id === active)

  return (
    <nav
      aria-label={tr('Сезоны', 'Seasons')}
      className="relative flex h-11 shrink-0 rounded-full bg-white p-1 shadow-[inset_0_0_0_1px_var(--color-line)]"
    >
      <span
        aria-hidden="true"
        className={cx(
          'absolute inset-y-1 left-1 w-10 rounded-full transition-[transform,opacity,background-color] duration-500 ease-out sm:w-11 lg:w-[92px]',
          index < 0 && 'opacity-0',
        )}
        style={{ transform: `translateX(${Math.max(index, 0) * 100}%)`, backgroundColor: SEASON_COLOR[active || 'summer'] }}
      />
      {SEASONS.map((s) => {
        const Icon = SEASON_ICON[s.id]
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-current={active === s.id ? 'true' : undefined}
            aria-label={s.label}
            className={cx(
              'relative z-10 flex w-10 items-center justify-center gap-1.5 rounded-full text-sm font-bold transition-colors duration-300 sm:w-11 lg:w-[92px]',
              active === s.id ? 'text-white' : 'text-body hover:text-ink',
            )}
          >
            <Icon size={16} aria-hidden="true" />
            <span className="hidden lg:inline">{s.label}</span>
          </a>
        )
      })}
    </nav>
  )
}

/** RU / EN. На телефоне видна только кнопка другого языка */
function LangSwitch() {
  return (
    <div
      role="group"
      aria-label="Язык / Language"
      className="flex h-11 shrink-0 rounded-full bg-white p-1 shadow-[inset_0_0_0_1px_var(--color-line)]"
    >
      {(['ru', 'en'] as const).map((lang) => (
        <button
          key={lang}
          type="button"
          lang={lang}
          aria-pressed={LANG === lang}
          aria-label={lang === 'ru' ? 'Русская версия' : 'English version'}
          onClick={() => switchLang(lang)}
          className={cx(
            'w-9 cursor-pointer rounded-full text-[13px] font-extrabold uppercase transition-colors',
            LANG === lang ? 'bg-ink text-white max-sm:hidden' : 'text-body hover:text-ink',
          )}
        >
          {lang}
        </button>
      ))}
    </div>
  )
}

export function Header({ active }: { active: Season | '' }) {
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-300',
        solid && 'bg-white/95 shadow-[0_1px_0_var(--color-line)]',
      )}
    >
      <Container className="flex h-[72px] items-center gap-4">
        <Logo />
        <div className="ml-auto flex items-center gap-2 sm:gap-4">
          <SeasonNav active={active} />
          <LangSwitch />
          <a href={PHONE_HREF} className="hidden text-[15px] font-bold whitespace-nowrap text-ink hover:text-link xl:block">
            {PHONE}
          </a>
          <div className="hidden md:block">
            <WaButton text={tr('Здравствуйте! Хочу подобрать тур из Алматы.', 'Hello! I would like to plan a tour from Almaty.')}>WhatsApp</WaButton>
          </div>
          <a
            href={waLink(tr('Здравствуйте! Хочу подобрать тур из Алматы.', 'Hello! I would like to plan a tour from Almaty.'))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={tr('Написать в WhatsApp', 'Message us on WhatsApp')}
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-leaf text-white shadow-[0_10px_24px_-10px_rgb(35_137_58/0.8)] md:hidden"
          >
            <WhatsAppIcon />
          </a>
        </div>
      </Container>
    </header>
  )
}
