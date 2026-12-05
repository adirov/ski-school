// English labels for the route map and the hour-by-hour plans. Same shapes as routes.ts.
// Place names and program steps follow the agency's English tour pages (almaty-travel.kz/en, November 2026).
import * as RU from './routes'

const NODE_LABEL: Record<string, string> = {
  almaty: 'Almaty',
  bao: 'Big Almaty Lake',
  fork: '',
  charyn: 'Charyn Canyon',
  saty: 'Saty',
  kolsai: 'Kolsai',
  kaindy: 'Kaindy',
  basshi: 'Basshi',
  dune: 'Singing Dune',
  aktau: 'Aktau Mountains',
  chundzha: 'Chundzha',
}

export const NODES: typeof RU.NODES = RU.NODES.map((node) => ({ ...node, label: NODE_LABEL[node.id] }))

/** Plan steps in the same order as in routes.ts; times are taken from there */
const PLAN_TEXT: Record<string, string[][]> = {
  charyn: [
    [
      'Hotel pickup, departure',
      'Uyghur market on the way',
      'Charyn Canyon: walks and free time',
      'Back in Almaty',
    ],
  ],
  bao: [
    [
      'Hotel pickup; departure time confirmed for your date',
      'Big Almaty Gorge',
      'Lake viewpoints',
      'Meal stop; optional Sunkar falconry visit',
    ],
  ],
  dune: [
    [
      'Departure from Almaty',
      'Basshi village',
      'Singing Dune: climb and free time',
      'Lunch or picnic',
      'Back in Almaty',
    ],
  ],
  express: [
    [
      'Hotel check-out',
      'Kaindy Lake: 2 km on foot or on horseback',
      'Kolsai Lake: walk and lunch',
      'Charyn Canyon',
      'Back in Almaty',
    ],
  ],
  'lakes-2': [
    [
      'Hotel pickup, departure',
      'Charyn Canyon: 2.5 km hike down, lunch by the river',
      'Kolsai Lake 1: hiking, boats, horses',
      'Saty: check-in and dinner',
    ],
    [
      'Departure to Kaindy Lake',
      '3 km on foot or on horseback to the lake',
      'Lunch in Saty',
      'Black Canyon viewpoints on the way',
      'Almaty',
    ],
  ],
  'altyn-2': [
    [
      'Departure from the hotel',
      'Basshi village: lunch, check-in',
      'Singing Dune at sunset',
      'Dinner at the hotel',
    ],
    [
      'Departure to the Aktau Mountains',
      'Aktau: optional hike up to 2 hours',
      '700-year-old willow',
      'Departure to Almaty',
      'Almaty',
    ],
  ],
  'ring-3': [
    ['Meeting the guide, departure', 'Kolsai Lake, lunch in Saty', 'Kaindy Lake', 'Yurts in Saty, dinner'],
    [
      'Departure to Charyn Canyon',
      'Lunch in Chundzha village',
      'Singing Dune at sunset',
      'Dinner and night at Aigai Kum hotel',
    ],
    ['Aktau Mountains', '700-year-old willow', 'Lunch in Basshi', 'Almaty'],
  ],
  'ring-4': [
    ['Meeting the guide', 'Basshi, lunch', 'Singing Dune: climb', 'Dinner'],
    ['Aktau Mountains', '700-year-old willow', 'Dinner'],
    ['Charyn Canyon', 'Kolsai Lake', 'Saty: yurt or double room'],
    ['Kaindy Lake', 'Lunch in Saty', 'Almaty'],
  ],
}

export const PLANS: typeof RU.PLANS = RU.PLANS.map((plan) => ({
  ...plan,
  days: plan.days.map((day, d) => ({
    items: day.items.map(([time], i): [string, string] => [time, PLAN_TEXT[plan.id][d][i]]),
  })),
}))

const PLACE_LABEL: Record<string, string> = {
  charyn: 'Charyn Canyon',
  kolsai: 'Kolsai Lake',
  kaindy: 'Kaindy Lake',
  altyn: 'Altyn-Emel',
  bao: 'Big Almaty Lake',
}

export const PICK_PLACES: typeof RU.PICK_PLACES = RU.PICK_PLACES.map((place) => ({
  ...place,
  label: PLACE_LABEL[place.id],
}))
