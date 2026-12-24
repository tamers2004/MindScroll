MindScroll --- OpenCode Project Plan
1. Project overview
Build MindScroll, a mobile-first, bilingual reading and learning
experience that turns short moments of scrolling into short moments of
learning.

The experience is inspired by the familiar vertical-feed interaction of
TikTok, but instead of entertainment videos, users discover short,
carefully presented reading cards: a page, passage, idea, quote,
historical fact, or book recommendation.

Users can explore genres such as: - Political philosophy and power -
Strategy and leadership - Psychology and human behavior - History and
geopolitics - Philosophy and critical thinking - Economics and society -
Science and technology - Literature and classic fiction - Personal
development

Examples of authors and books that may inspire the catalogue include
Niccolò Machiavelli's The Prince and George Orwell's Nineteen
Eighty-Four (1984). The app should recommend related themes and works,
not assume every user wants only these topics.

Important product distinction: MindScroll is not a book-PDF reader
and should not reproduce copyrighted books page by page. Use
public-domain texts, original editorial summaries, short properly
attributed quotations where legally appropriate, and original learning
cards. For copyrighted modern books, provide summaries and discussion
prompts written specifically for this app, not copied passages.
2. Main goals
1. Make reading feel as frictionless and engaging as scrolling a social
   feed.
2. Help users learn one small idea at a time.
3. Offer a large catalogue of genres, topics, authors, and books.
4. Support both Hebrew and English, including correct RTL and LTR
   layouts.
5. Make the experience excellent on phones while remaining polished on
   desktop.
6. Keep the project frontend-only: no backend, no external database,
   and no required account service.
7. Save user activity and preferences locally in the browser.
8. Deploy the finished app to GitHub Pages in the
   tamers2004/MindScroll repository.
3. Technology and constraints
- React
- Vite
- TypeScript preferred
- Tailwind CSS
- Local data stored in version-controlled JSON/TypeScript files
- localStorage for preferences, saved items, reading progress, and
  daily activity
- React Router only if it provides a clear benefit; a simple
  single-page app is acceptable
- No backend, server, login API, or paid third-party service
- No secrets or API keys in the repository
- Must work after deployment to GitHub Pages, including on refresh and
  direct navigation
Use a clean component architecture and keep content separate from UI
components.
4. Product experience
4.1 First launch and local profile
Create a friendly onboarding flow: 1. Welcome to MindScroll. 2. Choose
interface language: Hebrew or English. 3. Choose a few interests/genres.
4. Choose a daily learning goal (for example, 5, 10, or 15 cards). 5.
Optionally choose reading difficulty: Easy, Standard, or Deep. 6. Start
the feed.

There is no real account system. Create a local profile stored in
localStorage. Explain this clearly in the UI: preferences and progress
are saved on this device/browser only. Do not create a fake
email/password login that implies secure cloud accounts.

Allow users to edit interests, language, daily goal, and difficulty in
Settings and restart onboarding if desired.
4.2 Main vertical learning feed
This is the heart of MindScroll.
- One main content card should occupy most of the viewport.
- On mobile, users move between cards with vertical swipe gestures.
- Also support mouse wheel, keyboard arrows/Page Up/Page Down, and
  visible navigation controls on desktop.
- Use smooth but restrained transitions.
- Avoid accidental skipping while the user is selecting text or
  interacting with controls.
- Provide a clear progress indicator, such as 4 of 10 today.
- Include a "Continue reading" or "Next idea" interaction where a card
  has additional content.
- Avoid infinite, unstructured content. The feed should feel
  intentional and learning-oriented.
Each feed item can have: - Genre/category - Book title and author, if
relevant - Short headline - Reading content - Estimated reading time -
Difficulty - Source/attribution - One key takeaway - Optional reflection
question - Optional related topic - Language availability

Content card types: 1. Book insight --- an original explanation of
an idea from a book. 2. Public-domain passage --- a short excerpt
from a public-domain work with attribution. 3. Concept explained ---
a useful idea explained in simple language. 4. Historical context
--- a short historical lesson. 5. Quote + explanation --- a short
attributed quote plus original explanation. 6. Think about it --- a
question or scenario that encourages critical thinking.
4.3 Learning instead of mindless scrolling
Add lightweight learning interactions: - "What did you learn?"
takeaway. - One optional multiple-choice question after selected
cards. - "Save for later" bookmark. - "Mark as learned". - "Show me more
like this". - "Less like this". - A short reflection prompt. - A daily
completed-card count and learning streak.

Do not make every card a quiz. The reading experience must remain calm
and enjoyable.
4.4 Genres and discovery
Create a Discover page with: - Genre tiles. - Popular books. -
Recommended authors. - Trending themes (based on local catalogue labels,
not live internet trends). - Recently added content. - Search by book,
author, genre, or keyword.

Genre pages should show a short description and a feed filtered to that
genre.

Initial genre catalogue: - Power & Politics - Psychology - Strategy -
Philosophy - History - Geopolitics - Economics - Society & Culture -
Science & Technology - Classic Literature - Leadership - Personal Growth

Users can follow/unfollow genres. The home feed should use followed
genres and saved preferences to rank local content.
4.5 Hebrew and English
Bilingual support is a core requirement, not an afterthought.
- Every UI label must be translated.
- Include a clear language switcher.
- Hebrew pages must use dir="rtl" and right-aligned reading layouts
  where appropriate.
- English pages must use dir="ltr".
- Make sure icons, arrows, navigation, progress indicators, and
  layouts behave correctly in RTL.
- Use fonts with good Hebrew and Latin support.
- Do not mix Hebrew and English direction incorrectly in the same text
  block.
- Content should identify its available language. If a card is not
  available in the selected language, either hide it or clearly label
  the alternative; never silently show the wrong language.
- Seed a meaningful starter collection in both Hebrew and English. Do
  not merely translate the UI while leaving all reading content in one
  language.
4.6 Book and author details
Each book detail view should include: - Title and author - Cover image
or tasteful generated CSS placeholder - Genre tags - Short original
description - Why it matters - Key themes - Related reading cards -
Reading progress through the app's content for that book - Save/bookmark
action

Avoid using copyrighted book covers unless the image source and usage
rights are appropriate. A consistent designed placeholder is acceptable
for the MVP.
4.7 Library and saved content
Create a personal Library page with: - Saved cards - Saved books -
Completed cards - Recently viewed cards - Reading history - Filters by
genre and language

All data should persist locally.
4.8 Daily learning dashboard
A small dashboard should show: - Cards completed today - Daily goal
progress - Current streak - Total cards learned - Favourite genres -
Recently saved items

Keep this friendly and motivating. Avoid aggressive gamification,
leaderboards, or pressure.
5. Navigation and pages
Use a simple navigation system.
Mobile
Use a bottom navigation bar: - Home - Discover - Library - Profile

The reading feed should be the default landing screen after onboarding.
Desktop
Use a compact left sidebar or top navigation, whichever creates the
cleanest experience. Keep the feed centered with a comfortable reading
width.

Required screens: 1. Welcome / onboarding 2. Home learning feed 3.
Discover genres and books 4. Genre detail / filtered feed 5. Book detail
6. Library / bookmarks / history 7. Daily progress 8. Settings / local
profile
6. Visual design direction
Create a premium, modern, calm, editorial product. It should feel like a
blend of a high-quality reading app and a modern discovery feed.

Design principles: - Mobile-first and thumb-friendly. - Clear typography
and generous spacing. - Strong visual hierarchy. - Reading comfort over
decorative effects. - Soft backgrounds and restrained accent colors. -
Rounded cards, subtle borders, tasteful shadows. - Smooth
micro-interactions, but no excessive animations. - Avoid a generic
admin-dashboard appearance. - Avoid clutter, tiny text, and too many
buttons on each card. - Support dark mode and light mode. - Respect
reduced-motion preferences. - Use responsive layouts for small phones,
large phones, tablets, and desktop.

The content itself must be the focus. Do not make the feed look like a
video app with empty space reserved for a video.
7. Content model and starter data
Create a local content catalogue with a clear TypeScript type or schema.

Suggested entities:
Genre
- id
- slug
- nameEn
- nameHe
- descriptionEn
- descriptionHe
- icon
- color
Book
- id
- titleEn
- titleHe (optional if no established Hebrew title)
- authorEn
- authorHe (optional)
- descriptionEn
- descriptionHe
- genreIds
- publicationYear (optional)
- isPublicDomain
- cover (optional local asset or placeholder key)
ReadingCard
- id
- type
- bookId (optional)
- genreIds
- language (en or he)
- title
- body
- estimatedMinutes
- difficulty
- takeaway
- reflectionQuestion (optional)
- quiz (optional)
- source
- tags
Local user state
- Selected language
- Followed genre IDs
- Daily goal
- Difficulty preference
- Saved card IDs
- Saved book IDs
- Completed card IDs
- Card history
- Daily activity dates
- Theme preference
- Onboarding completed flag
Use stable IDs. Validate local data defensively and handle missing or
outdated localStorage values without crashing.
Starter content requirements
Do not ship an empty demo. Include enough varied, high-quality content
to make the app feel real: - At least 8--12 genres. - At least 20
books. - At least 60 reading cards total. - Meaningful Hebrew and
English content. - Multiple card types and difficulty levels. -
Related-card links and tags.

Prioritize quality, accuracy, and original writing over quantity.
Clearly label summaries and interpretations as original editorial
content. Attribute public-domain excerpts accurately.

Potential catalogue starting points: - The Prince --- Niccolò
Machiavelli - Nineteen Eighty-Four --- George Orwell - Animal Farm
--- George Orwell - Meditations --- Marcus Aurelius - The Art of War
--- Sun Tzu - The Republic --- Plato - The Social Contract ---
Jean-Jacques Rousseau - The Psychology of Money --- Morgan Housel -
Thinking, Fast and Slow --- Daniel Kahneman - Sapiens --- Yuval Noah
Harari

For copyrighted works, create original high-level summaries, thematic
explanations, and discussion questions. Do not reproduce chapters,
pages, or substantial excerpts.
8. Feed recommendation logic
Implement a simple deterministic recommendation system entirely in the
frontend.

Ranking can consider: 1. Followed genres. 2. Selected difficulty. 3.
Preferred language. 4. Cards not yet completed. 5. Previously liked or
saved topics. 6. Variety: avoid showing the same book or genre
repeatedly.

Provide a "For You" feed and a "Following" or genre-filtered feed.

Avoid repeating a card in the same session until the available catalogue
has been exhausted. Add a refresh/reset option for development and
testing.

Do not claim to use AI recommendations. This is a local rule-based
recommendation engine.
9. Local storage and privacy
- Use localStorage for local profile and activity.
- Add a version field to stored data so future schema changes can be
  migrated.
- Add safe read/write helpers with try/catch.
- Include an option to export user data as JSON.
- Include a "Reset local data" action with confirmation.
- Explain that clearing browser data or switching devices may remove
  local progress.
- Do not collect analytics or send user data to a server.
10. Accessibility and usability
- Use semantic HTML.
- Ensure keyboard navigation works.
- Provide visible focus states.
- Add accessible labels to icon-only buttons.
- Maintain readable contrast.
- Support browser zoom.
- Use sufficiently large touch targets.
- Do not rely on color alone to communicate status.
- Make swipe gestures optional; visible controls must remain
  available.
- Ensure text selection and copy work naturally.
11. Suggested project structure
src/
  app/
    App.tsx
    routes.tsx
  components/
    layout/
    navigation/
    feed/
    cards/
    books/
    genres/
    common/
  pages/
    OnboardingPage.tsx
    HomePage.tsx
    DiscoverPage.tsx
    GenrePage.tsx
    BookPage.tsx
    LibraryPage.tsx
    ProgressPage.tsx
    SettingsPage.tsx
  content/
    genres.ts
    books.ts
    readingCards.en.ts
    readingCards.he.ts
  hooks/
    useLocalProfile.ts
    useReadingProgress.ts
    useFeed.ts
    useTheme.ts
  lib/
    storage.ts
    recommendations.ts
    dates.ts
    i18n.ts
  types/
    index.ts
  styles/
    index.css
Adjust the structure if the existing repository already has a sensible
setup. Do not rewrite working project configuration unnecessarily.
12. Implementation phases
Phase 1 --- Inspect and prepare
- Inspect the existing MindScroll repository before changing
  anything.
- Check current branch, package manager, dependencies, and GitHub
  Pages configuration.
- Preserve useful existing work.
- Set up React, Vite, TypeScript, and Tailwind if not already
  configured.
- Confirm the app runs locally.
Phase 2 --- Design system and responsive shell
- Define colors, typography, spacing, radii, and shadows.
- Build responsive navigation.
- Implement light/dark themes.
- Implement Hebrew/English direction handling.
- Test the layout on phone and desktop sizes.
Phase 3 --- Content catalogue
- Define types and local content files.
- Add the initial genres, books, and bilingual reading cards.
- Add content validation and stable IDs.
- Ensure content is original or legally usable.
Phase 4 --- Core feed
- Build the full-screen reading-card experience.
- Add swipe, wheel, keyboard, and button navigation.
- Add progress indicators and card actions.
- Add feed filtering and recommendation logic.
- Ensure the feed works smoothly on touch devices.
Phase 5 --- Discovery and book pages
- Build genre browsing and search.
- Build book detail pages.
- Add related cards and related books.
Phase 6 --- Local profile and learning progress
- Build onboarding.
- Save preferences and activity to localStorage.
- Build Library, bookmarks, history, daily goal, and streak.
- Add export and reset functionality.
Phase 7 --- Polish and quality checks
- Test Hebrew RTL and English LTR thoroughly.
- Test mobile, tablet, and desktop layouts.
- Test empty, invalid, and old localStorage data.
- Test keyboard navigation and accessibility.
- Fix console errors, broken links, and layout issues.
- Check performance and avoid unnecessary dependencies.
Phase 8 --- GitHub Pages deployment
- Configure Vite's base path for the repository: /MindScroll/
- Configure GitHub Actions to build and deploy the Vite app to GitHub
  Pages.
- Ensure the repository Pages settings use GitHub Actions as the
  deployment source.
- Verify the production build locally.
- Deploy and test the actual published URL on both mobile and desktop.
- Verify refresh/navigation behavior and that all assets load
  correctly.
13. Definition of done
The project is complete when: - The app runs locally with a documented
command. - The app is frontend-only and does not require a backend. -
Onboarding and local profile work. - Users can choose Hebrew or
English. - RTL and LTR layouts are correct. - Users can select genres
and discover books. - The vertical learning feed works with touch,
mouse, and keyboard. - Users can save, complete, and revisit cards. -
Progress survives browser refresh through localStorage. - The app
includes a meaningful bilingual starter catalogue. - The experience is
polished on phones and usable on desktop. - There are no critical
console errors. - GitHub Pages deployment succeeds.
14. Instructions for OpenCode
Work in small, verifiable stages. Start by inspecting the repository and
reporting what is already present. Then implement the project phase by
phase.

Before each major phase: 1. State the files/components you plan to
create or modify. 2. Keep existing working code unless there is a clear
reason to change it. 3. Implement the phase. 4. Run the relevant
checks/build. 5. Fix errors before moving on.

Do not stop after producing mockups or a static landing page. Build the
actual interactive frontend and local persistence.

Do not add a backend, authentication server, cloud database, or paid
API. Do not invent live data. All catalogue content should be bundled
with the app.

Prioritize a delightful mobile reading experience, high-quality
bilingual content, and a clean, maintainable codebase.