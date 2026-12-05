'use client'

import { COACHES, DISCIPLINE, PHOTOS, RESORTS, SIZE, img, type Coach, type Discipline } from '@/school/data'
import { asset, t } from '@/school/i18n'
import { useCenterActive } from '@/school/lib/hooks'
import { cn } from '@/school/lib/utils'
import { Reveal, SectionHead, Shot } from './ui'

function CoachCard({ coach, match }: { coach: Coach; match: boolean }) {
  const ref = useCenterActive<HTMLElement>()
  return (
    <article ref={ref} className="group relative bg-coal">
      <div className="relative aspect-3/4 overflow-hidden">
        <Shot
          photo={coach.photo}
          w={SIZE.coach}
          className={cn(
            'scale-105 group-hover:scale-100 group-data-[active]:scale-100',
            !match && 'opacity-55 group-hover:opacity-100 group-data-[active]:opacity-100',
          )}
        />
        <div className="absolute inset-0 bg-linear-to-t from-coal via-coal/10 to-transparent" />
        <span
          className={cn(
            'eyebrow absolute left-3 top-3 rounded-full px-3 py-2 sm:left-4 sm:top-4',
            match ? 'bg-snow text-ink' : 'border border-snow/25 bg-ink/50 backdrop-blur-sm',
          )}
        >
          {DISCIPLINE[coach.discipline].label}
        </span>
      </div>
      <div className="relative px-3 pb-4 sm:px-4 sm:pb-5 lg:px-5">
        <h3 className="display -mt-6 text-lg sm:text-xl lg:text-2xl">{coach.role}</h3>
        <p className="mt-2 text-sm text-mute">{coach.note}</p>
      </div>
    </article>
  )
}

export function Coaches({ discipline }: { discipline: Discipline }) {
  return (
    <section id="coaches" className="relative px-4 py-20 lg:px-10 lg:py-32">
      <SectionHead
        index="03"
        kicker={t('Инструкторы', 'Instructors')}
        title={t(<>Наши<br />инструкторы</>, <>Our<br />instructors</>)}
      >
        <p className="max-w-xs text-sm text-mute">
          {t(
            'Сертифицированные инструкторы с опытом от 10 до 40 лет. Учим кататься с 2005 года. Инструктора под ваш уровень и цель подбираем при записи.',
            'Certified instructors with 10 to 40 years of experience. Teaching since 2005. We match an instructor to your level and goal when you book.',
          )}
        </p>
      </SectionHead>

      <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-4">
        {COACHES.map((coach, i) => (
          <Reveal key={coach.role} delay={i * 0.07}>
            <CoachCard coach={coach} match={coach.discipline === discipline} />
          </Reveal>
        ))}
      </div>
      <p className="mt-5 text-xs text-mute">
        {t('На фото — инструкторы и ученики школы.', 'Photos: school instructors and students.')}
      </p>
    </section>
  )
}

export function Place() {
  const ref = useCenterActive<HTMLDivElement>()
  return (
    <section id="place" className="relative px-1.5 py-1.5">
      <div ref={ref} className="group relative min-h-[70vh] overflow-hidden bg-coal">
        <video
          className="absolute inset-0 h-full w-full object-cover grayscale transition duration-700 group-hover:grayscale-0 group-data-[active]:grayscale-0"
          src={asset('video/hero-snowboard.mp4')}
          poster={img(PHOTOS.boardPoster.id, SIZE.place)}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/50 to-ink/25" />
        <div className="relative flex min-h-[70vh] flex-col justify-between gap-10 p-5 lg:p-10">
          <p className="eyebrow flex items-center gap-3 text-snow/80">
            <span className="text-snow">04</span>
            <span className="h-px w-8 bg-snow/40" />
            {t('Где катаем', 'Where we ride')}
          </p>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <Reveal>
              <h2 className="display text-[clamp(2.75rem,9vw,9rem)]">{t('4 курорта', '4 resorts')}</h2>
              <p className="mt-4 max-w-md text-snow/75">
                {t(
                  'Уроки проходят на курортах под Алматы. Курорт, время и место встречи с инструктором согласуем при записи. Ски-пасс покупаете сами в кассе курорта, прокат оплачивается отдельно.',
                  'Lessons take place at resorts near Almaty. We agree the resort, time and meeting point when you book. You buy the ski pass yourself at the resort ticket office; rental is paid separately.',
                )}
              </p>
            </Reveal>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-5 sm:gap-x-10">
              {RESORTS.map((r, i) => (
                <li key={r.id}>
                  <span className="eyebrow text-snow/60">0{i + 1}</span>
                  <span className="font-display mt-1 block text-2xl font-extrabold uppercase italic lg:text-3xl">
                    {r.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
