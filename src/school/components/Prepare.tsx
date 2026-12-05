'use client'

import { AlertTriangle, Check, Clock, Minus } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import type { Discipline } from '@/school/data'
import { t, perLang } from '@/school/i18n'
import { cn } from '@/school/lib/utils'
import { Reveal, SectionHead } from './ui'

/** Правило экипировки от школы: показываем в разделе «Как одеться», в форме и на билете. */
export const GEAR_RULE = perLang(() => ({
  title: t('К началу урока вы полностью экипированы', 'Be fully equipped when the lesson starts'),
  text: t(
    'Урок начинается строго по времени, инструктор ждёт уже готовых учеников. Полная экипировка: ботинки, лыжи и палки или сноуборд, непромокаемые штаны и куртка, перчатки и обязательно шлем.',
    'The lesson starts exactly on time, and the instructor waits for students who are ready. Full kit: boots, skis and poles or a snowboard, waterproof pants and jacket, gloves and a helmet, which is mandatory.',
  ),
  rental: t(
    'Если инструктор помогает подобрать снаряжение в прокате на курорте, это время входит в урок.',
    'If the instructor helps you choose rental gear at the resort, that time counts as lesson time.',
  ),
}))

type Weather = 'warm' | 'cold'

function Item({ on = true, optional = false, children }: { on?: boolean; optional?: boolean; children: string }) {
  return (
    <li className={cn('flex items-start gap-3 py-2 transition-opacity duration-300', !on && 'opacity-35')}>
      <span
        className={cn(
          'mt-0.5 grid size-5 shrink-0 place-items-center rounded-full',
          !on ? 'border border-line' : optional ? 'border border-snow/40' : 'bg-sun text-ink',
        )}
      >
        {on ? <Check className="size-3" strokeWidth={3} /> : <Minus className="size-3" />}
      </span>
      <span className="text-sm text-snow/85 sm:text-base">{children}</span>
    </li>
  )
}

function Layer({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <div className="border-t border-line py-6">
      <p className="eyebrow flex items-center gap-3 text-mute">
        <span className="text-snow">{n}</span>
        {title}
      </p>
      <ul className="mt-3">{children}</ul>
    </div>
  )
}

export function Prepare({ discipline }: { discipline: Discipline }) {
  const [weather, setWeather] = useState<Weather>('cold')
  const cold = weather === 'cold'

  return (
    <section id="prepare" className="relative px-4 py-20 lg:px-10 lg:py-32">
      <SectionHead
        index="05"
        kicker={t('Подготовка', 'Before the lesson')}
        title={t(<>Как одеться<br />на урок</>, <>What to wear<br />to the lesson</>)}
      >
        <div role="group" aria-label={t('Погода', 'Weather')} className="flex flex-wrap gap-2">
          {(
            [
              ['warm', t('0 °C и теплее', '0 °C and warmer')],
              ['cold', t('Ниже 0 °C', 'Below 0 °C')],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={weather === value}
              onClick={() => setWeather(value)}
              className={cn(
                'eyebrow rounded-full border px-5 py-3.5 transition-colors duration-200',
                weather === value
                  ? 'border-snow bg-snow text-ink'
                  : 'border-line bg-coal text-snow/80 hover:border-snow/50',
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </SectionHead>

      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <Reveal>
          <Layer n="01" title={t('Базовый слой', 'Base layer')}>
            <Item>{t('Термобельё', 'Thermal underwear')}</Item>
            <Item>{t('Горнолыжные или плотные носки', 'Ski socks or thick socks')}</Item>
            <li className="flex items-start gap-3 py-2 text-sm text-sun sm:text-base">
              <AlertTriangle className="mt-0.5 size-5 shrink-0" />
              {t('Не надевайте шерстяные вещи', "Don't wear wool")}
            </li>
          </Layer>
          <Layer n="02" title={t('Второй слой', 'Second layer')}>
            <Item>{t('Низ: непромокаемые горнолыжные штаны', 'Bottom: waterproof ski pants')}</Item>
            <Item on={cold}>
              {cold
                ? t('Флиска под куртку: на улице ниже нуля', 'A fleece under the jacket: it is below zero')
                : t('Флиска не нужна: при 0 °C и теплее хватит термобелья и куртки', 'No fleece needed: at 0 °C and warmer, thermals and the jacket are enough')}
            </Item>
            <Item>{t('Верх: непромокаемая горнолыжная куртка', 'Top: waterproof ski jacket')}</Item>
          </Layer>
          <Layer n="03" title={t('На склоне', 'On the slope')}>
            <Item>{t('Шлем, обязательно', 'Helmet, mandatory')}</Item>
            <Item>{t('Перчатки, обязательно', 'Gloves, mandatory')}</Item>
            <Item optional>{t('Маска (горнолыжные очки) по желанию', 'Goggles, optional')}</Item>
          </Layer>
          <Layer n="04" title={t('Снаряжение', 'Equipment')}>
            {discipline === 'ski' ? (
              <Item>{t('Лыжникам: лыжи, ботинки и палки', 'Skiers: skis, boots and poles')}</Item>
            ) : (
              <Item>
                {t('Сноубордистам: сноуборд и ботинки для сноуборда', 'Snowboarders: a snowboard and snowboard boots')}
              </Item>
            )}
            <Item optional>
              {t(
                'Своего нет? Возьмите в прокате на курорте, прокат оплачивается отдельно',
                'No gear of your own? Rent it at the resort; rental is paid separately',
              )}
            </Item>
          </Layer>
        </Reveal>

        <Reveal delay={0.1} className="lg:sticky lg:top-24 lg:self-start">
          <div className="bg-sun p-6 text-ink lg:p-8">
            <Clock className="size-8" strokeWidth={2.25} />
            <p className="display mt-6 text-[clamp(1.75rem,3vw,2.75rem)]">{GEAR_RULE.title}</p>
            <p className="mt-4 text-sm font-medium text-ink/80 sm:text-base">{GEAR_RULE.text}</p>
            <p className="mt-4 border-t-2 border-dashed border-ink/30 pt-4 text-sm font-semibold sm:text-base">
              {GEAR_RULE.rental}
            </p>
          </div>
          <a
            href="#booking"
            className="eyebrow mt-1.5 flex items-center justify-between bg-coal px-6 py-5 transition-colors hover:bg-line"
          >
            {t('Всё понятно, записаться', 'Got it, book a lesson')}
            <span aria-hidden>→</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
