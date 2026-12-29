# Round 6: Projects case studies

The project list contains five projects in order: Fynara, Aranyam, Daily Expense Tracker, Customer Analytics, Portfolio Website. The original Portfolio Website record and `/projects/portfolio` case-study route were restored following the user’s correction. Existing Expense Tracker screenshots, video and pipelines, Analytics features and Android build link, and all other page data were compared against HEAD and preserved.

Project facts, missing-fact TODOs, gallery sources, dimensions, captions and alt text live in `src/data/portfolio.js`. The CLI reads the same project records. `open fynara`, `open aranyam`, partial names and typo matches print summaries with features, status, stack and links, followed by a case-study link. Existing greetings, completion and correction logic remain in place. Fynara is featured. Aranyam's proposal stack is separate from the unknown website stack. The restaurant adoption statement is hidden behind `unconfirmedOutcome.confirmed: false`.

## Images and privacy

Source desktop images were the five screenshots provided in the request. Source phone files were located in `~/Desktop/images` after the user's clarification. `scripts/prepare-project-images.py` reproduces the conversions using ImageMagick. Only processed WebP images are included in the repository; source originals are untouched.

- Aranyam: home, about, menu, gallery and contact, each 1600×914. Browser toolbars were cropped before resizing so unrelated tabs are omitted. Output sizes: 48–112 KB.
- Fynara: home, EMIs, money, bills, AI chat, actions and new EMI, each 405×900. Output sizes: 14–26 KB.
- The lock-screen screenshot (`Pasted 29-12-2026 at 10.53.44.heic`, image 6) was deliberately skipped because it shows an error.
- Personal names and name-bearing labels/initials were blurred in **home**, **EMIs**, **money**, **AI chat**, and **new EMI**, including the dimmed background and recent-name chips in the wizard. The processed images were visually reviewed and those names are unreadable. Bills and actions had no readable personal names and needed no blur.
- No other screenshot was skipped. All screenshots have captions and alt text, lazy loading and intrinsic dimensions. The processed image inventory is in `docs/round6-images.json`.

## Validation

- Production build: `npm run build` passes. The existing stale Browserslist database notice remains.
- ESLint: `npm run lint` passes.
- Automated tests: `npm test` passes all 86 tests, including project order, partial and typo CLI lookup, retained original media, separation of proposal technologies, hidden confirmation state and available WebP assets.
- Chromium checked 14 routes at 360, 768 and 1440px: home, about, skills, project list, all five case studies, certificates, legacy code redirect, contact, unknown page and unknown project.
- Browser interactions checked filters and counts with a stable footer, no horizontal overflow, gallery arrows/keyboard/swipes, lightbox captions/Escape/focus return, CLI summaries and correction, all three themes and reduced motion.
- Final browser checks cover decoded images, full paired phone previews, 44px project control targets, mobile hamburger/theme controls, CLI/UI toggle and sticky desktop glance panel. No physical Android-device testing or deployment was performed.

## Missing facts (also stored in projectTodos)

- **Fynara:** tech stack; live demo / GitHub links; role; timeline / dates.
- **Aranyam:** website tech stack; timeline / dates; TODO-CONFIRM restaurant adoption statement (hidden until confirmed).
- **Expense Tracker:** role; status; timeline / dates; demo / repository links; problem statement and build / learning notes.
- **Customer Analytics:** role; status; timeline / dates; screenshots; problem statement and build / learning notes.
- **Portfolio Website:** role; status; timeline / dates; problem statement and build / learning notes.

Missing stacks use an explicit pending label. The Fynara and Aranyam cards show four **feature highlights**, clearly labeled as such, instead of inventing technology tags. Existing projects keep their original feature records rather than inventing additional features or learning claims.

## Original Fynara image inventory

| Filename in `~/Desktop/images` | Dimensions | Bytes |
| --- | ---: | ---: |
| `Pasted 29-12-2026 at 10.53.44.heic` | 1080x2400 | 33,031 |
| `Pasted 29-12-2026 at 10.54.14.heic` | 720x1600 | 75,841 |
| `Pasted 29-12-2026 at 10.54.23.heic` | 720x1600 | 74,691 |
| `Pasted 29-12-2026 at 10.54.30.heic` | 720x1600 | 74,508 |
| `Pasted 29-12-2026 at 10.54.52.heic` | 720x1600 | 46,207 |
| `Pasted 29-12-2026 at 10.54.57.heic` | 720x1600 | 54,421 |
| `Pasted 29-12-2026 at 10.55.06.heic` | 720x1600 | 43,332 |
| `Pasted 29-12-2026 at 10.55.12.heic` | 720x1600 | 46,459 |

## Portfolio Website screenshots

Added all eight screenshots supplied at 11:13–11:14 on 29 December 2026: UI home, CLI, skills, featured projects, project grid, certificates, additional certificates and contact. They are resized without cropping to at most 1600px wide, stripped of metadata, saved as WebP and lazy-loaded in browser frames. The UI homepage is the card preview. Descriptive alt text, captions and intrinsic dimensions are stored in the shared project data. `scripts/prepare-portfolio-images.py` reproduces the conversion. The Portfolio screenshots TODO is resolved.
