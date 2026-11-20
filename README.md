# r-hag.ai

Personal site of Hagai Rettig, built with [Astro](https://astro.build) and deployed to GitHub Pages from `main`.

- `/` English, `/he/` Hebrew. Both are fully static; the language switch is a link.
- All copy lives in `src/i18n/ui.ts` (interface strings) and `src/data/` (projects, experience, contact).
- Design tokens (colors, fonts, spacing, light/dark) are in `src/styles/global.css`.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview
```

Requires Node 22.12 or newer.

## Tzufim workshop questionnaire

- `/tzufim/` – Hebrew needs questionnaire for the AI-agents workshop (multi-step, draft auto-saved).
- `/tzufim/results/` – private results dashboard (key-protected; `?demo` shows sample data).
- Questions live in `src/data/tzufim-survey.ts`; both pages are generated from it.
- Answers go to a Google Sheet through `tools/tzufim-apps-script.gs` (setup steps at the top of that file).
  Paste the deployed web-app URL into `SURVEY_ENDPOINT`. Both pages are `noindex` and left out of the sitemap.
