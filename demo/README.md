# Demos (GitHub Pages only)

`demo/school-app/` — the school site on the hackathon-winner design (React + Vite, ported from the winner's repo): real prices from the school price list, real FAQ (`content/faq.json`), only the school's own photos and video, RU at `/hybrid/` and EN at `/hybrid/en/`. Booking form (ski/snowboard, resort, programme, date, people) opens WhatsApp with a prefilled message; equipment rule and "what to wear" checklist from the owner.

- Published only on GitHub Pages: https://adirov.github.io/ski-school/hybrid/ (`noindex`). The hoster.kz build does not include it.
- Build: `cd demo/school-app && npm ci && npm run build` (`BASE` env sets the base path, default `/ski-school/hybrid/`). The Pages job in `.github/workflows/deploy.yml` builds it and copies `dist` to `out/hybrid`.
- Commits that only touch demos should include `[demo-only]` in the message so the snow-school.kz deploy job is skipped.
