import { asset, getLang, locale, perLang, t } from './i18n'
import priceList from '../../content/prices.json'

export type Discipline = 'ski' | 'board'
export type Format = 'group' | 'solo'
export type Who = 'adult' | 'kid' | 'crew'
export type Level = 'zero' | 'mid' | 'pro'
export type Goal = 'budget' | 'fast'

/** Фото школы: инструкторы и ученики Almaty Snowboard School. Файлы в public/photos: <key>-<w>.webp */
export interface Photo {
  id: string
  alt: string
  pos?: string
}

/** Ширины, в которых лежат файлы. */
export const SIZE = { hero: 1400, card: 800, coach: 800, place: 1400, texture: 800 } as const

/** Цена в валюте языка: тенге на русской версии, доллары на английской (прайс школы, content/prices.json). */
export const money = (n: number) => (getLang() === 'en' ? `${n.toLocaleString(locale())} USD` : `${n.toLocaleString(locale())} ₸`)

type PriceKey = 'group-2h' | 'private-1-5h' | 'private-2h' | 'half-day' | 'full-day' | 'night-2h'
/** Цена урока из content/prices.json: price (тенге) для русской версии, usd для английской. */
const priceOf = (key: PriceKey): number => {
  const it = priceList.groups.flatMap((g) => g.items).find((i) => i.key === key)
  if (!it) throw new Error(`content/prices.json: нет цены ${key}`)
  return getLang() === 'en' && it.usd != null ? it.usd : it.price
}

const p = (id: string, ru: string, en: string, pos?: string): Photo => ({ id, alt: t(ru, en), pos })

export const PHOTOS = perLang(() => ({
  portrait: p('instructor-portrait', 'Инструктор школы на склоне', 'School instructor on the slope', 'center 30%'),
  boardJump: p('snowboard-instructor-jump', 'Инструктор по сноуборду в прыжке', 'Snowboard instructor jumping'),
  skiNightFlag: p('ski-instructor-night-flag', 'Инструктор по лыжам на вечернем склоне', 'Ski instructor on an evening slope', 'center 35%'),
  kidsInstructor: p('kids-ski-lesson-instructor', 'Инструктор занимается с ребёнком на лыжах', 'Instructor teaching a child to ski'),
  boardBacklit: p('snowboard-instructor-backlit-turn', 'Инструктор по сноуборду в повороте против солнца', 'Snowboard instructor turning against the sun', 'center 40%'),
  boardCarve: p('snowboard-instructor-carving', 'Инструктор по сноуборду ведёт дугу', 'Snowboard instructor carving', 'center 40%'),
  skiCarve: p('ski-instructor-carving', 'Инструктор по лыжам в карвинговом повороте', 'Ski instructor in a carving turn'),
  skiNight: p('ski-instructor-night-carving', 'Инструктор по лыжам на ночном склоне', 'Ski instructor on a night slope'),
  skiSlope: p('ski-instructor-on-slope', 'Инструктор по лыжам на склоне', 'Ski instructor on the slope', 'center 35%'),
  kidsFirst: p('kids-ski-lesson-first-turns', 'Ребёнок делает первые повороты на лыжах', "A child's first turns on skis"),
  family: p('family-snowboard-day', 'Семья со сноубордами на склоне', 'Family snowboard day on the slope', 'center 35%'),
  boardSlope: p('snowboarder-shymbulak-slope', 'Сноубордист на склоне под Алматы', 'Snowboarder on a slope near Almaty', 'center 40%'),
  boardPoster: p('hero-snowboard-poster', 'Сноубордист на склоне', 'Snowboarder on the slope', 'center 40%'),
}) satisfies Record<string, Photo>)

/** Путь к файлу фото нужной ширины (см. SIZE). */
export function img(id: string, w: number) {
  return `${asset('photos/')}${id}-${w >= 1000 ? 1400 : 800}.webp`
}

export const DISCIPLINE: Record<Discipline, { label: string; word: string; lesson: string }> = perLang(() => ({
  ski: { label: t('Лыжи', 'Ski'), word: t('горных лыж', 'to ski'), lesson: t('урок по лыжам', 'ski lesson') },
  board: {
    label: t('Сноуборд', 'Snowboard'),
    word: t('сноуборда', 'to snowboard'),
    lesson: t('урок по сноуборду', 'snowboard lesson'),
  },
}))

/** Курорты, где проходят уроки (выбор в форме записи). */
export const RESORTS = perLang(() => [
  { id: 'shymbulak', name: t('Шымбулак', 'Shymbulak') },
  { id: 'ak-bulak', name: t('Ак-Булак', 'Ak-Bulak') },
  { id: 'oi-karagai', name: t('Ой-Карагай', 'Oi-Karagai') },
  { id: 'lesnaya-skazka', name: t('Лесная Сказка', 'Lesnaya Skazka') },
] as const)
export type ResortId = (typeof RESORTS)[number]['id']

/** Цвет = формат. Жёлтый — группа, голубой — индивидуально. Классы литералами, чтобы Tailwind их видел. */
export const FORMAT: Record<
  Format,
  {
    label: string
    one: string
    tag: string
    lead: string
    facts: string[]
    text: string
    bg: string
    border: string
    ring: string
    hoverText: string
    activeText: string
    mobileText: string
    hex: string
  }
> = perLang(() => ({
  group: {
    label: t('Групповые уроки', 'Group lessons'),
    one: t('Групповой', 'Group'),
    tag: t('Группа', 'Group'),
    lead: t(
      'Учитесь вместе с друзьями или семьёй: группа от 2 до 5 человек, цена с человека.',
      'Learn together with friends or family: groups of 2 to 5, priced per person.',
    ),
    facts: [t('2–5 человек', '2–5 people'), t('2 часа', '2 hours'), t('цена с человека', 'per person')],
    text: 'text-sun',
    bg: 'bg-sun',
    border: 'border-sun',
    ring: 'ring-sun',
    hoverText: 'group-hover:text-sun',
    activeText: 'group-data-[active]:text-sun',
    mobileText: 'max-md:text-sun',
    hex: '#f1ed0e',
  },
  solo: {
    label: t('Индивидуальные уроки', 'Private lessons'),
    one: t('Индивидуальный', 'Private'),
    tag: t('Индивидуально', 'Private'),
    lead: t(
      'Инструктор занимается только с вами: свой темп и быстрый прогресс.',
      'The instructor works with you alone: your own pace and faster progress.',
    ),
    facts: [t('один на один', 'one to one'), t('от 1,5 часа', 'from 1.5 hours'), t('цена за занятие', 'per lesson')],
    text: 'text-ice',
    bg: 'bg-ice',
    border: 'border-ice',
    ring: 'ring-ice',
    hoverText: 'group-hover:text-ice',
    activeText: 'group-data-[active]:text-ice',
    mobileText: 'max-md:text-ice',
    hex: '#2fb4ff',
  },
}))

export const FORMATS: Format[] = ['group', 'solo']

export interface Program {
  id: string
  discipline: Discipline
  format: Format
  name: string
  blurb: string
  level: string
  hours: string
  size: string
  /** Минимум и максимум людей (для групповых — цена с человека). */
  min: number
  max: number
  /** null — цена по запросу. */
  price: number | null
  /** person — цена с человека, lesson — за занятие целиком. */
  unit: 'person' | 'lesson'
  photo: Photo
  /** Двухчасовые дневные уроки идут по фиксированным окнам (TIME_SLOTS). */
  slots?: boolean
}

/** Время двухчасовых уроков (от школы, 05.12.2026). */
export const TIME_SLOTS = ['9:00–11:00', '11:00–13:00', '13:00–15:00', '15:00–17:00'] as const

const anyLevel = () => t('любой уровень', 'any level')
const H = (ru: string, en: string) => t(ru, en)

/** Реальный прайс школы (content/prices.json). Цены одинаковые для лыж и сноуборда. */
function programs(d: Discipline): Program[] {
  const ski = d === 'ski'
  const solo = { format: 'solo' as const, size: t('индивидуально', 'private'), min: 1, max: 1, unit: 'lesson' as const }
  return [
    {
      id: `${d}-group`,
      discipline: d,
      format: 'group',
      name: t('Групповой урок', 'Group lesson'),
      blurb: t(
        'Занятие в небольшой группе своих: друзья, семья, коллеги. Учиться вместе веселее и дешевле.',
        'A lesson in a small group of your own: friends, family or colleagues. More fun and cheaper together.',
      ),
      level: anyLevel(),
      hours: H('2 часа', '2 hours'),
      size: t('2–5 человек', '2–5 people'),
      min: 2,
      max: 5,
      price: priceOf('group-2h'),
      unit: 'person',
      slots: true,
      photo: ski ? PHOTOS.skiSlope : PHOTOS.family,
    },
    {
      ...solo,
      id: `${d}-private-90`,
      discipline: d,
      name: t('Индивидуальный урок', 'Private lesson'),
      blurb: t(
        'Инструктор только с вами: для новичков и тех, кто уже катается.',
        'The instructor works only with you: for beginners and those who already ride.',
      ),
      level: anyLevel(),
      hours: H('1,5 часа', '1.5 hours'),
      price: priceOf('private-1-5h'),
      photo: ski ? PHOTOS.skiCarve : PHOTOS.boardCarve,
    },
    {
      ...solo,
      id: `${d}-private-120`,
      discipline: d,
      name: t('Индивидуальный урок', 'Private lesson'),
      blurb: t(
        'Два часа один на один: хороший формат для первого раза и для работы над техникой.',
        'Two hours one to one: a good choice for your first time and for working on technique.',
      ),
      level: anyLevel(),
      hours: H('2 часа', '2 hours'),
      price: priceOf('private-2h'),
      slots: true,
      photo: ski ? PHOTOS.portrait : PHOTOS.boardBacklit,
    },
    {
      ...solo,
      id: `${d}-half-day`,
      discipline: d,
      name: t('Полдня', 'Half day'),
      blurb: t(
        'Три часа с инструктором: больше спусков и времени закрепить навык.',
        'Three hours with an instructor: more runs and time to lock in the skill.',
      ),
      level: anyLevel(),
      hours: H('3 часа', '3 hours'),
      price: priceOf('half-day'),
      photo: ski ? PHOTOS.skiNightFlag : PHOTOS.boardSlope,
    },
    {
      ...solo,
      id: `${d}-full-day`,
      discipline: d,
      name: t('Полный день', 'Full day'),
      blurb: t(
        'Шесть часов на склоне с инструктором: максимум прогресса за один день.',
        'Six hours on the slope with an instructor: the most progress in a single day.',
      ),
      level: anyLevel(),
      hours: H('6 часов', '6 hours'),
      price: priceOf('full-day'),
      photo: ski ? PHOTOS.skiCarve : PHOTOS.boardJump,
    },
    {
      ...solo,
      id: `${d}-night`,
      discipline: d,
      name: t('Ночное катание', 'Night lesson'),
      blurb: t(
        'Индивидуальный урок вечером на освещённых трассах.',
        'A private lesson in the evening on floodlit runs.',
      ),
      level: anyLevel(),
      hours: H('2 часа', '2 hours'),
      price: priceOf('night-2h'),
      photo: ski ? PHOTOS.skiNight : PHOTOS.boardPoster,
    },
    {
      ...solo,
      id: `${d}-kids`,
      discipline: d,
      name: t('Детские тренировки', 'Kids training'),
      blurb: t(
        'Занятие для детей от 5 лет. Формат, индивидуально или в детской группе, согласуем с родителями.',
        'Lessons for children from age 5. We agree the format, private or in a kids group, with the parents.',
      ),
      level: t('дети', 'kids'),
      hours: H('1,5 часа', '1.5 hours'),
      size: t('по договорённости', 'by arrangement'),
      price: null,
      photo: ski ? PHOTOS.kidsInstructor : PHOTOS.kidsFirst,
    },
    {
      ...solo,
      id: `${d}-offpiste`,
      discipline: d,
      name: t('Вне трасс с гидом', 'Off-piste with a guide'),
      blurb: t(
        'Выезд на целый день для опытных: уверенно катаетесь по красным и чёрным трассам. Нужны лавинный датчик, лопата и щуп.',
        'A full-day outing for experienced riders who are confident on red and black runs. Avalanche beacon, shovel and probe required.',
      ),
      level: t('опытные', 'advanced'),
      hours: H('полный день', 'full day'),
      price: null,
      photo: ski ? PHOTOS.skiSlope : PHOTOS.boardJump,
    },
  ]
}

export const PROGRAMS: Record<Discipline, Program[]> = perLang(() => ({ ski: programs('ski'), board: programs('board') }))

export const ALL_PROGRAMS = perLang(() => [...PROGRAMS.ski, ...PROGRAMS.board])

export const findProgram = (id: string): Program =>
  ALL_PROGRAMS.find((x) => x.id === id) ?? PROGRAMS.ski[0]

export const minPrice = (discipline: Discipline, format: Format) =>
  Math.min(
    ...PROGRAMS[discipline]
      .filter((x) => x.format === format && x.price !== null)
      .map((x) => x.price as number),
  )

export const priceText = (x: Program) => (x.price === null ? t('по запросу', 'on request') : money(x.price))

/** Подбор: ребёнок — детское занятие; цена — группа; быстрый результат — индивидуально. */
export function recommend(discipline: Discipline, who: Who, level: Level, goal: Goal): Program {
  const id =
    who === 'kid'
      ? 'kids'
      : goal === 'budget'
        ? 'group'
        : level === 'pro'
          ? 'half-day'
          : 'private-120'
  return findProgram(`${discipline}-${id}`)
}

export interface Coach {
  discipline: Discipline
  role: string
  note: string
  photo: Photo
}

export const COACHES: Coach[] = perLang(() => [
  {
    discipline: 'ski',
    role: t('Горные лыжи', 'Ski lessons'),
    note: t('От первого плуга до карвинга', 'From the first snowplough to carving'),
    photo: PHOTOS.skiCarve,
  },
  {
    discipline: 'board',
    role: t('Сноуборд', 'Snowboard lessons'),
    note: t('От первой стойки до резаных дуг', 'From your first stance to carved turns'),
    photo: PHOTOS.boardCarve,
  },
  {
    discipline: 'ski',
    role: t('Детские тренировки', 'Kids training'),
    note: t('Детей учим с 5 лет', 'We teach children from age 5'),
    photo: PHOTOS.kidsInstructor,
  },
  {
    discipline: 'board',
    role: t('Вне трасс с гидом', 'Off-piste with a guide'),
    note: t('Для тех, кто уже уверенно катается', 'For confident riders'),
    photo: PHOTOS.boardBacklit,
  },
])

export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/** Страница услуги на сайте для карточки программы. */
export function serviceSlug(x: Program): string {
  const kind = x.id.slice(x.discipline.length + 1)
  if (kind === 'kids') return 'kids-training'
  if (kind === 'offpiste') return 'off-piste-guiding'
  if (kind === 'group') return 'group-courses'
  return x.discipline === 'ski' ? 'ski-lessons' : 'private-lessons'
}
