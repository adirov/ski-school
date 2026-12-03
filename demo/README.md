# Design demos (GitHub Pages only)

`demo/hybrid/` — one-page hybrid landing: the school's brand and real content (prices from `content/prices.json`, FAQ, photos, hero video, phone) combined with layout ideas from the hackathon entries (big headline with ski/snowboard switch, two format cards, 3-question picker, filterable programs, "ask the instructor", booking form with a live lesson pass).

- Published only on GitHub Pages: https://adirov.github.io/ski-school/hybrid/ (`noindex`). The hoster.kz build does not include it.
- Uses the Pages build's own files via relative paths (`../images/<name>-<w>w.webp`, `../video/`, `../brand/`).
- Prices and FAQ answers are copied into the page's script: if `content/prices.json` changes, update the `P` array too.
- To change only the demo without rebuilding snow-school.kz, put `[demo-only]` in the commit (squash) message.
