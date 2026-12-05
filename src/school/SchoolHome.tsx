'use client'

import { MotionConfig } from 'motion/react'
import { useEffect, useState, type ReactNode } from 'react'
import { Booking } from './components/Booking'
import { CarveLine } from './components/CarveLine'
import { Coaches, Place } from './components/Coaches'
import { Dock } from './components/Dock'
import { Faq } from './components/Faq'
import { Hero } from './components/Hero'
import { Intro } from './components/Intro'
import { Mascot } from './components/Mascot'
import { Picker } from './components/Picker'
import { Prepare } from './components/Prepare'
import { Programs, type Filter } from './components/Programs'
import { PHOTOS, PROGRAMS, SIZE, img, scrollToId, type Discipline, type Format } from './data'
import { setLang, type Lang } from './i18n'
import { setDiscipline, useDiscipline } from './store'

/** Главная на новом дизайне. children — серверные блоки (статьи, партнёр), они идут перед FAQ. */
export function SchoolHome({ lang, children }: { lang: Lang; children?: ReactNode }) {
  setLang(lang)
  const discipline = useDiscipline()
  const [filter, setFilter] = useState<Filter>('all')
  const [programId, setProgramId] = useState(`board-group`)
  const [play, setPlay] = useState(false)

  // Заранее подгружаем фото второй дисциплины, чтобы переключатель не показывал пустые карточки
  useEffect(() => {
    const timer = window.setTimeout(() => {
      for (const x of PROGRAMS.ski) new Image().src = img(x.photo.id, SIZE.card)
      for (const photo of [PHOTOS.skiSlope, PHOTOS.skiCarve]) new Image().src = img(photo.id, SIZE.hero)
    }, 1500)
    return () => window.clearTimeout(timer)
  }, [])

  // При смене дисциплины выбранная программа переезжает на ту же позицию в новом списке
  const [shown, setShown] = useState<Discipline>(discipline)
  if (shown !== discipline) {
    const index = Math.max(0, PROGRAMS[shown].findIndex((x) => x.id === programId))
    setShown(discipline)
    setProgramId(PROGRAMS[discipline][index].id)
  }

  const pickFormat = (format: Format) => {
    setFilter(format)
    const first = PROGRAMS[discipline].find((x) => x.format === format)
    if (first) setProgramId(first.id)
    scrollToId('programs')
  }

  const book = (id: string) => {
    setProgramId(id)
    scrollToId('booking')
  }

  return (
    <MotionConfig reducedMotion="user">
      <Intro onReveal={() => setPlay(true)} />
      <div className="relative overflow-x-clip">
        <CarveLine />
        <div className="relative z-10">
          <Hero discipline={discipline} play={play} onPick={pickFormat} />
          <Picker discipline={discipline} onBook={book} />
          <Programs discipline={discipline} filter={filter} onFilter={setFilter} onBook={book} />
          <Coaches discipline={discipline} />
          <Place />
          <Prepare discipline={discipline} />
          <Booking discipline={discipline} onDiscipline={setDiscipline} programId={programId} onProgram={setProgramId} />
          {children}
          <Faq />
        </div>
      </div>
      <Dock discipline={discipline} onDiscipline={setDiscipline} />
      <Mascot />
    </MotionConfig>
  )
}
