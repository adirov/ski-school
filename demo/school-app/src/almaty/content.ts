// Тексты на выбранном языке. Компоненты берут данные отсюда, а не из data.ts напрямую:
// русские — из data.ts, routes.ts, programs.ts, pages.ts; английские — из файлов *.en.ts той же формы.
import * as ruData from './data'
import * as enData from './data.en'
import { EN } from './lang'
import { INFO as INFO_RU, INFO_META as INFO_META_RU } from './pages'
import { INFO as INFO_EN, INFO_META as INFO_META_EN } from './pages.en'
import { PROGRAMS as PROGRAMS_RU } from './programs'
import { PROGRAMS as PROGRAMS_EN } from './programs.en'
import * as ruRoutes from './routes'
import * as enRoutes from './routes.en'

// Всё без текста (телефон, ссылки, цвета, дороги на схеме, типы) — общее для обоих языков
export * from './data'
export * from './routes'
export type { TourProgram } from './programs'

const pick = <T>(ru: T, en: T): T => (EN ? en : ru)

export const OFFERS = pick(ruData.OFFERS, enData.OFFERS)
export const DAY_TABS = pick(ruData.DAY_TABS, enData.DAY_TABS)
export const HERO = pick(ruData.HERO, enData.HERO)
export const SEASONS = pick(ruData.SEASONS, enData.SEASONS)
export const SEASON_ASIDE = pick(ruData.SEASON_ASIDE, enData.SEASON_ASIDE)
export const SEASON_PLACE = pick(ruData.SEASON_PLACE, enData.SEASON_PLACE)
export const FACTS = pick(ruData.FACTS, enData.FACTS)
export const INCLUDED = pick(ruData.INCLUDED, enData.INCLUDED)
export const ABOUT = pick(ruData.ABOUT, enData.ABOUT)
export const STAYS = pick(ruData.STAYS, enData.STAYS)
export const GALLERY = pick(ruData.GALLERY, enData.GALLERY)
export const GUIDE = pick(ruData.GUIDE, enData.GUIDE)
export const STEPS = pick(ruData.STEPS, enData.STEPS)
export const REVIEWS = pick(ruData.REVIEWS, enData.REVIEWS)
export const FAQ = pick(ruData.FAQ, enData.FAQ)
export const SERVICES = pick(ruData.SERVICES, enData.SERVICES)
export const FOOTER_LINKS = pick(ruData.FOOTER_LINKS, enData.FOOTER_LINKS)
export const people = pick(ruData.people, enData.people)

export const NODES = pick(ruRoutes.NODES, enRoutes.NODES)
export const PLANS = pick(ruRoutes.PLANS, enRoutes.PLANS)
export const PICK_PLACES = pick(ruRoutes.PICK_PLACES, enRoutes.PICK_PLACES)

export const PROGRAMS = pick(PROGRAMS_RU, PROGRAMS_EN)
export const INFO = pick(INFO_RU, INFO_EN)
export const INFO_META = pick(INFO_META_RU, INFO_META_EN)
