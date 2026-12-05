'use client'

import { Check, MessageCircle, Minus, Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import {
  DISCIPLINE,
  FORMAT,
  FORMATS,
  PROGRAMS,
  RESORTS,
  TIME_SLOTS,
  findProgram,
  priceText,
  type Discipline,
  type Format,
  type ResortId,
} from '@/school/data'
import { getLang, locale, PHONE, t, waLink } from '@/school/i18n'
import { track } from '@/lib/track'
import { cn } from '@/school/lib/utils'
import { DisciplineToggle } from './Header'
import { BOOKED_EVENT } from './Mascot'
import { GEAR_RULE } from './Prepare'
import { Price } from './Price'
import { EASE, Reveal, SectionHead } from './ui'


const fieldClass =
  'w-full rounded-none border-0 border-b border-line bg-transparent px-0 py-3 text-base text-snow placeholder:text-mute/70 transition-colors focus:border-snow focus:outline-none'

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow text-mute">{label}</span>
      {children}
      {error && (
        <span role="alert" className="mt-2 block text-sm text-sun">
          {error}
        </span>
      )}
    </label>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5">
      <dt className="eyebrow text-ink/55">{label}</dt>
      <dd className="text-right text-sm font-semibold">{children}</dd>
    </div>
  )
}

export function Booking({
  discipline,
  onDiscipline,
  programId,
  onProgram,
}: {
  discipline: Discipline
  onDiscipline: (d: Discipline) => void
  programId: string
  onProgram: (id: string) => void
}) {
  const [people, setPeople] = useState(2)
  const [resort, setResort] = useState<ResortId>('shymbulak')
  const [date, setDate] = useState('')
  // Сегодняшняя дата только в браузере: страница собирается заранее
  const [TODAY, setToday] = useState('')
  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), [])
  const [slot, setSlot] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [comment, setComment] = useState('')
  const [gear, setGear] = useState(false)
  const [tried, setTried] = useState(false)
  /** Текст, который ушёл в WhatsApp: по нему билет показывает «заявка собрана». */
  const [sent, setSent] = useState('')
  const ticket = useRef<HTMLDivElement>(null)

  const program = findProgram(programId)
  const f = FORMAT[program.format]
  const options = PROGRAMS[discipline].filter((x) => x.format === program.format)
  const perPerson = program.unit === 'person'
  const count = perPerson ? Math.min(Math.max(people, program.min), program.max) : 1
  const total = program.price === null ? null : perPerson ? program.price * count : program.price
  const resortName = RESORTS.find((r) => r.id === resort)!.name

  const errors = {
    date: !date ? t('Выберите дату занятия', 'Choose a lesson date') : date < TODAY ? t('Дата уже прошла', 'This date has passed') : '',
    name: name.trim().length < 2 ? t('Как к вам обращаться?', 'What is your name?') : '',
    slot: program.slots && !slot ? t('Выберите время урока', 'Choose a lesson time') : '',
    gear: !gear ? t('Подтвердите, что будете в экипировке к началу урока', 'Please confirm you will be fully equipped on time') : '',
  }
  const valid = !errors.date && !errors.slot && !errors.name && !errors.gear

  const setFormat = (next: Format) => {
    const first = PROGRAMS[discipline].find((x) => x.format === next)
    if (first) onProgram(first.id)
  }

  const prettyDate = date
    ? new Date(`${date}T00:00:00`).toLocaleDateString(locale(), { day: 'numeric', month: 'long', weekday: 'short' })
    : t('выберите дату', 'choose a date')

  const message = [
    t('Здравствуйте! Хочу записаться на урок.', 'Hello! I would like to book a lesson.'),
    `${t('Урок', 'Lesson')}: ${DISCIPLINE[discipline].lesson}`,
    `${t('Курорт', 'Resort')}: ${resortName}`,
    `${t('Программа', 'Programme')}: ${program.name}, ${program.hours} (${priceText(program)}${perPerson && program.price !== null ? t(' с человека', ' per person') : ''})`,
    `${t('Дата', 'Date')}: ${prettyDate}`,
    program.slots && slot ? `${t('Время', 'Time')}: ${slot}` : '',
    perPerson ? `${t('Человек', 'People')}: ${count}` : '',
    `${t('Имя', 'Name')}: ${name.trim()}`,
    phone.trim() ? `${t('Телефон', 'Phone')}: ${phone.trim()}` : '',
    comment.trim() ? `${t('Комментарий', 'Comment')}: ${comment.trim()}` : '',
    t('С правилом экипировки ознакомлен(а).', 'I have read the equipment rule.'),
  ]
    .filter(Boolean)
    .join('\n')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTried(true)
    if (!valid) return
    setSent(message)
    window.open(waLink(message), '_blank', 'noopener')
    track('lead_submit', { item: program.id })
    window.dispatchEvent(new Event(BOOKED_EVENT))
    if (window.matchMedia('(max-width: 1023px)').matches) {
      requestAnimationFrame(() => ticket.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
    }
  }
  const done = sent !== '' && sent === message

  return (
    <section id="booking" className="relative px-4 py-20 lg:px-10 lg:py-32">
      <SectionHead
        index="06"
        kicker={t('Записаться', 'Book a lesson')}
        title={t(<>Записаться<br />на урок</>, <>Book<br />a lesson</>)}
      >
        <p className="max-w-xs text-sm text-mute">
          {t(
            'Форма соберёт сообщение в WhatsApp. Заявка — это запрос: мы ответим и подтвердим время, курорт и инструктора.',
            'The form puts together a WhatsApp message. A request is an enquiry: we reply to confirm the time, resort and instructor.',
          )}
        </p>
      </SectionHead>

      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <Reveal>
          <form onSubmit={submit} noValidate className="space-y-9">
            <div>
              <p className="eyebrow mb-3 text-mute">{t('Урок по лыжам или по сноуборду', 'Ski or snowboard lesson')}</p>
              <DisciplineToggle id="booking" value={discipline} onChange={onDiscipline} />
            </div>

            <div>
              <p className="eyebrow mb-3 text-mute" id="resort-label">
                {t('Курорт', 'Resort')}
              </p>
              <div role="radiogroup" aria-labelledby="resort-label" className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                {RESORTS.map((r) => {
                  const active = r.id === resort
                  return (
                    <button
                      key={r.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setResort(r.id)}
                      className={cn(
                        'border px-4 py-4 text-left text-sm font-semibold transition-colors duration-200',
                        active ? 'border-snow bg-snow text-ink' : 'border-line bg-coal text-snow/80 hover:border-snow/40',
                      )}
                    >
                      {r.name}
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <p className="eyebrow mb-3 text-mute">{t('Формат', 'Format')}</p>
              <div className="grid gap-1.5 sm:grid-cols-2">
                {FORMATS.map((key) => {
                  const x = FORMAT[key]
                  const active = program.format === key
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFormat(key)}
                      className={cn(
                        'flex items-center justify-between gap-3 border px-4 py-4 text-left transition-colors duration-200',
                        active ? cn(x.bg, x.border, 'text-ink') : 'border-line bg-coal text-snow/80 hover:border-snow/40',
                      )}
                    >
                      <span>
                        <span className="font-display block text-base font-extrabold uppercase italic sm:text-lg">
                          {x.label}
                        </span>
                        <span className={cn('mt-1 block text-xs', active ? 'text-ink/70' : 'text-mute')}>
                          {x.facts[0]} · {x.facts[2]}
                        </span>
                      </span>
                      <span className={cn('size-3 shrink-0 rounded-full', active ? 'bg-ink' : x.bg)} />
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <p className="eyebrow mb-3 text-mute">{t('Программа', 'Programme')}</p>
              <div className="grid gap-1.5 sm:grid-cols-3">
                {options.map((x) => {
                  const active = x.id === program.id
                  return (
                    <button
                      key={x.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onProgram(x.id)}
                      className={cn(
                        'border px-4 py-4 text-left transition-colors duration-200',
                        active ? cn(f.border, 'bg-coal') : 'border-line bg-coal hover:border-snow/40',
                      )}
                    >
                      <span className={cn('block text-sm font-semibold', active && f.text)}>{x.name}</span>
                      <span className="mt-1 block text-xs text-mute">
                        {x.level} · {x.hours}
                      </span>
                      <span className="font-display mt-3 block text-lg font-extrabold">{priceText(x)}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {program.slots && (
              <div>
                <p className="eyebrow mb-3 text-mute" id="slot-label">
                  {t('Время урока', 'Lesson time')}
                </p>
                <div role="radiogroup" aria-labelledby="slot-label" className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                  {TIME_SLOTS.map((s) => {
                    const active = s === slot
                    return (
                      <button
                        key={s}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setSlot(s)}
                        className={cn(
                          'font-display border px-4 py-4 text-center text-base font-extrabold tabular-nums transition-colors duration-200',
                          active ? cn(f.bg, f.border, 'text-ink') : 'border-line bg-coal text-snow/80 hover:border-snow/40',
                        )}
                      >
                        {s}
                      </button>
                    )
                  })}
                </div>
                {tried && errors.slot && (
                  <span role="alert" className="mt-2 block text-sm text-sun">
                    {errors.slot}
                  </span>
                )}
              </div>
            )}

            <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
              <Field label={t('Дата', 'Date')} error={tried ? errors.date : ''}>
                <input
                  type="date"
                  min={TODAY || undefined}
                  lang={getLang()}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={fieldClass}
                />
              </Field>

              <div>
                <span className="eyebrow text-mute">{t('Сколько человек', 'How many people')}</span>
                {perPerson ? (
                  <div className="flex items-center justify-between border-b border-line py-2">
                    <button
                      type="button"
                      aria-label={t('Меньше', 'Fewer')}
                      disabled={count <= program.min}
                      onClick={() => setPeople(count - 1)}
                      className="grid size-11 place-items-center rounded-full border border-line transition hover:border-snow disabled:opacity-30"
                    >
                      <Minus className="size-4" />
                    </button>
                    <span className="font-display text-xl font-extrabold" aria-live="polite">
                      {count}
                    </span>
                    <button
                      type="button"
                      aria-label={t('Больше', 'More')}
                      disabled={count >= program.max}
                      onClick={() => setPeople(count + 1)}
                      className="grid size-11 place-items-center rounded-full border border-line transition hover:border-snow disabled:opacity-30"
                    >
                      <Plus className="size-4" />
                    </button>
                  </div>
                ) : (
                  <p className="border-b border-line py-3 text-base text-snow/80">
                    {program.size}
                    {program.price !== null && ` · ${t('цена за занятие', 'price per lesson')}`}
                  </p>
                )}
              </div>

              <Field label={t('Имя', 'Name')} error={tried ? errors.name : ''}>
                <input
                  type="text"
                  autoComplete="given-name"
                  placeholder={t('Как вас зовут', 'Your name')}
                  maxLength={40}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={fieldClass}
                />
              </Field>

              <Field label={t('Телефон, если не этот WhatsApp', 'Phone, if not this WhatsApp')}>
                <input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+7"
                  maxLength={20}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/[^\d+\s()-]/g, ''))}
                  className={fieldClass}
                />
              </Field>

              <div className="sm:col-span-2">
                <Field label={t('Комментарий', 'Comment')}>
                  <input
                    type="text"
                    placeholder={t('Уровень, возраст детей, удобное время', 'Level, kids’ ages, preferred time')}
                    maxLength={200}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className={fieldClass}
                  />
                </Field>
              </div>
            </div>

            <div className="border border-sun/60 bg-coal p-5">
              <p className="eyebrow text-sun">{t('Важно про экипировку', 'Equipment rule')}</p>
              <p className="mt-3 text-sm text-snow/85">
                <strong className="text-snow">{GEAR_RULE.title}.</strong> {GEAR_RULE.text} {GEAR_RULE.rental}
              </p>
              <a href="#prepare" className="mt-3 inline-block text-sm text-sun underline underline-offset-4">
                {t('Как одеться на урок', 'What to wear to the lesson')}
              </a>
              <label className="mt-4 flex cursor-pointer items-start gap-3 border-t border-line pt-4">
                <input
                  type="checkbox"
                  checked={gear}
                  onChange={(e) => setGear(e.target.checked)}
                  className="mt-0.5 size-5 shrink-0 accent-[#f1ed0e]"
                />
                <span className="text-sm">
                  {t(
                    'Понимаю: к началу урока я буду полностью экипирован(а)',
                    'I understand: I will be fully equipped when the lesson starts',
                  )}
                </span>
              </label>
              {tried && errors.gear && (
                <span role="alert" className="mt-2 block text-sm text-sun">
                  {errors.gear}
                </span>
              )}
            </div>

            <button
              type="submit"
              className={cn(
                'flex w-full items-center justify-between gap-4 px-6 py-5 text-ink transition hover:brightness-110',
                f.bg,
              )}
            >
              <span className="font-display flex items-center gap-3 text-left text-base font-extrabold uppercase italic sm:text-lg">
                <MessageCircle className="size-5 shrink-0" strokeWidth={2.5} />
                {t('Отправить в WhatsApp', 'Send via WhatsApp')}
              </span>
              {total === null ? (
                <span className="font-display text-base font-extrabold">{t('по запросу', 'on request')}</span>
              ) : (
                <Price value={total} className="font-display text-lg font-extrabold sm:text-xl" />
              )}
            </button>
            <p className="text-sm text-mute">
              {t('Или позвоните', 'Or call')}:{' '}
              <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="text-snow underline underline-offset-4">
                {PHONE}
              </a>{' '}
              · {t('Артур Ковалевский', 'Artur Kovalevskiy')}
            </p>
          </form>
        </Reveal>

        <Reveal delay={0.1} className="lg:sticky lg:top-24 lg:self-start">
          <motion.div
            ref={ticket}
            data-cover
            animate={{ backgroundColor: f.hex }}
            transition={{ duration: 0.4 }}
            className="relative overflow-hidden text-ink"
            aria-live="polite"
          >
            <div className="p-6 lg:p-8">
              <div className="flex items-start justify-between gap-4">
                <p className="eyebrow">
                  <span className="max-sm:hidden">Almaty Snowboard School · </span>
                  {t('заявка', 'request')}
                </p>
                <p className="eyebrow text-ink/55">{resortName}</p>
              </div>
              <p className="display mt-8 text-[clamp(2rem,3.4vw,3.25rem)]">{program.name}</p>
              <p className="mt-2 text-sm font-medium text-ink/70">
                {f.one} · {DISCIPLINE[discipline].lesson}
              </p>
            </div>

            <div className="relative border-t-2 border-dashed border-ink/30">
              <span className="absolute -left-3 -top-3 size-6 rounded-full bg-ink" />
              <span className="absolute -right-3 -top-3 size-6 rounded-full bg-ink" />
            </div>

            <dl className="divide-y divide-ink/15 px-6 py-4 lg:px-8">
              <Row label={t('Дата', 'Date')}>{prettyDate}</Row>
              {program.slots && <Row label={t('Время', 'Time')}>{slot || t('выберите время', 'choose a time')}</Row>}
              <Row label={t('Курорт', 'Resort')}>{resortName}</Row>
              <Row label={t('Длится', 'Length')}>{program.hours}</Row>
              <Row label={t('Состав', 'Group')}>
                {perPerson ? `${count} ${t('чел.', 'ppl')} · ${program.size}` : program.size}
              </Row>
              <Row label={t('Экипировка', 'Kit')}>{t('полная, к началу урока', 'full, by start time')}</Row>
            </dl>

            <AnimatePresence initial={false}>
              {done && (
                <motion.p
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="eyebrow mx-6 mb-5 overflow-hidden bg-ink text-snow lg:mx-8"
                >
                  <span className="flex items-center gap-2.5 px-4 py-3.5">
                    <Check className="size-4 shrink-0" strokeWidth={3} /> {t('Сообщение собрано в WhatsApp', 'Message ready in WhatsApp')}
                  </span>
                </motion.p>
              )}
            </AnimatePresence>

            <div className="flex items-end justify-between gap-4 px-6 pb-6 lg:px-8 lg:pb-8">
              <div
                aria-hidden
                className="h-12 w-32 opacity-80"
                style={{
                  background:
                    'repeating-linear-gradient(90deg,#000 0 2px,transparent 2px 5px,#000 5px 6px,transparent 6px 11px,#000 11px 14px,transparent 14px 16px)',
                }}
              />
              <p className="text-right">
                <span className="eyebrow block text-ink/55">{t('Итого', 'Total')}</span>
                {total === null ? (
                  <span className="font-display block text-2xl font-extrabold">{t('по запросу', 'on request')}</span>
                ) : (
                  <Price value={total} className="font-display block text-3xl font-extrabold sm:text-4xl" />
                )}
              </p>
            </div>
          </motion.div>

          <p className="mt-4 text-sm text-mute">
            {done
              ? t(
                  'Если WhatsApp не открылся, напишите нам сами: ',
                  'If WhatsApp did not open, message us directly: ',
                )
              : t(
                  'Ски-пасс и прокат снаряжения оплачиваются отдельно на курорте. ',
                  'Ski pass and equipment rental are paid separately at the resort. ',
                )}
            {done && (
              <a href={waLink(sent)} target="_blank" rel="noreferrer" className="text-snow underline underline-offset-4">
                WhatsApp {PHONE}
              </a>
            )}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
