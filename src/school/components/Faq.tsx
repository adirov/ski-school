'use client'

import { Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import faq from '../../../content/faq.json'
import { getLang, t, perLang } from '@/school/i18n'
import { cn } from '@/school/lib/utils'
import { GEAR_RULE } from './Prepare'
import { EASE, Reveal, SectionHead } from './ui'

type Entry = { q: Record<string, string>; a: Record<string, string>; confirmed?: boolean }

/** Вопросы с сайта школы (content/faq.json): только подтверждённые, без ссылок на другие страницы сайта. */
const PICK = [1, 3, 4, 6, 7, 9, 11, 14, 10, 15]
const clean = (text: string) =>
  text
    .split(/(?<=\.)\s+/)
    .filter((s) => !/странице|статье|page|article/i.test(s))
    .join(' ')

const ITEMS = perLang(() => ([
  {
    q: t('Нужно ли приходить уже в экипировке?', 'Do I need to arrive fully equipped?'),
    a: `${GEAR_RULE.title}. ${GEAR_RULE.text} ${GEAR_RULE.rental}`,
  },
  {
    q: t('Как одеться на урок?', 'What should I wear?'),
    a: t(
      'Первый слой: термобельё и горнолыжные или плотные носки, шерстяные вещи не надевайте. Второй слой: непромокаемые горнолыжные штаны и куртка. При 0 °C и теплее хватит термобелья и куртки, ниже нуля добавьте флиску под куртку. Шлем и перчатки обязательны, маска по желанию.',
      'Base layer: thermal underwear and ski or thick socks; do not wear wool. Second layer: waterproof ski pants and jacket. At 0 °C and warmer, thermals and the jacket are enough; below zero, add a fleece under the jacket. Helmet and gloves are mandatory, goggles optional.',
    ),
  },
  ...(faq as Entry[])
    .filter((_, i) => PICK.includes(i))
    .filter((x) => x.confirmed !== false)
    .map((x) => ({ q: x.q[getLang()], a: clean(x.a[getLang()]) })),
]))

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="relative px-4 py-20 lg:px-10 lg:py-32">
      <SectionHead index="07" kicker={t('Вопросы', 'FAQ')} title={t(<>Вопросы</>, <>FAQ</>)} />
      <Reveal className="mx-auto max-w-4xl">
        {ITEMS.map((item, i) => {
          const active = open === i
          return (
            <div key={item.q} className="border-t border-line last:border-b">
              <h3>
                <button
                  type="button"
                  aria-expanded={active}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(active ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="text-base font-semibold sm:text-lg">{item.q}</span>
                  <Plus
                    className={cn('size-5 shrink-0 text-sun transition-transform duration-300', active && 'rotate-45')}
                  />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {active && (
                  <motion.div
                    id={`faq-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-3xl pb-6 text-sm leading-relaxed text-snow/75 sm:text-base">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </Reveal>
    </section>
  )
}
