# MindScroll

A mobile-first, bilingual (Hebrew / English) learning feed. MindScroll turns a few minutes of scrolling into a calm vertical feed of short, carefully written reading cards about power, psychology, philosophy, history, science, literature and more.

Everything runs in the browser: there is **no backend, no account, no analytics and no network calls for content**. Preferences, saved items and progress are stored in `localStorage` on the device.

**Live app:** https://tamers2004.github.io/MindScroll/

---

## Features

- **Horizontal reading feed** — vertical touch scrolling, mouse wheel and trackpad scrolling stay inside the current card so long cards can be read to the end without the feed jumping. Move between cards with a horizontal swipe (right-to-left = next card, left-to-right = previous card), horizontal arrow keys, or the visible previous/next buttons on desktop. Each card includes:
  - an estimated reading time and difficulty badge;
  - an original explanation, with public-domain passages where relevant;
  - an expandable **Continue reading** deep-dive;
  - a key takeaway, a reflection prompt and an optional quick-check quiz;
  - a source note and a link to the related book.
- **Action rail** — Save, Mark as learned, More like this, Less like this.
- **Deterministic local recommendations** — a small rule-based ranker (`src/lib/recommendations.ts`) that prefers followed genres, the chosen reading depth, uncompleted cards and feedback tags, avoids repeating the same book/genre back-to-back and uses a gentle daily tie-breaker. No AI service or API is involved.
- **For You / Following feeds** — Following shows only cards from genres you follow.
- **Discover** — instant local search across books, genres and reading cards; genre tiles with follow toggles; popular books; authors; catalogue-derived trending themes; recently added items.
- **Genre pages and book pages** — genre overviews with books and cards; book pages with a designed CSS cover, description, "why it matters", themes, per-language reading progress, related cards and related books. Opening a card from anywhere pins that card as the first item in the feed, even when it belongs to the other language.
- **Library** — saved cards, saved books, completed cards and reading history, with genre and language filters. Each card is rendered in its own language and reading direction.
- **Progress dashboard** — daily goal ring, streak, totals, a last-7-days bar chart, followed genres and recently saved cards.
- **Onboarding** — five short steps: welcome + privacy, language, interests (at least three genres), daily goal, reading depth.
- **Profile & Settings** — light / dark / system theme, instant interface language switch, daily goal, reading depth, followed genres, export local data as JSON, restart onboarding without losing progress, and reset with confirmation.
- **Hebrew and English** — complete UI translations, bundled fonts with Hebrew + Latin coverage (Frank Ruhl Libre for display, Heebo for body text), automatic `dir="rtl"` for Hebrew via logical CSS properties. Card content always keeps its own `lang` / `dir`.
- **Accessibility** — semantic landmarks, skip link, visible focus styles, `aria-pressed` / `aria-expanded` states, 44px touch targets, labelled dialogs with Escape and backdrop close, live-region toasts and `prefers-reduced-motion` support.

---

## Tech stack

- [React 18](https://react.dev/) + TypeScript (strict)
- [Vite 6](https://vite.dev/)
- [Tailwind CSS 3.4](https://tailwindcss.com/) with CSS-variable theme colors for light and dark modes
- [React Router 6](https://reactrouter.com/) using `HashRouter` (safe refresh on GitHub Pages)
- [lucide-react](https://lucide.dev/) icons
- Local fonts via `@fontsource/frank-ruhl-libre` and `@fontsource/heebo`

No UI kit, state library or backend is required.

---

## Getting started

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev        # start the Vite dev server
npm run build      # type-check and build to dist/
npm run preview    # preview the production build
npm run typecheck  # TypeScript only
```

> If your npm setup blocks install scripts, make sure the `esbuild` binary is available (`npm rebuild esbuild` or approve its install script). The project builds normally with the default npm configuration.

### Base path

`vite.config.ts` sets `base: '/MindScroll/'` so the app works from `https://<user>.github.io/MindScroll/`. For a different repository name or a root deployment, change `base` to `'/'` or your sub-path. Routing uses hash URLs (`/#/library`), so deep links and refreshes never 404 on static hosting.

---

## Deployment (GitHub Pages)

A ready workflow lives at `.github/workflows/deploy.yml`:

1. Push the repository to GitHub.
2. In the repository settings, open **Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` or `master` (or run the workflow manually). The workflow installs dependencies with `npm ci`, builds with `npm run build` and deploys `dist/`.

The production site is already deployed at **https://tamers2004.github.io/MindScroll/**. Pushes to `master` redeploy automatically; the `github-pages` environment allows both `main` and `master`.

No repository secrets or environment variables are needed.

---

## Content and privacy

- **Original editorial content.** All explanations, takeaways, reflection prompts, quizzes and book descriptions were written for MindScroll as original summaries. Public-domain works are identified and may include short public-domain passages; modern works are represented only through original summaries and discussion prompts, with no excerpts. No copyrighted cover art is bundled — covers are generated CSS designs.
- **Catalogue size.** 12 genres, 24 books, 33 bilingual topics → 66 reading cards (33 in English, 33 in Hebrew), plus 10 curated discovery themes derived from the local catalogue.
- **Local-only data.** State is saved under the `mindscroll:v1` `localStorage` key with a version field. Loading sanitises every field defensively and falls back to defaults when storage is corrupt or unavailable. Clearing browser data or switching devices removes progress. Use **Settings → Export my data (JSON)** to keep a copy.
- **No tracking.** There are no analytics, cookies, ads or remote API calls. Fonts are bundled into the build.

---

## Project structure

```
src/
  app/App.tsx              # HashRouter, routes, onboarding guard, scroll reset
  components/
    books/                 # BookCover (CSS art), BookCard
    cards/                 # CardListItem
    common/                # ConfirmDialog, GenreIcon, ProgressRing
    feed/                  # FeedStage (horizontal swipe/keys/wheel-scroll), FeedCard (rail, quiz, nav)
    genres/                # GenreTile
    layout/                # AppShell, Sidebar, MobileNav, Logo, ToastViewport
  content/
    genres.ts              # 12 genres (bilingual)
    books.ts               # 24 books with original bilingual editorial copy
    cardSeeds.ts           # Language-independent metadata for 33 topics
    readingCards.en.ts     # English copy for every topic
    readingCards.he.ts     # Hebrew copy for every topic
    cards.ts               # Merge, lookup, search, related content, validation
    themes.ts              # Discovery themes mapped to catalogue searches
  hooks/useFeed.ts         # Queue/session logic, pinned-card support
  lib/
    i18n.ts                # Dictionaries and translate()
    storage.ts             # Versioned localStorage load/save/sanitise/export
    dates.ts               # Local day keys, streak, weekly keys, formatting
    recommendations.ts     # Deterministic local feed ranking
  pages/                   # Onboarding, Home, Discover, Genre, Book, Library,
                           # Progress, Settings, NotFound
  store/AppContext.tsx     # App state, persistence, theme/lang effects, toasts
  styles/index.css         # Tailwind layers, CSS-variable palettes, utilities
  types/index.ts           # All shared interfaces
```

### Content model

Each topic is defined once in `cardSeeds.ts` and has a copy entry for English and Hebrew in `readingCards.*.ts`. `cards.ts` merges them into `ReadingCard` values with IDs like `en-prince-fear-love` and `he-prince-fear-love`, sharing a `translationKey` so feedback such as "More/Less like this" applies across languages. A dev-only `validateContent()` check verifies missing copy, unknown books/genres and duplicate IDs at startup.

To add a card: add a seed, add English and Hebrew copy with the same key (and matching quiz `correctIndex` ordering), and optionally add the book/genre IDs. No other wiring is required.

### Routing

| Route | Page |
| --- | --- |
| `#/onboarding` | Onboarding (redirects to feed if already onboarded) |
| `#/` | Home feed (`?card=<cardId>` pins a card, `?genre=<slug>` filters by genre) |
| `#/discover` | Discover (`?q=<query>` runs a search) |
| `#/genre/:slug` | Genre page |
| `#/book/:id` | Book page |
| `#/library` | Library (`?tab=saved-cards\|saved-books\|completed\|history`) |
| `#/progress` | Progress dashboard |
| `#/settings` | Profile & Settings |
| anything else | Not-found page inside the app shell |

Progress routes are guarded: until onboarding is completed, every app route redirects to `#/onboarding`.

---

## Notes and limitations

- Frontend-only by design: progress does not sync between browsers or devices.
- Search and recommendations run over the bundled catalogue only; "trending themes" are curated searches from that catalogue, not live internet trends.
- Reading cards are shown in the current interface language. Library filters can show cards in both languages simultaneously while preserving each card's own direction.
