'use client'

import { motion } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { FORMAT, SIZE, img, type Format, type Photo } from '@/school/data'
import { cn } from '@/school/lib/utils'

export const EASE = [0.16, 1, 0.3, 1] as const

/**
 * Фото с Unsplash: по умолчанию ч/б, цвет включает родитель с классом group.
 * Пока файл грузится, на его месте переливается заглушка, потом фото проявляется.
 * Родитель должен быть позиционирован (relative), чтобы заглушка легла по его размеру.
 */
export function Shot({
  photo,
  w = SIZE.card,
  className,
  eager = false,
}: {
  photo: Photo
  w?: number
  className?: string
  eager?: boolean
}) {
  const ref = useRef<HTMLImageElement>(null)
  const [loadedId, setLoadedId] = useState<string | null>(null)
  const loaded = loadedId === photo.id

  // Фото из кэша успевает загрузиться до подписки на onLoad
  useEffect(() => {
    const el = ref.current
    if (el?.complete && el.naturalWidth > 0) setLoadedId(photo.id)
  }, [photo.id])

  return (
    <>
      <span
        aria-hidden
        className={cn(
          'skeleton pointer-events-none absolute inset-0 transition-opacity duration-500',
          loaded && 'opacity-0',
        )}
      />
      <img
        ref={ref}
        src={img(photo.id, w)}
        alt={photo.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoadedId(photo.id)}
        style={{ objectPosition: photo.pos }}
        className={cn(
          'h-full w-full object-cover grayscale transition duration-700 ease-out group-hover:grayscale-0 group-data-[active]:grayscale-0',
          className,
          !loaded && 'opacity-0',
        )}
      />
    </>
  )
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHead({
  index,
  kicker,
  title,
  children,
}: {
  index: string
  kicker: string
  title: ReactNode
  children?: ReactNode
}) {
  return (
    <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-14">
      <div>
        <p className="eyebrow mb-4 flex items-center gap-3 text-mute">
          <span className="text-snow">{index}</span>
          <span className="h-px w-8 bg-line" />
          {kicker}
        </p>
        <h2 className="display text-[clamp(2.25rem,5.4vw,5rem)]">{title}</h2>
      </div>
      {children}
    </Reveal>
  )
}

/** Цветная метка формата: жёлтая — группа, голубая — индивидуально. */
export function FormatBadge({ format, className }: { format: Format; className?: string }) {
  const f = FORMAT[format]
  return (
    <span className={cn('eyebrow inline-flex items-center gap-2', f.text, className)}>
      <span className={cn('size-2 rounded-full', f.bg)} />
      {f.tag}
    </span>
  )
}
