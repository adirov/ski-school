'use client'

import Link from 'next/link'
import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { RESORTS } from '@/school/data'
import { PHONE, setLang, t, waLink, type Lang } from '@/school/i18n'
import { LangSwitch, Logo, type NavLink } from './Header'

export function Footer({
  lang,
  pages,
  legal,
  pathsByLocale,
}: {
  lang: Lang
  pages: NavLink[]
  legal: (NavLink & { external?: boolean })[]
  pathsByLocale: Record<string, string[]>
}) {
  setLang(lang)
  return (
    <footer className="relative border-t border-line px-4 pt-14 max-md:pb-24 lg:px-10 lg:pt-20">
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_0.8fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm text-mute">
            {t(
              'Школа лыж и сноуборда в Алматы с 2005 года. Индивидуальные и групповые уроки для взрослых и детей с 5 лет, катание вне трасс с гидом.',
              'Ski and snowboard school in Almaty since 2005. Private and group lessons for adults and children from age 5, guided off-piste riding.',
            )}
          </p>
        </div>

        <ul className="space-y-4 text-sm">
          <li>
            <a href={`tel:${PHONE.replace(/\s/g, '')}`} data-track="phone_click" className="flex items-center gap-3 hover:text-sun">
              <Phone className="size-4 text-sun" /> {PHONE} · {t('Артур Ковалевский', 'Artur Kovalevskiy')}
            </a>
          </li>
          <li>
            <a href={waLink()} target="_blank" rel="noreferrer" data-track="whatsapp_click" className="flex items-center gap-3 hover:text-sun">
              <MessageCircle className="size-4 text-sun" /> WhatsApp
            </a>
          </li>
          <li className="flex items-start gap-3">
            <MapPin className="mt-0.5 size-4 shrink-0 text-sun" />
            {t('Алматы', 'Almaty')} · {RESORTS.map((r) => r.name).join(', ')}
          </li>
        </ul>

        <nav aria-label={t('Разделы сайта', 'Site sections')} className="text-sm">
          <ul className="space-y-3">
            {pages.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-snow hover:text-sun">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-sm">
          <ul className="mb-8 space-y-3">
            {legal.map((l) => (
              <li key={l.href}>
                {l.external ? (
                  <a href={l.href} target="_blank" rel="noopener" data-track="partner_click" data-track-item="footer" className="text-mute underline underline-offset-4 hover:text-snow">
                    {l.label}
                  </a>
                ) : (
                  <Link href={l.href} className="text-mute underline underline-offset-4 hover:text-snow">
                    {l.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <p className="eyebrow mb-4 text-mute">{t('Форматы', 'Formats')}</p>
          <p className="flex items-center gap-3">
            <span className="size-2.5 rounded-full bg-sun" /> {t('Жёлтый — групповые уроки', 'Yellow: group lessons')}
          </p>
          <p className="mt-3 flex items-center gap-3">
            <span className="size-2.5 rounded-full bg-ice" /> {t('Голубой — индивидуальные', 'Blue: private lessons')}
          </p>
          <div className="mt-6 flex items-center gap-4">
            <LangSwitch pathsByLocale={pathsByLocale} />
          </div>
        </div>
      </div>

      <p className="mt-12 border-t border-line pt-6 text-xs leading-relaxed text-mute">
        {t(
          'Все фото и видео — инструкторы и ученики школы. Ски-пасс и прокат в стоимость уроков не входят.',
          'All photos and video show school instructors and students. Ski pass and rental are not included in lesson prices.',
        )}
      </p>

      {/* Декоративная надпись: текст в псевдоэлементе, чтобы скринридеры и проверка контраста его не считали */}
      <p
        aria-hidden
        data-text="Almaty Snowboard School"
        className="display mt-10 select-none overflow-hidden whitespace-nowrap text-center text-[6.4vw] leading-[0.8] text-line before:content-[attr(data-text)]"
      />
    </footer>
  )
}
