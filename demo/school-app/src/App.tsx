import { MotionConfig } from 'motion/react'
import { useEffect, useState } from 'react'
import { Booking } from '@/components/Booking'
import { CarveLine } from '@/components/CarveLine'
import { Coaches, Place } from '@/components/Coaches'
import { Dock } from '@/components/Dock'
import { Faq } from '@/components/Faq'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Intro } from '@/components/Intro'
import { Mascot } from '@/components/Mascot'
import { Picker } from '@/components/Picker'
import { Prepare } from '@/components/Prepare'
import { Programs, type Filter } from '@/components/Programs'
import { PHOTOS, PROGRAMS, SIZE, img, scrollToId, type Discipline, type Format } from '@/data'

export default function App() {
  const [discipline, setDiscipline] = useState<Discipline>('ski')
  const [filter, setFilter] = useState<Filter>('all')
  const [programId, setProgramId] = useState(PROGRAMS.ski[0].id)
  // Заставку пропускаем, если в системе включено «меньше движения»
  const [intro] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [play, setPlay] = useState(!intro)

  // Заранее подгружаем фото второй дисциплины, чтобы переключатель не показывал пустые карточки
  useEffect(() => {
    const timer = window.setTimeout(() => {
      for (const x of PROGRAMS.board) new Image().src = img(x.photo.id, SIZE.card)
      for (const photo of [PHOTOS.family, PHOTOS.boardBacklit]) new Image().src = img(photo.id, SIZE.hero)
    }, 1500)
    return () => window.clearTimeout(timer)
  }, [])

  // При смене дисциплины выбранная программа переезжает на ту же позицию в новом списке
  const changeDiscipline = (next: Discipline) => {
    if (next === discipline) return
    const index = Math.max(0, PROGRAMS[discipline].findIndex((x) => x.id === programId))
    setDiscipline(next)
    setProgramId(PROGRAMS[next][index].id)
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
      {intro && <Intro onReveal={() => setPlay(true)} />}
      <Header discipline={discipline} onDiscipline={changeDiscipline} />
      <main className="relative overflow-x-clip">
        <CarveLine />
        <div className="relative z-10">
          <Hero discipline={discipline} play={play} onPick={pickFormat} />
          <Picker discipline={discipline} onBook={book} />
          <Programs discipline={discipline} filter={filter} onFilter={setFilter} onBook={book} />
          <Coaches discipline={discipline} />
          <Place />
          <Prepare discipline={discipline} />
          <Booking
            discipline={discipline}
            onDiscipline={changeDiscipline}
            programId={programId}
            onProgram={setProgramId}
          />
          <Faq />
        </div>
      </main>
      <Footer />
      <Dock discipline={discipline} onDiscipline={changeDiscipline} />
      <Mascot />
    </MotionConfig>
  )
}
