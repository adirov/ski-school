// Схема маршрутов. Точки стоят примерно как на карте (север сверху), дороги условные.
// Программы по часам — со страниц туров на almaty-travel.kz (ноябрь 2026).

export interface MapNode {
  id: string
  label: string
  x: number
  y: number
  /** Куда поставить подпись относительно точки */
  side: 'top' | 'bottom' | 'left' | 'right'
  /** Развилка без подписи */
  hidden?: boolean
}

export const NODES: MapNode[] = [
  { id: 'almaty', label: 'Алматы', x: 84, y: 361, side: 'top' },
  { id: 'bao', label: 'Б. Алматинское озеро', x: 96, y: 430, side: 'right' },
  { id: 'fork', label: '', x: 470, y: 352, side: 'top', hidden: true },
  { id: 'charyn', label: 'Чарынский каньон', x: 596, y: 322, side: 'top' },
  { id: 'saty', label: 'Саты', x: 440, y: 410, side: 'left' },
  { id: 'kolsai', label: 'Кольсай', x: 388, y: 456, side: 'bottom' },
  { id: 'kaindy', label: 'Каинды', x: 496, y: 458, side: 'bottom' },
  { id: 'basshi', label: 'Басши', x: 520, y: 62, side: 'top' },
  { id: 'dune', label: 'Поющий бархан', x: 468, y: 160, side: 'left' },
  { id: 'aktau', label: 'Горы Актау', x: 640, y: 112, side: 'bottom' },
  { id: 'chundzha', label: 'Чунджа', x: 676, y: 250, side: 'left' },
]

/** Дороги между точками: ключ — пара id через дефис */
export const ROADS: Record<string, string> = {
  'almaty-fork': 'M84 361C200 372 340 330 470 352',
  'fork-charyn': 'M470 352C510 350 560 340 596 322',
  'fork-saty': 'M470 352C468 372 452 392 440 410',
  'charyn-saty': 'M596 322C590 370 520 404 440 410',
  'saty-kolsai': 'M440 410C424 426 404 444 388 456',
  'saty-kaindy': 'M440 410C458 428 478 446 496 458',
  'almaty-bao': 'M84 361C80 384 88 410 96 430',
  'almaty-basshi': 'M84 361C120 250 300 96 520 62',
  'basshi-dune': 'M520 62C500 96 482 130 468 160',
  'basshi-aktau': 'M520 62C560 70 606 92 640 112',
  'charyn-chundzha': 'M596 322C630 304 660 280 676 250',
  'chundzha-basshi': 'M676 250C690 170 610 96 520 62',
}

export interface RouteDay {
  /** [время, что происходит]; пустое время — когда на сайте его нет */
  items: Array<[string, string]>
}

export interface RoutePlan {
  /** id предложения из OFFERS */
  id: string
  /** Точки в порядке посещения — получают номера на схеме */
  stops: string[]
  roads: string[]
  days: RouteDay[]
}

export const PLANS: RoutePlan[] = [
  {
    id: 'charyn',
    stops: ['charyn'],
    roads: ['almaty-fork', 'fork-charyn'],
    days: [
      {
        items: [
          ['09:00', 'Встреча в отеле, выезд'],
          ['11:00', 'По пути — уйгурский рынок'],
          ['13:00', 'Чарынский каньон: прогулки, свободное время'],
          ['19:00', 'Возвращение в Алматы'],
        ],
      },
    ],
  },
  {
    id: 'bao',
    stops: ['bao'],
    roads: ['almaty-bao'],
    days: [
      {
        items: [
          ['', 'Встреча у отеля, время выезда согласуем под дату'],
          ['', 'Большое Алматинское ущелье'],
          ['', 'Смотровые площадки озера'],
          ['', 'Обед; по желанию — центр хищных птиц «Сункар»'],
        ],
      },
    ],
  },
  {
    id: 'dune',
    stops: ['basshi', 'dune'],
    roads: ['almaty-basshi', 'basshi-dune'],
    days: [
      {
        items: [
          ['07:00', 'Выезд из Алматы'],
          ['11:00', 'Село Басши'],
          ['11:30', 'Поющий бархан: подъём, свободное время'],
          ['14:00', 'Обед или пикник'],
          ['20:30', 'Возвращение в Алматы'],
        ],
      },
    ],
  },
  {
    id: 'express',
    stops: ['kaindy', 'kolsai', 'charyn'],
    roads: ['almaty-fork', 'fork-saty', 'saty-kaindy', 'saty-kolsai', 'charyn-saty', 'fork-charyn'],
    days: [
      {
        items: [
          ['06:00', 'Выезд из отеля'],
          ['11:00', 'Озеро Каинды: 2 км пешком или верхом'],
          ['13:30', 'Озеро Кольсай: прогулка, обед'],
          ['18:00', 'Чарынский каньон'],
          ['23:00', 'Возвращение в Алматы'],
        ],
      },
    ],
  },
  {
    id: 'lakes-2',
    stops: ['charyn', 'kolsai', 'saty', 'kaindy'],
    roads: ['almaty-fork', 'fork-charyn', 'charyn-saty', 'saty-kolsai', 'saty-kaindy', 'fork-saty'],
    days: [
      {
        items: [
          ['08:00', 'Встреча в отеле, выезд'],
          ['11:30', 'Чарынский каньон: спуск 2,5 км, обед у реки'],
          ['16:00', 'Озеро Кольсай-1: хайкинг, лодки, кони'],
          ['19:00', 'Саты: размещение и ужин'],
        ],
      },
      {
        items: [
          ['09:00', 'Выезд к озеру Каинды'],
          ['10:00', '3 км пешком или верхом к озеру'],
          ['13:00', 'Обед в Саты'],
          ['14:00', 'По пути — смотровые Чёрного каньона'],
          ['18:00', 'Алматы'],
        ],
      },
    ],
  },
  {
    id: 'altyn-2',
    stops: ['basshi', 'dune', 'aktau'],
    roads: ['almaty-basshi', 'basshi-dune', 'basshi-aktau'],
    days: [
      {
        items: [
          ['09:00', 'Выезд из отеля'],
          ['13:00', 'Село Басши: обед, размещение'],
          ['16:00', 'Поющий бархан на закате'],
          ['19:00', 'Ужин в отеле'],
        ],
      },
      {
        items: [
          ['08:30', 'Выезд к горам Актау'],
          ['09:30', 'Актау: по желанию хайкинг до 2 часов'],
          ['12:00', '700-летняя ива'],
          ['14:00', 'Выезд в Алматы'],
          ['19:00', 'Алматы'],
        ],
      },
    ],
  },
  {
    id: 'ring-3',
    stops: ['kolsai', 'kaindy', 'saty', 'charyn', 'chundzha', 'dune', 'aktau'],
    roads: [
      'almaty-fork', 'fork-saty', 'saty-kolsai', 'saty-kaindy', 'charyn-saty',
      'charyn-chundzha', 'chundzha-basshi', 'basshi-dune', 'basshi-aktau', 'almaty-basshi',
    ],
    days: [
      {
        items: [
          ['08:00', 'Встреча с гидом, выезд'],
          ['13:00', 'Озеро Кольсай, обед в Саты'],
          ['16:00', 'Озеро Каинды'],
          ['18:00', 'Юрты в Саты, ужин'],
        ],
      },
      {
        items: [
          ['08:00', 'Выезд в Чарынский каньон'],
          ['14:00', 'Обед в селе Чунджа'],
          ['17:00', 'Поющий бархан на закате'],
          ['19:00', 'Ужин и ночь в отеле Aigai Kum'],
        ],
      },
      {
        items: [
          ['10:00', 'Горы Актау'],
          ['', '700-летняя ива'],
          ['13:30', 'Обед в Басши'],
          ['18:00', 'Алматы'],
        ],
      },
    ],
  },
  {
    id: 'ring-4',
    stops: ['basshi', 'dune', 'aktau', 'charyn', 'kolsai', 'saty', 'kaindy'],
    roads: [
      'almaty-basshi', 'basshi-dune', 'basshi-aktau', 'chundzha-basshi', 'charyn-chundzha',
      'charyn-saty', 'saty-kolsai', 'saty-kaindy', 'fork-saty', 'almaty-fork',
    ],
    days: [
      {
        items: [
          ['09:00', 'Встреча с гидом'],
          ['12:00', 'Басши, обед'],
          ['15:30', 'Поющий бархан: подъём'],
          ['19:00', 'Ужин'],
        ],
      },
      {
        items: [
          ['11:00', 'Горы Актау'],
          ['16:00', '700-летняя ива'],
          ['19:00', 'Ужин'],
        ],
      },
      {
        items: [
          ['12:00', 'Чарынский каньон'],
          ['16:00', 'Озеро Кольсай'],
          ['18:00', 'Саты: юрта или номер'],
        ],
      },
      {
        items: [
          ['09:00', 'Озеро Каинды'],
          ['14:00', 'Обед в Саты'],
          ['20:00', 'Алматы'],
        ],
      },
    ],
  },
]

/** Места для конструктора: гость отмечает, что хочет увидеть */
export const PICK_PLACES = [
  { id: 'charyn', label: 'Чарынский каньон', src: '/almaty/charyn-sunlight.webp', pos: '50% 50%' },
  { id: 'kolsai', label: 'Озеро Кольсай', src: '/almaty/kolsay-summer.webp', pos: '50% 62%' },
  { id: 'kaindy', label: 'Озеро Каинды', src: '/almaty/kaindy-autumn.webp', pos: '50% 50%' },
  { id: 'altyn', label: 'Алтын-Эмель', src: '/almaty/aktau-hills.webp', pos: '50% 50%' },
  { id: 'bao', label: 'Б. Алматинское озеро', src: '/almaty/bao-turquoise.webp', pos: '50% 45%' },
]

/** Какие места и сколько дней в каждом готовом туре */
export const TOUR_META: Record<string, { places: string[]; days: number }> = {
  charyn: { places: ['charyn'], days: 1 },
  bao: { places: ['bao'], days: 1 },
  dune: { places: ['altyn'], days: 1 },
  express: { places: ['kaindy', 'kolsai', 'charyn'], days: 1 },
  'lakes-2': { places: ['charyn', 'kolsai', 'kaindy'], days: 2 },
  'altyn-2': { places: ['altyn'], days: 2 },
  'ring-3': { places: ['kolsai', 'kaindy', 'charyn', 'altyn'], days: 3 },
  'ring-4': { places: ['altyn', 'charyn', 'kolsai', 'kaindy'], days: 4 },
}
