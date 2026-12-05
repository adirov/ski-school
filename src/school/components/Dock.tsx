'use client'

import { useEffect, useState } from 'react'
import type { Discipline } from '@/school/data'
import { cn } from '@/school/lib/utils'
import { t } from '@/school/i18n'
import { DisciplineToggle } from './Header'

/** Нижняя панель для телефона: дисциплина и запись всегда под большим пальцем. */
export function Dock({
  discipline,
  onDiscipline,
}: {
  discipline: Discipline
  onDiscipline: (d: Discipline) => void
}) {
  const [hidden, setHidden] = useState(false)

  // Прячем панель, пока на экране форма записи: там своя кнопка
  useEffect(() => {
    const target = document.getElementById('booking')
    if (!target) return
    const io = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), {
      rootMargin: '0px 0px -35% 0px',
    })
    io.observe(target)
    return () => io.disconnect()
  }, [])

  return (
    <div
      inert={hidden}
      className={cn(
        'fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ink/90 px-3 pt-2 backdrop-blur-md transition-transform duration-300 md:hidden',
        'pb-[max(0.5rem,env(safe-area-inset-bottom))]',
        hidden && 'translate-y-full',
      )}
    >
      <div className="flex items-center gap-2">
        <DisciplineToggle id="dock" big value={discipline} onChange={onDiscipline} />
        <a
          href="#booking"
          className="eyebrow flex-1 rounded-full bg-sun py-4 text-center text-ink transition active:scale-[0.98]"
        >
          {t('Записаться', 'Book')}
        </a>
      </div>
    </div>
  )
}
