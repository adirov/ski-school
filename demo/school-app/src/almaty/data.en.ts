// English texts for the AlmatyTravel landing. Same exports and shapes as data.ts.
// Wording follows the agency's English site (almaty-travel.kz/en, November 2026) where it exists.
// Photos keep their file, size and crop — only alt and label are translated.
import * as RU from './data'
import type { Photo, Season } from './data'

/** Copy of a Russian photo with English alt and label */
const ph = (photo: Photo, alt: string, label?: string): Photo => ({ ...photo, alt, label: label ?? photo.label })

const OFFER_TEXT: Record<string, { badge: string; title: string; text: string; alt: string }> = {
  charyn: {
    badge: '1 day',
    title: 'Charyn Canyon',
    text: 'The Valley of Castles and canyon viewpoints. Park tickets and water included.',
    alt: 'Charyn Canyon in evening light',
  },
  bao: {
    badge: '1 day',
    title: 'Big Almaty Lake',
    text: 'Big Almaty Gorge, lake viewpoints and a meal stop.',
    alt: 'Turquoise Big Almaty Lake',
  },
  dune: {
    badge: '1 day',
    title: 'Altyn-Emel Singing Dune',
    text: 'Off-road deep into Altyn-Emel National Park to climb the legendary Singing Dune.',
    alt: 'Guests walking along the ridge of the Singing Dune',
  },
  express: {
    badge: '1 day',
    title: 'Kolsai, Kaindy and Charyn express',
    text: 'Two lakes and a canyon in one long day: 06:00 to 23:00.',
    alt: 'A boat on Kolsai Lake',
  },
  'lakes-2': {
    badge: '2 days',
    title: 'Kolsai, Kaindy and Charyn',
    text: 'Charyn Canyon, Kolsai and Kaindy lakes, Black Canyon. Overnight in Saty village.',
    alt: 'Kaindy Lake in autumn',
  },
  'altyn-2': {
    badge: '2 days',
    title: 'Altyn-Emel',
    text: 'Sunset on the Singing Dune, the Aktau Mountains, the 700-year-old willow. Overnight in Basshi.',
    alt: 'Red Aktau Mountains in Altyn-Emel',
  },
  'ring-3': {
    badge: '3 days',
    title: 'Golden Ring Express',
    text: 'A loop through the national parks: Kolsai, Kaindy, Charyn and Altyn-Emel.',
    alt: 'A group of guests at a Charyn viewpoint',
  },
  'ring-4': {
    badge: '4 days',
    title: 'Golden Ring',
    text: 'Altyn-Emel, Charyn, Kolsai and Kaindy. The first two days are in Altyn-Emel.',
    alt: 'Kolsai Lake in summer',
  },
  ski: {
    badge: 'Lessons',
    title: 'Ski lessons',
    text: 'For beginners and experienced skiers. Location, equipment and lifts are agreed in advance.',
    alt: 'Skiers in yellow jackets coming down a Shymbulak slope',
  },
  snowboard: {
    badge: 'Lessons',
    title: 'Almaty Snowboard School',
    text: 'Partner school: one-to-one 50,000 KZT for 2 hours, groups of 2–5 25,000 KZT per person. Kids from age 5.',
    alt: 'Snowboarder in deep snow',
  },
  freeride: {
    badge: 'Off-piste',
    title: 'Freeride',
    text: 'For experienced riders. The route depends on snow, weather and group experience.',
    alt: 'Rider turning in fresh snow',
  },
  heli: {
    badge: 'Helicopter',
    title: 'Heli-ski',
    text: 'Helicopter access to off-piste terrain. The program is selected for the group’s experience.',
    alt: 'Helicopter on a snowy mountain plateau',
  },
  'winter-tour': {
    badge: 'Sightseeing',
    title: 'Winter Kolsai and Charyn',
    text: 'Winter routes depend on the weather; Charyn Canyon and the lakes are always open.',
    alt: 'Mountain lake among snowy slopes',
  },
  resorts: {
    badge: 'Resorts',
    title: 'Shymbulak and Ak Bulak',
    text: 'Trips to Almaty ski resorts: equipment rental, ski passes and accommodation.',
    alt: 'Chairlift above a slope',
  },
}

export const OFFERS: typeof RU.OFFERS = RU.OFFERS.map((offer) => {
  const t = OFFER_TEXT[offer.id]
  return {
    ...offer,
    badge: t.badge,
    title: t.title,
    text: t.text,
    href: offer.href.replace('/ru/', '/en/'),
    photo: ph(offer.photo, t.alt),
  }
})

export const DAY_TABS: typeof RU.DAY_TABS = [
  { id: 'all', label: 'All routes' },
  { id: '1', label: '1 day' },
  { id: '2', label: '2 days' },
  { id: '3-4', label: '3–4 days' },
]

export const HERO: typeof RU.HERO = {
  title: ['Kolsai, Kaindy and Charyn —', 'just you and your group'],
  text: 'Private tours from Almaty in a 4x4 SUV. Your English-speaking driver-guide picks you up at your hotel — no crowded buses, no strangers in the car.',
  wa: 'Hello! I would like to plan a private tour from Almaty.',
  photos: [
    ph(RU.HERO.photos[0], 'Sunken forest in Kaindy Lake', 'Kaindy Lake'),
    ph(RU.HERO.photos[1], 'A smiling guest photographing the Charyn cliffs from the back of the car', 'Charyn Canyon'),
    ph(RU.HERO.photos[2], 'Mountains reflected in Kolsai Lake', 'Kolsai Lake'),
  ],
  quote: RU.HERO.quote,
}

export const SEASONS: typeof RU.SEASONS = [
  { id: 'summer', label: 'Summer' },
  { id: 'autumn', label: 'Autumn' },
  { id: 'winter', label: 'Winter' },
  { id: 'spring', label: 'Spring' },
]

export const SEASON_ASIDE: Record<Season, { text: string; photo: Photo }> = {
  summer: {
    text: 'Lakes and canyons: from a one-day trip to the four-day Golden Ring.',
    photo: ph(RU.SEASON_ASIDE.summer.photo, 'Mountains reflected in Kolsai Lake', 'Kolsai Lake'),
  },
  autumn: {
    text: 'The season changes, the rules stay the same: here is who we are and how our trips work.',
    photo: ph(RU.SEASON_ASIDE.autumn.photo, 'Charyn Canyon in evening light', 'Charyn Canyon'),
  },
  winter: {
    text: 'Slopes, freeride and helicopter drops. Charyn Canyon and the lakes are open in winter too.',
    photo: ph(RU.SEASON_ASIDE.winter.photo, 'Skiers coming down a Shymbulak slope', 'Shymbulak'),
  },
  spring: {
    text: 'Poppies bloom on the road to Kolsai. While you choose your dates, hear from those who have been.',
    photo: ph(RU.SEASON_ASIDE.spring.photo, 'Two guests walking towards the Singing Dune', 'Singing Dune'),
  },
}

export const SEASON_PLACE: Record<Season, string> = {
  summer: 'Kolsai and Kaindy lakes',
  autumn: 'Charyn Canyon',
  winter: 'Shymbulak',
  spring: 'Altyn-Emel: poppies and the Singing Dune',
}

export const FACTS: typeof RU.FACTS = [
  { value: 'since 2011', label: 'in business' },
  { value: '700–1,000', label: 'guests a year' },
  { value: 'up to 50', label: 'people per group' },
  { value: 'any', label: 'age' },
]

export const INCLUDED: typeof RU.INCLUDED = [
  'Private 4x4 SUV and all transport costs',
  'English-speaking driver-guide',
  'Pickup and drop-off at your hotel in Almaty',
  'National park entrance tickets and eco fees',
  'Drinking water',
]

export const ABOUT: typeof RU.ABOUT = {
  title: 'A licensed tour operator based in Almaty',
  text: 'Since 2011 we have been running custom jeep tours across Kazakhstan. We do not run mass tours: every itinerary is built around the guest, so we host about 700–1,000 travellers a year.',
  points: [
    { title: 'Our own 4x4 SUVs', text: 'Suitable for mountain and gravel roads to the lakes and national parks.' },
    { title: 'Driver-guide', text: 'Knows the roads, the trails and the best viewpoints, and tells you about the places on the way.' },
    {
      title: 'Trusted partners',
      text: 'We have worked with the same hotels, guesthouses and restaurants for many years.',
    },
    { title: 'Permits and tickets', text: 'We take care of national park permits and tickets.' },
  ],
}

const STAY_TEXT: Record<string, { title: string; text: string; alt: string }> = {
  yurts: {
    title: 'Yurts near Kolsai Lakes',
    text: 'A yurt camp with private facilities inside.',
    alt: 'A yurt on a wooden deck in the mountains',
  },
  'stay-saty': {
    title: 'Guesthouse in Saty',
    text: 'The overnight stop on the two-day Kolsai, Kaindy and Charyn tour.',
    alt: 'A set table at the guesthouse in Saty',
  },
  'stay-basshi': {
    title: 'Guesthouse in Basshi',
    text: 'The overnight stop on the Altyn-Emel tour. Private facilities in the room.',
    alt: 'A room at the guesthouse in Basshi',
  },
  meals: {
    title: 'Meals on tour',
    text: 'Paid separately or with the All inclusive package.',
    alt: 'Manti for lunch on tour',
  },
}

export const STAYS: typeof RU.STAYS = RU.STAYS.map((stay) => {
  const t = STAY_TEXT[stay.id]
  return { ...stay, title: t.title, text: t.text, photo: ph(stay.photo, t.alt) }
})

const GALLERY_TEXT: Array<[string, string]> = [
  ['Two guests walking towards the Singing Dune', 'Singing Dune, Altyn-Emel'],
  ['A golden eagle spreading its wings on the falconer’s arm', 'Golden eagle at Charyn Canyon'],
  ['Guests photographing the canyon cliffs', 'Guests at Charyn Canyon'],
  ['A guest looking at the canyon from a viewpoint', 'Charyn viewpoint'],
  ['Silhouettes of guests and SUVs at sunset', 'Evening at the canyon'],
]

export const GALLERY: Photo[] = RU.GALLERY.map((photo, i) => ph(photo, GALLERY_TEXT[i][0], GALLERY_TEXT[i][1]))

const GUIDE_TEXT: Record<string, { title: string; text: string }> = {
  'g-lakes': {
    title: 'Kolsai and Kaindy: one day or two?',
    text: 'The one-day express combines Kaindy, Kolsai and Charyn with an early start and a late return. The two-day tour splits the journey with a night in Saty village.',
  },
  'g-charyn': {
    title: 'Charyn Canyon: choosing an itinerary and walking level',
    text: 'Charyn Canyon as a day trip from Almaty or combined with the Kolsai and Kaindy lakes: how the tours differ and how much walking to expect.',
  },
  'g-booking': {
    title: 'How to arrange a private tour on WhatsApp',
    text: 'Send us your dates, group size, the places you want to see and how much time you have. We reply with a price for your group.',
  },
  'g-yurts': {
    title: 'Yurt stays near Kolsai: what to confirm',
    text: 'We arrange yurt stays near the Kolsai lakes on private tours from Almaty. Send your dates, and we confirm the location and facilities of your yurt.',
  },
}

export const GUIDE: typeof RU.GUIDE = RU.GUIDE.map((item) => ({ ...item, ...GUIDE_TEXT[item.id] }))

export const STEPS: typeof RU.STEPS = [
  { title: 'Message us on WhatsApp', text: 'Your dates, how many of you and where you want to go.' },
  { title: 'Get a price', text: 'Calculated for your group; the route can be changed.' },
  { title: 'Travel with your own group', text: 'We pick you up at your hotel or apartment and bring you back there.' },
]

export const REVIEWS = RU.REVIEWS

export const FAQ: typeof RU.FAQ = [
  {
    q: 'Is the tour really private?',
    a: 'Yes. Only your group is in the car, with your own driver-guide. We do not run shared group tours.',
  },
  { q: 'Where do you pick us up?', a: 'At your hotel or apartment in Almaty, and we bring you back there at the end of the tour.' },
  {
    q: 'Are meals included?',
    a: 'No. Meals and accommodation are paid separately, or you can book them with the All inclusive package.',
  },
  {
    q: 'How do I get a price?',
    a: `Message us on WhatsApp ${RU.PHONE} with your dates, number of travellers and the places you want to see. We reply with a price for your group.`,
  },
]

const SERVICE_LABEL: Record<string, string> = {
  air: 'Helicopter and airplane flights',
  buggy: 'Buggies and ATVs',
  horses: 'Horse riding',
  yurts: 'Yurts and yurt stays',
  translator: 'Interpreter services',
  driver: 'Private driver-guide',
}

export const SERVICES: typeof RU.SERVICES = RU.SERVICES.map((s) => ({ ...s, label: SERVICE_LABEL[s.id] }))

export const FOOTER_LINKS: typeof RU.FOOTER_LINKS = [
  { label: 'About us', href: '/en/pages/13.html' },
  { label: 'Gallery', href: '/en/photo/' },
  { label: 'Kazakhstan travel guide', href: '/en/guide/' },
  { label: 'Contacts', href: '/en/pages/15.html' },
  { label: 'Public offer', href: '/en/offer/' },
]

/** 1 person, 2 people */
export function people(n: number) {
  return `${n} ${n === 1 ? 'person' : 'people'}`
}
