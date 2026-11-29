# Pediatric CNS Microbiology Master

A pathology-first course on infections of the developing nervous system — from the CSF tube to the slide.

**Live:** https://pediatric-cns-microbiology-master.vercel.app

## What's inside

| | |
|---|---|
| **12 modules** | Foundations, CSF, bacterial, viral, congenital (TORCH and pseudo-TORCH), fungal, parasitic, TB and granulomas, abscess and devices, prion and mimics, lab methods, pitfalls |
| **7 tools** | CSF interpreter (age-specific limits, Bacterial Meningitis Score), stain bench (23 organisms × 14 stains), morphology atlas with spot-diagnosis drill, fungal ID key, congenital mapper, abscess timeline, pattern navigator |
| **Practice** | 156 vignette questions with a rationale for every option, 24 stepwise cases, 148 spaced-repetition flashcards |
| **Reference** | Sign-out framework with stain panels and report templates, 92-term glossary (inline tooltips in lessons), 186 references |

Every claim carries a citation. Journal references were checked against Europe PMC (authors, year, PMID, DOI); guidelines and surveillance data link to the issuing agency. Content was reviewed in November 2026.

The app works offline after the first visit (PWA), keeps progress only in the browser, and supports light/dark themes and a large-text mode.

## Development

Requires Node 22.12 or newer.

```bash
npm ci
npm run dev        # http://localhost:5173
npm run check      # type-check + lint + tests
npm run build      # production build to dist/
```

## Project layout

```
src/
  content/          all teaching content as typed data
    modules/        one file per module (sections → blocks), plus meta.ts
    questions/      question bank, one file per module
    cases.ts        stepwise cases
    glossary.ts     glossary (used by {{term}} tooltips and the glossary page)
    references*.ts  bibliography (references.generated.ts is generated)
    stains.ts       organisms, stains and stain reactions for the slide renderer
  figures/          SVG schematic histology and diagrams
  tools/            interactive tools and their pure logic (*.ts files are unit-tested)
  pages/            routes
  components/       layout, content renderer, quiz runner
```

Inline markup in content strings: `**bold**`, `*italic*`, `{{glossary term}}`, `[[label|/route#section]]`.

## Tests

`src/content/integrity.test.ts` fails the build if a citation key, glossary link, internal link, slide, answer key or tool reference is broken; `stats.test.ts` keeps the home-page counts honest and requires every reference to be cited. Tool logic (CSF interpretation, BMS, drill generation, rankings, spaced repetition) has unit tests.

## Deployment

Vercel builds with `npm run build` and serves `dist/`; `vercel.json` adds the SPA fallback, long-term caching for hashed assets and a strict Content-Security-Policy.

For education; it does not replace clinical judgment or local guidelines.
