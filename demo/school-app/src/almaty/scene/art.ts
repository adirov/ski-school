// Рисунок декорации: четыре локации агентства слоями, от дальнего плана к ближнему.
// Стиль — «взрослый»: силуэты строятся шумом (естественные хребты, обрывы, кромка леса),
// у каждого слоя градиент с дымкой, приглушённые природные цвета, никаких мультяшных деталей.
//
// Каждая локация — <g class="scn-set">, внутри слои <g class="scn-l">:
// data-d — глубина (0 дальний … 4 передний), data-top — верх слоя, чтобы знать, на сколько его опускать.

const W = 1440
const BOTTOM = 780
/** Запас по бокам: слои шире кадра, чтобы при боковом наплыве не показывался обрезанный край */
const PAD = 480

type Profile = (x: number) => number
type Stops = Array<[number, string]>

/** Одинаковая «случайность» при каждой загрузке */
function rng(seed: number) {
  let s = (seed * 9301 + 49297) % 2147483647
  const next = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
  next()
  next()
  return next
}

/** Плавный шум 0…1: случайные значения в узлах, между ними косинусная интерполяция */
function noise(seed: number) {
  const r = rng(seed)
  const lattice = Array.from({ length: 97 }, () => r())
  return (x: number) => {
    const i = Math.floor(x)
    const a = lattice[((i % 97) + 97) % 97]
    const b = lattice[(((i + 1) % 97) + 97) % 97]
    const t = (1 - Math.cos((x - i) * Math.PI)) / 2
    return a + (b - a) * t
  }
}

/** Острые альпийские вершины */
function peaks(seed: number, base: number, amp: number, freq: number): Profile {
  const a = noise(seed)
  const b = noise(seed + 101)
  const c = noise(seed + 211)
  const ridged = (v: number) => 1 - Math.abs(2 * v - 1)
  return (x) => {
    const u = x / W
    return base - amp * (ridged(a(u * freq)) * 0.6 + ridged(b(u * freq * 2.3 + 5)) * 0.27 + c(u * freq * 7 + 9) * 0.13)
  }
}

/** Пологие холмы */
function hills(seed: number, base: number, amp: number, freq: number): Profile {
  const a = noise(seed)
  const b = noise(seed + 101)
  return (x) => {
    const u = x / W
    return base - amp * (a(u * freq) * 0.72 + b(u * freq * 2.2 + 3) * 0.28)
  }
}

/** Столовые горы и «замки» каньона: высота идёт ступенями, между ними обрывы */
function mesa(seed: number, base: number, amp: number, freq: number, levels: number): Profile {
  const a = noise(seed)
  const b = noise(seed + 101)
  const c = noise(seed + 211)
  return (x) => {
    const u = x / W
    const raw = a(u * freq) * 0.7 + b(u * freq * 2.6 + 4) * 0.3
    return base - (amp * Math.round(raw * levels)) / levels - (c(u * 60) - 0.5) * 5
  }
}

/** Прижимает профиль к floor в середине экрана: по бокам высоко, в центре открытый вид */
function valley(p: Profile, floor: number, power = 1.3, min = 0.12): Profile {
  return (x) => {
    const e = min + (1 - min) * Math.min(1.15, Math.abs((2 * x) / W - 1)) ** power
    return floor - (floor - p(x)) * e
  }
}

function outline(p: Profile, n = 220) {
  let d = `M${-PAD} ${BOTTOM}`
  let top = Infinity
  const steps = Math.round((n * (W + 2 * PAD)) / W)
  for (let i = 0; i <= steps; i++) {
    const x = -PAD + (i / steps) * (W + 2 * PAD)
    const y = p(x)
    top = Math.min(top, y)
    d += `L${x.toFixed(0)} ${y.toFixed(1)}`
  }
  return { d: `${d}L${W + PAD} ${BOTTOM}Z`, top }
}

/** Склон с лесом одним силуэтом: по профилю идут ели разной высоты */
function forest(p: Profile, seed: number, gap: number, hMin: number, hMax: number) {
  const r = rng(seed)
  let d = `M${-PAD} ${BOTTOM}L${-PAD} ${p(-PAD).toFixed(1)}`
  let top = Infinity
  for (let x = -PAD; x < W + PAD; x += gap * (0.55 + r() * 0.9)) {
    const h = hMin + r() * (hMax - hMin)
    const w = h * 0.3
    const y = p(x)
    top = Math.min(top, y - h)
    d += `L${(x - w).toFixed(1)} ${y.toFixed(1)}L${x.toFixed(1)} ${(y - h).toFixed(1)}L${(x + w).toFixed(1)} ${y.toFixed(1)}`
  }
  return { d: `${d}L${W + PAD} ${p(W + PAD).toFixed(1)}L${W + PAD} ${BOTTOM}Z`, top }
}

/** Тянь-шаньская ель крупным планом: узкая, с ярусами ветвей */
function spruce(x: number, y: number, h: number, r: () => number) {
  const tiers = Math.max(6, Math.round(h / 15))
  const half = h * 0.15
  const tuck = h * 0.022
  let left = ''
  let right = ''
  for (let k = 1; k <= tiers; k++) {
    const ty = y - h + h * 0.95 * (k / tiers)
    const lw = half * (k / tiers) ** 0.8 * (0.75 + r() * 0.5)
    const rw = half * (k / tiers) ** 0.8 * (0.75 + r() * 0.5)
    left += `L${(x - lw).toFixed(1)} ${ty.toFixed(1)}L${(x - lw * 0.4).toFixed(1)} ${(ty - tuck).toFixed(1)}`
    right = `L${(x + rw).toFixed(1)} ${ty.toFixed(1)}L${(x + rw * 0.4).toFixed(1)} ${(ty - tuck).toFixed(1)}` + right
  }
  return `M${x} ${(y - h).toFixed(1)}${left}L${x - 2} ${(y + 6).toFixed(1)}L${x + 2} ${(y + 6).toFixed(1)}${right}Z`
}

const defs: string[] = []

/** Вертикальный градиент в координатах сцены: по нему на вершинах лежит снег, а в низинах дымка */
function grad(y0: number, y1: number, stops: Stops) {
  const id = `scn-g${defs.length}`
  defs.push(
    `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y0.toFixed(0)}" x2="0" y2="${y1.toFixed(0)}">${stops
      .map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`)
      .join('')}</linearGradient>`,
  )
  return `url(#${id})`
}

const layer = (d: number, top: number, body: string) =>
  `<g class="scn-l" data-d="${d}" data-top="${top.toFixed(0)}">${body}</g>`

/** Слой-силуэт с градиентом; extra — что нарисовать поверх ({d} подставит тот же контур) */
function ridge(depth: number, shape: { d: string; top: number }, fall: number, stops: Stops, extra = '') {
  const fill = grad(shape.top, shape.top + fall, stops)
  return layer(depth, shape.top, `<path d="${shape.d}" fill="${fill}"/>${extra.replaceAll('{d}', shape.d)}`)
}

function trees(list: Array<[number, number, number]>, seed: number, fill: string) {
  const r = rng(seed)
  return list.map(([x, y, h]) => `<path d="${spruce(x, y, h, r)}" fill="${fill}"/>`).join('')
}

/** Россыпь точек под профилем (маки в степи) */
function speckle(p: Profile, seed: number, count: number, depth: number, r0: number, r1: number, colors: string[]) {
  const r = rng(seed)
  let out = ''
  for (let i = 0; i < count; i++) {
    const x = -PAD + r() * (W + 2 * PAD)
    const y = p(x) + 5 + r() * depth
    out += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(r0 + r() * (r1 - r0)).toFixed(1)}" fill="${colors[i % colors.length]}"/>`
  }
  return out
}

/* ---------- Лето: горное озеро (Кольсай и Каинды) ---------- */
function lake() {
  const shore = valley(hills(22, 520, 90, 3), 628, 1.5, 0)
  const ground = hills(31, 652, 30, 2)
  return [
    ridge(0, outline(peaks(3, 430, 215, 5)), 330, [[0, '#ffffff'], [0.2, '#e6edf3'], [0.4, '#8ea6bb'], [0.75, '#a9bfcd'], [1, '#cddbe2']]),
    ridge(1, outline(peaks(9, 455, 130, 7)), 260, [[0, '#5f8494'], [0.55, '#86a7ae'], [1, '#b3cbcd']]),
    ridge(2, forest(hills(14, 478, 70, 3), 5, 9, 9, 22), 200, [[0, '#33604f'], [0.5, '#4f7f68'], [1, '#7ba48c']]),
    // Озеро: у дальнего берега отражается лес, из воды торчат затонувшие стволы Каинды
    layer(
      2,
      512,
      `<path d="M150 560c210-40 520-52 740-46 180 4 330 20 420 46-180 52-500 70-720 64-180-4-350-24-440-64Z" fill="${grad(512, 626, [[0, '#2a6268'], [0.22, '#3b97a0'], [0.55, '#5bbcc0'], [1, '#2f8894']])}"/>
       <path d="M380 572h230M660 596h190M470 606h130M960 566h170" stroke="#fff" stroke-opacity="0.2" stroke-width="2.5" stroke-linecap="round"/>
       <path d="M842 574v-34M866 580v-46M888 570v-28M912 584v-52M938 574v-36M962 580v-42M988 570v-26" stroke="#b9b3a8" stroke-width="2.5" stroke-linecap="round"/>
       <path d="M842 576v14M866 582v18M888 572v12M912 586v20M938 576v14M962 582v16M988 572v10" stroke="#e9f3f2" stroke-opacity="0.3" stroke-width="2.5" stroke-linecap="round"/>`,
    ),
    ridge(3, forest(shore, 8, 13, 22, 48), 170, [[0, '#1f4435'], [0.6, '#2c5a46'], [1, '#356851']]),
    layer(
      4,
      430,
      `<path d="${outline(ground, 60).d}" fill="#132a20"/>${trees(
        [[36, 668, 236], [104, 660, 176], [168, 664, 132], [236, 668, 96], [1206, 668, 104], [1272, 664, 150], [1338, 660, 204], [1410, 668, 244]],
        41,
        '#16332a',
      )}`,
    ),
  ].join('')
}

/* ---------- Осень: Чарынский каньон, Долина замков ---------- */
function canyon() {
  const rock = `<path d="{d}" fill="url(#scn-strata)"/>`
  const floor = hills(4, 600, 22, 2)
  return [
    ridge(0, outline(mesa(5, 410, 96, 3, 4), 260), 240, [[0, '#e6c6ad'], [1, '#f2e2d2']]),
    ridge(1, outline(valley(mesa(12, 470, 170, 4, 6), 486, 0.8, 0.3), 260), 300, [[0, '#dea074'], [0.5, '#c97f52'], [1, '#d9a98a']], rock),
    ridge(2, outline(valley(mesa(21, 560, 322, 15, 8), 566, 0.9, 0.2), 300), 360, [[0, '#d2814c'], [0.45, '#b4612f'], [1, '#93472a']], rock),
    // Дно каньона: река Чарын и ясеневая роща по берегам
    layer(
      3,
      574,
      `<path d="${outline(floor, 60).d}" fill="${grad(580, 680, [[0, '#8a4a28'], [1, '#6b351c']])}"/>
       <path d="M716 584c60 2 76 12 46 24-46 18-132 28-222 62h120c40-24 110-36 140-58 26-18-10-30-76-32Z" fill="${grad(584, 664, [[0, '#8fbdb6'], [1, '#4f8f8c']])}"/>`,
    ),
    ridge(4, outline(valley(mesa(40, 660, 150, 3, 3), 672, 1.6, 0.04), 200), 200, [[0, '#5a2a17'], [1, '#3f1c0f']]),
  ].join('')
}

/* ---------- Зима: Шымбулак, склон и подъёмник ---------- */
function ski() {
  const run = hills(2, 560, 50, 1.3)
  const slope: Profile = (x) => run(x) - 86 * (1 - x / W)
  const bank = hills(33, 648, 30, 2)

  // Трос идёт вдоль склона снизу справа к вершине слева
  const ax = 1120
  const ay = 660
  const bx = 250
  const by = slope(250) + 14
  const cable = (x: number) => ay + ((by - ay) * (x - ax)) / (bx - ax)
  const towers = [420, 640, 860]
    .map((x) => {
      const y = cable(x)
      return `M${x} ${y.toFixed(1)}v40M${x - 9} ${(y + 1).toFixed(1)}h18`
    })
    .join('')
  const stepX = (bx - ax) / 6
  const stepY = (by - ay) / 6
  const chairs = Array.from({ length: 6 }, (_, i) => {
    const x = ax + stepX * i
    return `<g transform="translate(${x.toFixed(1)} ${cable(x).toFixed(1)})"><g class="scn-chair"><path d="M0 0v12M-6 12h12v5h-12Z" stroke="#51667a" stroke-width="1.6" fill="#51667a"/></g></g>`
  }).join('')

  return [
    ridge(0, outline(peaks(7, 436, 216, 5)), 320, [[0, '#ffffff'], [0.3, '#eef3f8'], [0.55, '#b3c5d8'], [1, '#dde6ef']]),
    ridge(1, outline(peaks(15, 472, 124, 6)), 240, [[0, '#f8fbfd'], [0.5, '#c5d4e4'], [1, '#e6edf4']]),
    // Заснеженный лес: верхушки тёмные, ниже всё уходит в снег
    ridge(2, forest(hills(23, 508, 60, 2.5), 6, 10, 12, 26), 110, [[0, '#55747a'], [0.35, '#9db3bd'], [1, '#eaf0f6']]),
    layer(
      3,
      430,
      `<path d="${outline(slope, 80).d}" fill="${grad(440, 660, [[0, '#ffffff'], [1, '#dde7f1']])}"/>
       <path d="M250 ${(slope(250) + 6).toFixed(0)}c160 40 330 96 470 138 130 38 250 58 400 70l-150 28c-130-18-270-52-390-92-130-44-260-90-360-124Z" fill="#cfdceb" fill-opacity="0.55"/>
       <g style="--scn-dx:${stepX.toFixed(1)}px;--scn-dy:${stepY.toFixed(1)}px">
         <path d="M${ax} ${ay}L${bx} ${by.toFixed(1)}" stroke="#51667a" stroke-width="1.6"/>
         <path d="${towers}" stroke="#51667a" stroke-width="3.5" stroke-linecap="round"/>
         ${chairs}
       </g>
       ${trees(
         [[40, slope(40) + 4, 96], [92, slope(92) + 4, 124], [150, slope(150) + 4, 84], [1250, slope(1250) + 4, 88], [1306, slope(1306) + 4, 118], [1368, slope(1368) + 4, 96], [1420, slope(1420) + 4, 132]],
         52,
         'url(#scn-firsnow)',
       )}`,
    ),
    layer(
      4,
      440,
      `<path d="${outline(bank, 60).d}" fill="${grad(620, 700, [[0, '#ffffff'], [1, '#e3ebf4']])}"/>${trees(
        [[30, 672, 226], [1408, 672, 214]],
        63,
        'url(#scn-firsnow)',
      )}`,
    ),
  ].join('')
}

/* ---------- Весна: Алтын-Эмель — маки в степи, Поющий бархан и горы Актау ---------- */
function steppe() {
  const aktauBase = hills(13, 470, 120, 5)
  // Цветные горы стоят слева и сходят на нет к середине, справа — бархан
  const aktau: Profile = (x) => {
    const fade = Math.min(1, Math.max(0, 1 - (x / W - 0.34) / 0.2))
    return 498 - (498 - aktauBase(x) + 26) * fade
  }
  const back = hills(19, 502, 22, 2)
  const mid = hills(27, 552, 24, 2.4)
  const fore = hills(35, 608, 20, 2)
  const hillsShape = outline(aktau, 160)

  return [
    ridge(0, outline(peaks(6, 424, 124, 6)), 220, [[0, '#ffffff'], [0.35, '#dfe8ef'], [0.6, '#9cb6ca'], [1, '#cddce1']]),
    layer(
      1,
      286,
      `<path d="M740 492c150-104 290-190 400-206 84 14 196 98 300 150l480 200v144H740Z" fill="${grad(286, 500, [[0, '#f0d7a6'], [1, '#e0bf86']])}"/>
       <path d="M1140 286c-44 60-130 150-200 206v50H740v-50c150-104 290-190 400-206Z" fill="${grad(286, 500, [[0, '#d2ad74'], [1, '#bf9760']])}"/>
       <path d="${hillsShape.d}" fill="${grad(hillsShape.top, 500, [[0, '#cf7558'], [1, '#b85f47']])}"/>
       <path d="${hillsShape.d}" fill="url(#scn-aktau)"/>`,
    ),
    ridge(2, outline(back, 60), 120, [[0, '#a5c487'], [1, '#8db673']]),
    ridge(3, outline(mid, 60), 120, [[0, '#7fae63'], [1, '#69994f']], speckle(mid, 11, 320, 44, 0.9, 2, ['#d8382b', '#c22e23', '#e04a35'])),
    ridge(
      4,
      outline(fore, 60),
      120,
      [[0, '#4f8a3d'], [1, '#3c6f2f']],
      speckle(fore, 23, 250, 30, 1.8, 3.8, ['#d8382b', '#b92a20', '#e04a35']) + speckle(fore, 5, 24, 30, 1.8, 2.8, ['#f2c230']),
    ),
  ].join('')
}

function build() {
  defs.length = 0
  const sets = [lake(), canyon(), ski(), steppe()]
  return `
<div class="scn-sky"></div>
<div class="scn-sun"></div>
<div class="scn-cloud" style="left:6%;top:16vh;width:26vw"></div>
<div class="scn-cloud" style="left:44%;top:8vh;width:34vw;animation-duration:120s"></div>
<div class="scn-cloud" style="left:66%;top:26vh;width:22vw;animation-duration:70s"></div>
<svg class="scn-land" viewBox="0 0 ${W} 640" preserveAspectRatio="xMidYMax slice">
  <defs>
    ${defs.join('')}
    <linearGradient id="scn-firsnow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f4f8fb"/><stop offset="0.3" stop-color="#8fa7ab"/><stop offset="1" stop-color="#22423d"/>
    </linearGradient>
    <pattern id="scn-strata" width="${W}" height="71" patternUnits="userSpaceOnUse">
      <rect y="7" width="${W}" height="2" fill="#6b2f17" fill-opacity="0.13"/><rect y="22" width="${W}" height="9" fill="#fff1dc" fill-opacity="0.07"/>
      <rect y="41" width="${W}" height="1.5" fill="#6b2f17" fill-opacity="0.16"/><rect y="55" width="${W}" height="6" fill="#6b2f17" fill-opacity="0.06"/>
    </pattern>
    <pattern id="scn-aktau" width="${W}" height="83" patternUnits="userSpaceOnUse">
      <rect y="6" width="${W}" height="5" fill="#f3e6d6" fill-opacity="0.5"/><rect y="19" width="${W}" height="2.5" fill="#e0b672" fill-opacity="0.5"/>
      <rect y="34" width="${W}" height="9" fill="#f3e6d6" fill-opacity="0.38"/><rect y="52" width="${W}" height="3" fill="#8f3f30" fill-opacity="0.28"/>
      <rect y="66" width="${W}" height="6" fill="#e0b672" fill-opacity="0.32"/>
    </pattern>
  </defs>
  ${sets.map((body, i) => `<g class="scn-set" data-set="${i}">${body}</g>`).join('')}
</svg>
<div class="scn-bits"></div>`
}

export const SCENE_MARKUP = build()
