import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { OFFERS, PHONE, PHONE_HREF, people, waLink } from '../content'
import { EN, tr } from '../lang'
import { Container, Eyebrow, Heading, Reveal, WhatsAppIcon } from '../ui'

const MAX_PEOPLE = 50
const field =
  'h-13 w-full rounded-2xl bg-white px-4 text-[16px] font-semibold text-ink shadow-[inset_0_0_0_1px_var(--color-line)] outline-none transition-shadow focus:shadow-[inset_0_0_0_2px_var(--color-accent)]'
const label = 'mb-2 block text-sm font-bold text-ink'

function today() {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

function niceDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString(EN ? 'en-GB' : 'ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
}

/** Сообщение собирается из ответов гостя — так агентство и продаёт: «напишите даты, сколько вас и куда» */
function buildMessage(pick: string, date: string, count: number, name: string, note: string) {
  const offer = OFFERS.find((o) => o.id === pick)
  const where = offer
    ? EN
      ? `Hello! I would like to go on: ${offer.title}${offer.group ? ` (${offer.badge})` : ''}.`
      : `Здравствуйте! Хочу поехать: ${offer.title}${offer.group ? ` (${offer.badge})` : ''}.`
    : tr('Здравствуйте! Помогите подобрать тур из Алматы.', 'Hello! Please help me choose a tour from Almaty.')
  return [
    where,
    `${tr('Дата', 'Date')}: ${date ? niceDate(date) : tr('пока не определились', 'not decided yet')}`,
    `${tr('Нас', 'Group')}: ${people(count)}`,
    name.trim() && (EN ? `My name is ${name.trim()}.` : `Меня зовут ${name.trim()}.`),
    note.trim() && `${tr('Пожелания', 'Wishes')}: ${note.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')
}

export function Request({ pick, onPick }: { pick: string; onPick: (id: string) => void }) {
  const [date, setDate] = useState('')
  const [count, setCount] = useState(2)
  const [name, setName] = useState('')
  const [note, setNote] = useState('')
  const message = buildMessage(pick, date, count, name, note)

  return (
    <section id="request">
      <Container>
        <div className="grid gap-10 rounded-[36px] bg-accent-soft p-6 shadow-[0_30px_60px_-34px_rgb(18_48_61/0.55)] sm:p-10 lg:grid-cols-[1fr_400px] lg:gap-14 lg:p-14">
          <Reveal>
            <Eyebrow>{tr('Заявка', 'Request')}</Eyebrow>
            <Heading className="mt-3">{tr('Три ответа — и сообщение готово', 'Three answers and your message is ready')}</Heading>
            <p className="mt-4 max-w-[34rem] text-lg leading-relaxed text-body">
              {tr('Цен на сайте нет: каждый тур считаем под вашу группу. Ответьте на три вопроса — сообщение для WhatsApp соберётся само, а мы пришлём стоимость.', 'There are no prices on the site: every tour is priced for your group. Answer three questions — the WhatsApp message writes itself, and we will send you the price.')}
            </p>

            <form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
              <div className="sm:col-span-2">
                <label htmlFor="rq-route" className={label}>
                  {tr('Куда хотите поехать', 'Where would you like to go')}
                </label>
                <select id="rq-route" value={pick} onChange={(e) => onPick(e.target.value)} className={field}>
                  <option value="">{tr('Пока не знаю — посоветуйте', 'Not sure yet — please advise')}</option>
                  <optgroup label={tr('Летом', 'Summer')}>
                    {OFFERS.filter((o) => o.season === 'summer').map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.title} · {o.badge}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label={tr('Зимой', 'Winter')}>
                    {OFFERS.filter((o) => o.season === 'winter').map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.title}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div>
                <label htmlFor="rq-date" className={label}>
                  {tr('Когда', 'When')}
                </label>
                <input
                  id="rq-date"
                  type="date"
                  min={today()}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={field}
                />
              </div>

              <div>
                <span id="rq-count-label" className={label}>
                  {tr('Сколько вас', 'How many of you')}
                </span>
                <div
                  role="group"
                  aria-labelledby="rq-count-label"
                  className="flex h-13 items-center justify-between rounded-2xl bg-white px-2 shadow-[inset_0_0_0_1px_var(--color-line)]"
                >
                  <button
                    type="button"
                    aria-label={tr('Меньше', 'Fewer')}
                    disabled={count <= 1}
                    onClick={() => setCount((c) => Math.max(1, c - 1))}
                    className="flex size-10 cursor-pointer items-center justify-center rounded-xl text-ink transition-colors hover:bg-accent-soft disabled:cursor-default disabled:opacity-30"
                  >
                    <Minus size={18} aria-hidden="true" />
                  </button>
                  <output aria-live="polite" className="text-[16px] font-bold text-ink">
                    {people(count)}
                  </output>
                  <button
                    type="button"
                    aria-label={tr('Больше', 'More')}
                    disabled={count >= MAX_PEOPLE}
                    onClick={() => setCount((c) => Math.min(MAX_PEOPLE, c + 1))}
                    className="flex size-10 cursor-pointer items-center justify-center rounded-xl text-ink transition-colors hover:bg-accent-soft disabled:cursor-default disabled:opacity-30"
                  >
                    <Plus size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="rq-name" className={label}>
                  {tr('Ваше имя', 'Your name')} <span className="font-semibold text-mute">{tr('— по желанию', '— optional')}</span>
                </label>
                <input
                  id="rq-name"
                  type="text"
                  autoComplete="given-name"
                  maxLength={40}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={field}
                />
              </div>

              <div>
                <label htmlFor="rq-note" className={label}>
                  {tr('Пожелания', 'Wishes')} <span className="font-semibold text-mute">{tr('— по желанию', '— optional')}</span>
                </label>
                <input
                  id="rq-note"
                  type="text"
                  maxLength={160}
                  placeholder={tr('Например, с нами дети', 'For example, travelling with kids')}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className={`${field} placeholder:font-normal placeholder:text-mute`}
                />
              </div>
            </form>
          </Reveal>

          <Reveal delay={100} className="flex flex-col">
            <div className="flex flex-1 flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_24px_48px_-28px_rgb(18_48_61/0.55)]">
              <div className="flex items-center gap-3 border-b border-line px-5 py-4">
                <span className="flex size-10 items-center justify-center rounded-full bg-leaf text-white">
                  <WhatsAppIcon />
                </span>
                <span>
                  <span className="block text-[15px] leading-tight font-extrabold text-ink">Kazakhstan Travel</span>
                  <span className="block text-sm text-mute">{PHONE}</span>
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-end bg-[#efe9df] p-5">
                <p
                  aria-live="polite"
                  className="ml-auto max-w-[92%] rounded-2xl rounded-br-md bg-[#dcf8c6] px-4 py-3 text-[15px] leading-relaxed whitespace-pre-line text-ink shadow-[0_1px_1px_rgb(0_0_0/0.12)]"
                >
                  {message}
                </p>
              </div>
              <div className="p-5">
                <a
                  href={waLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-14 items-center justify-center gap-2.5 rounded-full bg-leaf text-[17px] font-bold text-white transition-[background-color,transform] duration-200 hover:bg-leaf-deep active:scale-[0.98]"
                >
                  <WhatsAppIcon />
                  {tr('Отправить в WhatsApp', 'Send on WhatsApp')}
                </a>
                <p className="mt-3 text-center text-sm text-body">
                  {tr('или позвоните:', 'or call:')}{' '}
                  <a href={PHONE_HREF} className="font-bold whitespace-nowrap text-link hover:underline">
                    {PHONE}
                  </a>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
