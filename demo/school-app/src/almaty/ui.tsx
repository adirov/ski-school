import { useEffect, useId, useRef, type ReactNode } from 'react'
import { MapPin } from 'lucide-react'
import type { Photo } from './data'
import { waLink } from './data'
import { tr } from './lang'

export const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ')

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('mx-auto w-full max-w-[1240px] px-5 lg:px-8', className)}>{children}</div>
}

/** Блок проявляется, когда доезжает до экрана */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.setAttribute('data-in', '')
          io.disconnect()
        }
      },
      { threshold: 0.1 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={cx('reveal', className)} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  )
}

export function Img({ photo, className, eager }: { photo: Photo; className?: string; eager?: boolean }) {
  return (
    <img
      src={photo.src}
      alt={photo.alt}
      width={photo.w}
      height={photo.h}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className={cx('size-full object-cover', className)}
      style={photo.pos ? { objectPosition: photo.pos } : undefined}
    />
  )
}

/** Настоящее фото «открыткой» поверх нарисованного пейзажа */
export function Postcard({ photo, className, eager }: { photo: Photo; className?: string; eager?: boolean }) {
  return (
    <figure
      className={cx(
        'overflow-hidden rounded-[22px] border-[6px] border-white bg-white shadow-[0_24px_48px_-24px_rgb(18_48_61/0.6)]',
        className,
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[14px]">
        <Img photo={photo} eager={eager} />
        {photo.label && (
          <figcaption className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1.5 text-xs font-bold text-ink">
            <MapPin size={13} className="text-accent" aria-hidden="true" />
            {photo.label}
          </figcaption>
        )}
      </div>
    </figure>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-sm font-bold tracking-[0.16em] text-accent uppercase">{children}</p>
}

export function Heading({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cx(
        'text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.08] font-extrabold tracking-[-0.025em] text-balance text-ink',
        className,
      )}
    >
      {children}
    </h2>
  )
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cx('size-5 shrink-0', className)}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

/** Главная кнопка сайта: открывает WhatsApp с готовым сообщением */
export function WaButton({
  text,
  children,
  size = 'md',
  className,
}: {
  text: string
  children: ReactNode
  size?: 'md' | 'lg'
  className?: string
}) {
  return (
    <a
      href={waLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      className={cx(
        'inline-flex items-center justify-center gap-2.5 rounded-full bg-leaf font-bold text-white shadow-[0_10px_24px_-10px_rgb(35_137_58/0.8)] transition-[background-color,transform] duration-200 hover:bg-leaf-deep active:scale-[0.98]',
        size === 'lg' ? 'h-14 px-6 text-base' : 'h-11 px-5 text-[15px]',
        className,
      )}
    >
      <WhatsAppIcon />
      {children}
    </a>
  )
}

/** Знак со старого сайта: солнце встаёт из-за гор */
export function Logo({ className }: { className?: string }) {
  const id = useId()
  return (
    <a href="#top" className={cx('flex shrink-0 items-center gap-3', className)} aria-label={tr('Kazakhstan Travel — в начало', 'Kazakhstan Travel — back to top')}>
      <svg viewBox="0 0 48 40" className="h-10 w-12" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffc93c" />
            <stop offset="1" stopColor="#f58a1f" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="18" r="13" fill={`url(#${id})`} />
        <path
          d="M2 37 16 19l6 7 8-12 16 23Z"
          fill="#f4fafe"
          stroke="#5f7c8c"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </svg>
      <span className="hidden sm:block">
        <span className="block text-[15px] leading-none font-extrabold tracking-[0.12em] text-ink uppercase">
          Kazakhstan Travel
        </span>
        <span className="mt-1.5 block text-[11px] leading-none font-semibold tracking-[0.18em] text-mute uppercase">
          {tr('Алматы · с 2011 года', 'Almaty · since 2011')}
        </span>
      </span>
    </a>
  )
}
