import { ArrowRight, ListChecks } from 'lucide-react'
import { OFFERS, NODES, PLANS, ROADS, type MapNode } from '../content'
import { tr } from '../lang'
import { cx } from '../ui'

const LABEL_OFFSET: Record<MapNode['side'], { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' }> = {
  top: { dx: 0, dy: -18, anchor: 'middle' },
  bottom: { dx: 0, dy: 28, anchor: 'middle' },
  left: { dx: -16, dy: 5, anchor: 'end' },
  right: { dx: 16, dy: 5, anchor: 'start' },
}

/** Горы на схеме — значки-галочки вдоль хребтов */
const PEAKS = [
  [40, 486], [78, 498], [120, 482], [166, 500], [214, 486], [262, 500], [310, 488],
  [356, 502], [440, 500], [540, 498], [590, 482], [636, 500], [300, 470], [200, 468],
]

function Schema({ planId }: { planId: string }) {
  const plan = PLANS.find((p) => p.id === planId)!
  const order = (id: string) => plan.stops.indexOf(id)

  return (
    <svg
      viewBox="0 0 720 520"
      role="img"
      aria-label={tr('Схема маршрута из Алматы', 'Route map from Almaty')}
      className="block h-auto w-full rounded-[28px] bg-[#eef5ee]"
    >
      {/* Капшагайское водохранилище и горы — для ориентира */}
      <path d="M118 202c30-16 92-20 134-10-12 18-74 24-134 10Z" fill="#cfe6f3" />
      <text x="186" y="230" textAnchor="middle" className="fill-mute text-[11px] font-semibold">
        {tr('Капшагай', 'Kapshagay')}
      </text>
      <g fill="none" stroke="#b6c9c0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {PEAKS.map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y}l9-14 9 14`} />
        ))}
      </g>

      {/* Все дороги тонким пунктиром, выбранный маршрут — поверх и прорисовывается */}
      <g fill="none" stroke="#b9c8cf" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round">
        {Object.entries(ROADS).map(([key, d]) => (
          <path key={key} d={d} />
        ))}
      </g>
      <g key={planId} fill="none" stroke="var(--color-accent)" strokeWidth="5" strokeLinecap="round">
        {plan.roads.map((key, i) => (
          <path key={key} d={ROADS[key]} pathLength={1} className="route-line" style={{ animationDelay: `${i * 90}ms` }} />
        ))}
      </g>

      {NODES.filter((n) => !n.hidden).map((n) => {
        const home = n.id === 'almaty'
        const index = order(n.id)
        const active = home || index >= 0
        const label = LABEL_OFFSET[n.side]
        return (
          <g key={n.id}>
            {active ? (
              <>
                <circle cx={n.x} cy={n.y} r={home ? 11 : 12} fill={home ? '#12303d' : 'var(--color-accent)'} stroke="#fff" strokeWidth="3" />
                {!home && (
                  <text x={n.x} y={n.y + 4.5} textAnchor="middle" className="fill-white text-[13px] font-extrabold">
                    {index + 1}
                  </text>
                )}
              </>
            ) : (
              <circle cx={n.x} cy={n.y} r="5" fill="#fff" stroke="#9db3c0" strokeWidth="2" />
            )}
            <text
              x={n.x + label.dx}
              y={n.y + label.dy}
              textAnchor={label.anchor}
              className={cx(active ? 'fill-ink text-[14px] font-extrabold' : 'fill-mute text-[12px] font-semibold')}
              stroke="#eef5ee"
              strokeWidth="4"
              paintOrder="stroke"
            >
              {n.label}
            </text>
          </g>
        )
      })}

      <text x="24" y="34" className="fill-mute text-[11px] font-bold tracking-[0.14em] uppercase">
        {tr('Север ↑ · схема, дороги условные', 'North ↑ · schematic, roads approximate')}
      </text>
    </svg>
  )
}

/** Схема с выбранным маршрутом и краткая программа по дням; общая часть для списка туров и конструктора */
export function RouteView({
  planId,
  onPick,
  onOpen,
}: {
  planId: string
  onPick: (id: string) => void
  onOpen: (id: string) => void
}) {
  const plan = PLANS.find((p) => p.id === planId)!
  const offer = OFFERS.find((o) => o.id === planId)!

  return (
    <>
      {/* На телефоне схема шире экрана и листается вбок, иначе подписи не прочитать */}
      <div className="rail overflow-x-auto rounded-[28px]">
        <div className="min-w-[600px] sm:min-w-0">
          <Schema planId={planId} />
        </div>
      </div>
      <p className="mt-2 text-center text-xs font-semibold text-mute sm:hidden">{tr('Схему можно листать вбок', 'Swipe the map sideways')}</p>
      <div key={planId} className="mt-5 rounded-[28px] bg-accent-soft p-5 sm:p-6 lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-[22px] leading-snug font-extrabold tracking-[-0.01em] text-ink">
            {offer.title} <span className="text-accent">· {offer.badge}</span>
          </h3>
          <div className="grid w-full grid-cols-1 gap-2 sm:flex sm:w-auto sm:items-center">
            <button
              type="button"
              onClick={() => onPick(planId)}
              className="inline-flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-accent px-5 text-[15px] font-bold whitespace-nowrap text-white transition-colors hover:bg-leaf-deep"
            >
              {tr('Узнать стоимость', 'Get a price')}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onOpen(planId)}
              className="inline-flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-white px-5 text-[15px] font-bold whitespace-nowrap text-ink hover:text-link"
            >
              <ListChecks size={16} aria-hidden="true" />
              {tr('Вся программа', 'Full program')}
            </button>
          </div>
        </div>

        <div
          className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-[repeat(var(--days),minmax(0,1fr))]"
          style={{ '--days': plan.days.length } as React.CSSProperties}
        >
          {plan.days.map((day, d) => (
            <div key={d}>
              {plan.days.length > 1 && (
                <p className="mb-3 text-sm font-extrabold tracking-[0.14em] text-accent uppercase">{tr('День', 'Day')} {d + 1}</p>
              )}
              <ol className="space-y-2.5">
                {day.items.map(([time, text]) => (
                  <li key={time + text} className="flex gap-3 text-[15px] leading-snug text-ink">
                    <span className="w-11 shrink-0 font-extrabold tabular-nums text-ink">{time || '·'}</span>
                    <span className="text-body">{text}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
