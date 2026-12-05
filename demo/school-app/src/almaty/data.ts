// Тексты и факты взяты с almaty-travel.kz (ноябрь 2026), фото — оттуда же, сжаты в public/almaty

export type Season = 'summer' | 'autumn' | 'winter' | 'spring'
export type DayGroup = '1' | '2' | '3-4'

export const PHONE = '+7 777 525 98 85'
export const PHONE_HREF = 'tel:+77775259885'
export const EMAIL = 'kztravel@mail.ru'
export const SITE = 'https://www.almaty-travel.kz'
export const GOOGLE_REVIEWS = 'https://maps.app.goo.gl/5MTxgYuDsBBvLiHL9'
export const INSTAGRAM = 'https://www.instagram.com/kazakhstan_travel/'
export const VIDEO = 'https://www.youtube.com/watch?v=sRgOxH9iPXY'

const WA_NUMBER = '77775259885'
export const waLink = (text: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`

export interface Photo {
  src: string
  alt: string
  w: number
  h: number
  /** Точка кадрирования для object-position */
  pos?: string
  label?: string
}

const p = (name: string, w: number, h: number, alt: string, pos?: string, label?: string): Photo => ({
  src: `/almaty/${name}.webp`,
  alt,
  w,
  h,
  pos,
  label,
})

export interface Offer {
  id: string
  season: 'summer' | 'winter'
  /** Летом — по числу дней, зимой — вид отдыха */
  badge: string
  group?: DayGroup
  title: string
  text: string
  href: string
  photo: Photo
}

export const OFFERS: Offer[] = [
  {
    id: 'charyn',
    season: 'summer',
    badge: '1 день',
    group: '1',
    title: 'Чарынский каньон',
    text: 'Долина замков и смотровые площадки. Билеты в парк и вода включены.',
    href: '/ru/private-tours/1-day-charyn/',
    photo: p('charyn-sunlight', 720, 481, 'Чарынский каньон в вечернем свете'),
  },
  {
    id: 'bao',
    season: 'summer',
    badge: '1 день',
    group: '1',
    title: 'Большое Алматинское озеро',
    text: 'Большое Алматинское ущелье, смотровые площадки озера и остановка на обед.',
    href: '/ru/tours/51/',
    photo: p('bao-turquoise', 640, 854, 'Бирюзовое Большое Алматинское озеро', '50% 42%'),
  },
  {
    id: 'dune',
    season: 'summer',
    badge: '1 день',
    group: '1',
    title: 'Поющий бархан',
    text: 'По бездорожью вглубь национального парка Алтын-Эмель, к Поющему бархану.',
    href: '/ru/private-tours/1-day-altyn-emel-singing-dune/',
    photo: p('dune-ridge', 640, 706, 'Гости идут по гребню Поющего бархана', '50% 45%'),
  },
  {
    id: 'express',
    season: 'summer',
    badge: '1 день',
    group: '1',
    title: 'Экспресс: Кольсай, Каинды и Чарын',
    text: 'Два озера и каньон за один длинный день: с 06:00 до 23:00.',
    href: '/ru/private-tours/1-day-kolsai-kaindy-charyn/',
    photo: p('kolsay-boat', 640, 854, 'Лодка на озере Кольсай', '50% 68%'),
  },
  {
    id: 'lakes-2',
    season: 'summer',
    badge: '2 дня',
    group: '2',
    title: 'Кольсай, Каинды и Чарын',
    text: 'Чарынский каньон, озёра Кольсай и Каинды, Чёрный каньон. Ночёвка в Саты.',
    href: '/ru/tours/817/',
    photo: p('kaindy-autumn', 720, 480, 'Озеро Каинды осенью'),
  },
  {
    id: 'altyn-2',
    season: 'summer',
    badge: '2 дня',
    group: '2',
    title: 'Алтын-Эмель',
    text: 'Закат на Поющем бархане, горы Актау, 700-летняя ива. Ночёвка в Басши.',
    href: '/ru/private-tours/2-day-altyn-emel/',
    photo: p('aktau-hills', 720, 481, 'Красные горы Актау в Алтын-Эмеле'),
  },
  {
    id: 'ring-3',
    season: 'summer',
    badge: '3 дня',
    group: '3-4',
    title: 'Экспресс «Золотое кольцо»',
    text: 'Круговой тур по национальным паркам: Кольсай, Каинды, Чарын и Алтын-Эмель.',
    href: '/ru/private-tours/3-day-altyn-emel-charyn-kolsai-kaindy/',
    photo: p('charyn-group', 720, 540, 'Группа гостей на смотровой площадке Чарына'),
  },
  {
    id: 'ring-4',
    season: 'summer',
    badge: '4 дня',
    group: '3-4',
    title: '«Золотое кольцо»',
    text: 'Алтын-Эмель, Чарын, Кольсай и Каинды. Первые два дня отведены Алтын-Эмелю.',
    href: '/ru/private-tours/4-day-golden-ring-almaty/',
    photo: p('kolsay-summer', 640, 854, 'Озеро Кольсай летом', '50% 60%'),
  },
  {
    id: 'ski',
    season: 'winter',
    badge: 'Обучение',
    title: 'Уроки лыж',
    text: 'Для новичков и тех, кто уже катается. Место, снаряжение и подъёмники согласуем заранее.',
    href: '/ru/winter/ski-lessons/',
    photo: p('shymbulak-skiers', 1200, 797, 'Лыжники в жёлтых куртках спускаются по склону Шымбулака', '50% 85%'),
  },
  {
    id: 'snowboard',
    season: 'winter',
    badge: 'Обучение',
    title: 'Almaty Snowboard School',
    text: 'Партнёрская школа: один на один — 50 000 ₸ за 2 часа, в группе 2–5 человек — 25 000 ₸ с человека. Дети от 5 лет.',
    href: '/ru/winter/almaty-snow-school/',
    photo: p('freeride-snowboarder', 640, 1131, 'Сноубордист в глубоком снегу', '50% 22%'),
  },
  {
    id: 'freeride',
    season: 'winter',
    badge: 'Вне трасс',
    title: 'Фрирайд',
    text: 'Для опытных райдеров. Маршрут зависит от снега, погоды и подготовки группы.',
    href: '/ru/winter/freeride/',
    photo: p('freeride-turn', 640, 1128, 'Райдер поворачивает в свежем снегу', '50% 70%'),
  },
  {
    id: 'heli',
    season: 'winter',
    badge: 'Вертолёт',
    title: 'Heli-ski',
    text: 'Вертолёт доставляет к внетрассовым спускам. Программу подбираем по опыту группы.',
    href: '/ru/winter/heli-ski/',
    photo: p('heli-landing', 720, 631, 'Вертолёт на снежном плато в горах', '50% 60%'),
  },
  {
    id: 'winter-tour',
    season: 'winter',
    badge: 'Экскурсия',
    title: 'Зимний тур на Кольсай и в Чарын',
    text: 'Зимние маршруты зависят от погоды, но каньон и озёра открыты всегда.',
    href: '/ru/winter/tours/',
    photo: p('issyk-winter', 640, 1138, 'Горное озеро среди заснеженных склонов', '50% 45%'),
  },
  {
    id: 'resorts',
    season: 'winter',
    badge: 'Курорты',
    title: 'Шымбулак и Ак Булак',
    text: 'Туры на курорты Алматы: аренда снаряжения, ски-пассы и проживание.',
    href: '/ru/mountainstours/',
    photo: p('ski-lift', 640, 1135, 'Подъёмник над склоном', '50% 42%'),
  },
]

export const DAY_TABS: { id: 'all' | DayGroup; label: string }[] = [
  { id: 'all', label: 'Все маршруты' },
  { id: '1', label: '1 день' },
  { id: '2', label: '2 дня' },
  { id: '3-4', label: '3–4 дня' },
]

export const HERO = {
  title: ['Кольсай, Каинды и Чарын —', 'только вашей компанией'],
  text: 'Частные туры из Алматы на внедорожнике 4x4. Гид-водитель встречает вас у отеля — без сборных автобусов и чужих людей в машине.',
  wa: 'Здравствуйте! Хочу подобрать частный тур из Алматы.',
  /** Широкое фото сверху и два квадратных под ним */
  photos: [
    p('kaindy-forest', 1200, 800, 'Затонувший лес в озере Каинды', '50% 55%', 'Озеро Каинды'),
    p('guest-charyn', 640, 854, 'Гость улыбается и снимает скалы Чарына из кузова машины', '50% 20%', 'Чарынский каньон'),
    p('kolsay-reflection', 640, 854, 'Горы отражаются в озере Кольсай', '50% 50%', 'Озеро Кольсай'),
  ],
  quote: {
    text: '“Highly recommend if you want a fun, flexible, and photo-filled adventure!”',
    author: 'Peakle R · Google · 28.10.2025',
  },
}

/** Страница — это год: листаем вниз, и сезон сменяется. Порядок здесь = порядок на странице */
export const SEASONS: { id: Season; label: string }[] = [
  { id: 'summer', label: 'Лето' },
  { id: 'autumn', label: 'Осень' },
  { id: 'winter', label: 'Зима' },
  { id: 'spring', label: 'Весна' },
]

/** Акцент сезона (те же значения, что в almaty.css): по нему красится название сезона в «окне» */
export const SEASON_COLOR: Record<Season, string> = {
  summer: '#23893a',
  autumn: '#b95d08',
  winter: '#0a6fc2',
  spring: '#4d8711',
}

/** Колонка сезона рядом с контентом: пара слов и настоящее фото того места, что нарисовано в декорации */
export const SEASON_ASIDE: Record<Season, { text: string; photo: Photo }> = {
  summer: {
    text: 'Озёра и каньоны: от одного дня до «Золотого кольца» на четыре.',
    photo: p('kolsay-reflection', 640, 854, 'Горы отражаются в озере Кольсай', '50% 50%', 'Озеро Кольсай'),
  },
  autumn: {
    text: 'Сезон меняется, а правила прежние: рассказываем, кто мы и как устроены поездки.',
    photo: p('charyn-sunlight', 720, 481, 'Чарынский каньон в вечернем свете', '50% 50%', 'Чарынский каньон'),
  },
  winter: {
    text: 'Склоны, фрирайд и заброска на вертолёте. Каньон и озёра открыты и зимой.',
    photo: p('shymbulak-skiers', 1200, 797, 'Лыжники спускаются по склону Шымбулака', '50% 85%', 'Шымбулак'),
  },
  spring: {
    text: 'Зацветают маки по дороге на Кольсай. Пока выбираете даты — послушайте тех, кто уже съездил.',
    photo: p('dune-walk', 1000, 607, 'Двое гостей идут к Поющему бархану', '50% 60%', 'Поющий бархан'),
  },
}

/** Место, которое нарисовано в декорации каждого сезона */
export const SEASON_PLACE: Record<Season, string> = {
  summer: 'Озёра Кольсай и Каинды',
  autumn: 'Чарынский каньон',
  winter: 'Шымбулак',
  spring: 'Алтын-Эмель: маки и Поющий бархан',
}

export const FACTS = [
  { value: 'с 2011', label: 'года работаем' },
  { value: '700–1000', label: 'гостей в год' },
  { value: 'до 50', label: 'человек в группе' },
  { value: 'любой', label: 'возраст' },
]

export const INCLUDED = [
  'Частный внедорожник 4x4 и все расходы на дорогу',
  'Гид-водитель',
  'Встреча и доставка до отеля в Алматы',
  'Входные билеты в нацпарки и экосборы',
  'Питьевая вода',
]

/** Осень: кто мы и как возим (тексты со страниц «О компании» и «Частный водитель-гид») */
export const ABOUT = {
  title: 'Лицензированный туроператор из Алматы',
  text: 'С 2011 года организуем индивидуальные джип-туры по Казахстану. Мы не работаем на поток: каждый маршрут собираем под гостя, поэтому за год принимаем около 700–1000 туристов.',
  points: [
    { title: 'Свои внедорожники 4x4', text: 'Подходят для горных и грунтовых дорог к озёрам и нацпаркам.' },
    { title: 'Гид-водитель', text: 'Знает дороги, тропы и лучшие точки, рассказывает о местах по дороге.' },
    { title: 'Проверенные партнёры', text: 'Много лет работаем с одними и теми же отелями, гостевыми домами и ресторанами.' },
    { title: 'Разрешения и билеты', text: 'В национальные парки — берём на себя.' },
  ],
}

/** Осень: где ночуем и что едим в многодневных турах */
export const STAYS = [
  {
    title: 'Юрты у озёр Кольсай',
    text: 'Юрточный лагерь: юрты с удобствами внутри.',
    id: 'yurts',
    photo: p('yurt-camp', 640, 854, 'Юрта на деревянном настиле в горах', '50% 62%'),
  },
  {
    title: 'Гостевой дом в Саты',
    text: 'Ночёвка в двухдневном туре на Кольсай, Каинды и Чарын.',
    id: 'stay-saty',
    photo: p('saty-dinner', 640, 854, 'Накрытый стол в гостевом доме в Саты', '50% 45%'),
  },
  {
    title: 'Гостевой дом в Басши',
    text: 'Ночёвка в туре по Алтын-Эмелю. Удобства в номере.',
    id: 'stay-basshi',
    photo: p('basshi-room', 640, 1138, 'Номер в гостевом доме в Басши', '50% 62%'),
  },
  {
    title: 'Питание в туре',
    text: 'Оплачивается отдельно или пакетом All inclusive.',
    id: 'meals',
    photo: p('meal-manti', 640, 854, 'Манты на обед в туре', '50% 45%'),
  },
]

/** Весна: кадры из поездок — настоящие гости агентства */
export const GALLERY: Photo[] = [
  p('dune-walk', 1000, 607, 'Двое гостей идут к Поющему бархану', '50% 60%', 'Поющий бархан, Алтын-Эмель'),
  p('charyn-eagle', 800, 800, 'Беркут расправил крылья на руке у беркутчи', '50% 35%', 'Беркут в Чарынском каньоне'),
  p('charyn-travellers', 720, 960, 'Гости фотографируют скалы каньона', '50% 75%', 'Гости в Чарынском каньоне'),
  p('charyn-hiker', 640, 854, 'Гостья смотрит на каньон со смотровой площадки', '50% 60%', 'Смотровая площадка Чарына'),
  p('charyn-evening', 1000, 591, 'Силуэты гостей и внедорожников на закате', '50% 70%', 'Вечер у каньона'),
]

/** Весна: практические статьи агентства — открываются в окне */
export const GUIDE = [
  {
    title: 'Кольсай и Каинды: один день или два?',
    text: 'Однодневный экспресс объединяет Каинды, Кольсай и Чарын с ранним выездом и поздним возвращением. Два дня — с ночёвкой в Саты.',
    id: 'g-lakes',
  },
  {
    title: 'Чарынский каньон: программа и пешая нагрузка',
    text: 'Чарын можно увидеть за один день из Алматы или вместе с озёрами Кольсай и Каинды. Сколько идти пешком, зависит от выбранного тура.',
    id: 'g-charyn',
  },
  {
    title: 'Как согласовать частный тур через WhatsApp',
    text: 'Напишите даты, сколько вас, какие места хотите увидеть и сколько у вас времени — пришлём стоимость для вашей группы.',
    id: 'g-booking',
  },
  {
    title: 'Юрты на Кольсае: что уточнить до поездки',
    text: 'Организуем проживание в юртах у озёр Кольсай в частных турах из Алматы. Напишите даты — подтвердим место и удобства вашей юрты.',
    id: 'g-yurts',
  },
]

export const STEPS = [
  { title: 'Пишете в WhatsApp', text: 'Даты, сколько вас и куда хотите поехать.' },
  { title: 'Получаете стоимость', text: 'Считаем под вашу группу, маршрут можно менять.' },
  { title: 'Едете своей компанией', text: 'Встречаем в отеле или квартире и туда же привозим.' },
]

export const REVIEWS = [
  { text: '“Highly recommend if you want a fun, flexible, and photo-filled adventure!”', author: 'Peakle R', date: '28.10.2025' },
  { text: '“We went horse riding near Shymbulak, and it was great!”', author: 'Kelly L', date: '07.05.2025' },
]

export const FAQ = [
  { q: 'Тур правда частный?', a: 'Да, в машине только ваша группа и ваш гид-водитель.' },
  { q: 'Где вы встречаете?', a: 'В вашем отеле или квартире в Алматы, туда же привозим в конце тура.' },
  {
    q: 'Питание входит в стоимость?',
    a: 'Нет, питание и проживание оплачиваются отдельно или пакетом All inclusive.',
  },
  {
    q: 'Как узнать цену?',
    a: `Напишите в WhatsApp ${PHONE} даты, сколько вас и куда хотите поехать — пришлём стоимость для вашей группы.`,
  },
]

export const SERVICES = [
  { label: 'Вертолёты и самолёты', id: 'air' },
  { label: 'Багги и квадроциклы', id: 'buggy' },
  { label: 'Верховая езда', id: 'horses' },
  { label: 'Юрты и проживание', id: 'yurts' },
  { label: 'Услуги переводчика', id: 'translator' },
  { label: 'Частный водитель-гид', id: 'driver' },
]

export const FOOTER_LINKS = [
  { label: 'О компании', href: '/ru/pages/13.html' },
  { label: 'Фотогалерея', href: '/ru/photo/' },
  { label: 'Гид по Казахстану', href: '/ru/guide/' },
  { label: 'Контакты', href: '/ru/pages/15.html' },
  { label: 'Публичная оферта', href: '/ru/offer/' },
]

/** 1 человек, 2 человека, 5 человек */
export function people(n: number) {
  const d = n % 10
  const dd = n % 100
  return `${n} ${d >= 2 && d <= 4 && (dd < 12 || dd > 14) ? 'человека' : 'человек'}`
}
