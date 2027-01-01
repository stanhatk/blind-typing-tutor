# AI Agent Instructions for Blind Typing Tutor

## Project Overview

Touch typing tutor built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**. Supports 30 interface languages, 47 keyboard layouts, and 52 learning languages.

**Live**: https://blind-typing-tutor.wordmemo.net  
**Package manager**: yarn classic 1.22.22

## Commands

```bash
yarn dev          # Start Next.js dev server (port 3000)
yarn build        # Production build (also serves as typecheck)
yarn lint         # ESLint (flat config, eslint.config.js)
yarn deploy       # Deploy to Vercel, then submit the sitemap to IndexNow (Bing, Yandex)
yarn indexnow     # Submit the live sitemap's URLs to IndexNow (--dry-run to only count)
yarn test:e2e     # Playwright E2E tests
yarn test:e2e:ui  # Playwright interactive UI mode
```

**No separate typecheck command** — `yarn build` is the typecheck.

## Architecture

### Routing

Dynamic route: `/[interfaceLang]/[studyLang]/[learningMode]`

- `interfaceLang` — UI language (en, de, ar, ...)
- `studyLang` — language to practice typing (en, de, ar, ...)
- `learningMode` — `words`, `phrases`, or `custom`

Root `/` redirects to `/{browser-lang}/{browser-lang}/words`.

### Key files

| Path | Purpose |
|------|---------|
| `app/layout.tsx` | Root layout, dark mode flicker prevention, font loading |
| `app/page.tsx` | Root redirect (detects Accept-Language) |
| `app/[interfaceLang]/page.tsx` | Interface language homepage |
| `app/[interfaceLang]/[studyLang]/[learningMode]/page.tsx` | Main app route with `generateStaticParams` |
| `app/[interfaceLang]/[studyLang]/[learningMode]/AppContent.tsx` | Client component — the actual app |
| `app/[interfaceLang]/[studyLang]/[learningMode]/SEOContent.tsx` | SEO text per mode |
| `src/components/Game.tsx` | Core typing game component |
| `src/components/Keyboard.tsx` | Virtual keyboard display |
| `src/hooks/useAppSettings.ts` | All app state + localStorage + URL sync |
| `src/config/constants.ts` | Language/layout options, validation |
| `src/config/englishLessonsLink.ts` | A2Z Language (partner school) link below the keyboard; only for English practice in a non-English interface |
| `src/config/layouts/` | 47 keyboard layout definitions; new ones are converted from Microsoft KLC files with `scripts/klc-to-layout.cjs` |
| `src/translations/` | 30 language files + `types.ts` + `index.ts` |
| `src/words/` | Word lists per language, built by `scripts/build-word-lists.cjs`; `index.ts` loads one language on demand |
| `src/phrases/` | 100 everyday sentences per language for Phrases mode (ja/zh also have generated romanization tokens) |
| `src/utils/keyStrokes.ts` | Which keys type a character (dead keys, AltGr, Hangul jamo, tone keys); shared by the keyboard and tests |
| `src/utils/complexity.ts` | Words mode complexity: letters, short words, long words |
| `src/utils/progress.ts` | Daily goal: minutes today, days in a row, best speed (localStorage only) |
| `src/guides/index.ts` | "How to learn touch typing" guides (de, ru, en, uk, zh), one per interface language |
| `src/components/ReportDialog.tsx`, `app/api/report/route.ts` | Problem report form and the endpoint that forwards it to Telegram |
| `scripts/build-icons.cjs` | Builds the logo, favicons and app icons in `public/`; same drawing as `src/components/layout/Logo.tsx` |
| `src/types/keyboard.ts` | `KeyboardLayoutId`, `LanguageCode` types |

### State management

All local component state via React hooks. Settings persisted to `localStorage`. No external state library. The `useAppSettings` hook orchestrates everything, syncing state with URL via `router.replace()`.

### Styling

Tailwind CSS v4 via `@tailwindcss/postcss`. Dark mode uses class selector (`.dark`). RTL support built in. Styles live in `app/globals.css` (the canonical source).

## Gotchas

### Stale files — do not use

- **`README.md`** is outdated — references Vite, port 5173, `npm` commands. Trust `package.json` scripts.
- **`src/index.css`**, **`src/App.css`** — legacy Vite artifacts, not used by Next.js. Use `app/globals.css`.
- **`tailwind.config.js`** — references `./index.html` (Vite convention). Actual Tailwind config is via `@tailwindcss/postcss` in `postcss.config.js`.
- **`legacy_v1/`** — old webpack-based version, ignore entirely.

### Typing input focus

- The hidden typing input is at the top of the page. Always focus it with `focus({ preventScroll: true })` and never refocus it on blur: that scrolled the page to the top and swallowed clicks on links below the trainer.
- `TypingDisplay.tsx` catches character keys typed elsewhere. Its window listener must stay attached across renders (see the comment there).

### Problem reports

- Needs `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` (server only, never `NEXT_PUBLIC_`). Without them the endpoint answers 503 and the form offers GitHub Issues.
- Reports must never include practiced or custom text; the privacy page says so.

### Translation system

- Type-safe: `TranslationKeys` in `src/translations/types.ts` defines required keys.
- **30 translation files** must all implement every key — TypeScript enforces this at build.
- Each file in `src/translations/` exports a `translations` object.
- Also a `languageNames` record mapping every `LanguageCode` to its localized name.

### Adding new translation keys

1. Add key to `TranslationKeys` in `src/translations/types.ts`
2. Add to **all 30** files in `src/translations/`
3. Page-specific SEO titles/descriptions use `{lang}` placeholder (replaced with study language name at runtime)
4. Run `yarn build` to verify TypeScript catches missing keys

### Keyboard layouts

- Layout definitions in `src/config/layouts/{id}.ts`
- Type `KeyboardLayoutId` in `src/types/keyboard.ts` — must be updated for new layouts
- `POPULAR_LAYOUT_IDS` in `src/config/constants.ts` controls dropdown order
- Generated from Microsoft's Windows definitions (KLC files from kbdlayout.info) with `scripts/klc-to-layout.cjs`; only `ko-kr`, `zh-cn` and `ja-jp` are hand-written. Regenerate rather than hand-edit.
- Typing logic shared by the app and the tests: `getKeyHighlight` (`src/utils/keyStrokes.ts`), `getPracticeLayout`/`getKeyLayouts` (`src/utils/practiceLayout.ts`), `emulateKeyPress` (`src/utils/layoutEmulation.ts`), `scoreInput` (`src/utils/typedText.ts`), `composeHangul` (`src/utils/hangul.ts`)

### SEO

- Metadata generated in `src/utils/metadata.ts`
- Sitemap in `app/sitemap.ts` — generates all language/mode combos
- `SEOContent.tsx` has mode-specific visible text for search engines
- **Keyword targeting**: Same-language words pages (`/en/en/words`, `/ru/ru/words`) use `seoBlindTypingTitle`/`seoBlindTypingDescription`, which lead with what people in that market search for (e.g. "клавіатурний тренажер", "10-Finger-Schreiben üben", "タイピング練習"), not a literal translation of "blind typing". Phrases and custom on those languages keep the same keyword phrase and add the mode name so titles stay unique (Chinese phrases has its own `seoPracticePhrasesTitle`, aimed at 打字练习), and each mode uses its own meta description. Titles and descriptions that would otherwise match across interface languages get the interface language name appended. Cross-language pages use `seoTitleWords`/`seoTitlePhrases`/`seoTitleCustom` templates with `{lang}` placeholder. `/{lang}` permanently redirects to `/{lang}/{lang}/words`.

### Practice content

- `e2e/layouts.spec.ts` fails if any word or phrase of a language cannot be typed on its layouts (`getLayoutIdsForLanguage`), on duplicates, non-NFC entries, too few words/phrases, or short/long words that are not clearly different.
- Japanese/Chinese are typed as romaji/pinyin: readings come from `scripts/generate-readings.cjs` and are reviewed by hand.
- Word lists derived from FrequencyWords are CC BY-SA 4.0 (see README credits).

### E2E tests

- Playwright tests in `e2e/app.spec.ts`; `e2e/features.spec.ts` covers scrolling and focus, the report form and endpoint, and the daily goal
- Tests auto-start dev server via `webServer` config
- Firefox gets longer timeouts (30s vs 10s)
- Tests use `[data-testid="..."]` selectors
- Run specific browser: `npx playwright test --project=chromium`
- `e2e/keyboard-matrix.spec.ts` simulates following the highlighted keys for every keyboard × practice language × system layout (shown, practice, the language's own); it must report no problems
- `e2e/layouts.spec.ts` checks every word, phrase and letter is typeable and key ids are physical positions
- With a cold dev server, parallel Chromium runs can time out while pages compile; start `yarn dev` first

### Manual keyboard checklist (before a release)

Real input methods that tests cannot reproduce:
- Windows: German, Polish and Korean layouts installed; type a phrase following the highlighted keys
- macOS: Option-key accents, dead-key composition (´ then e), Korean and Japanese IMEs
- Any OS: Urdu or Ukrainian practice with no such layout installed (emulation)

### ESLint

- Flat config in `eslint.config.js`
- `no-console` is an error (only `console.warn` and `console.error` allowed)
- Ignores `dist` and `.next`

## Validation commands

After making changes, run:
```bash
yarn lint && yarn build
```
This covers both lint and typecheck. No unit test suite exists.
