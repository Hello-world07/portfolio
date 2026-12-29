# Pranith Konda’s portfolio

React + Vite + Tailwind CSS, with a shared CLI/UI shell and one portfolio content source: `src/data/portfolio.js`.

## Routes

`/` is a short introduction with a photo and actions. `/about`, `/skills`, `/projects`, `/certificates`, and `/contact` each show their own content. The five projects—Fynara, Aranyam, Daily Expense Tracker, Customer Analytics and Portfolio Website—have case-study pages at `/projects/fynara`, `/projects/aranyam`, `/projects/daily-expense-tracker`, `/projects/customer-segmentation` and `/projects/portfolio-website`. The previous expense-tracker, customer-analytics and portfolio paths redirect to their respective case studies, preserving query parameters and anchors. `/code` and the old project hash bookmarks redirect to the new pages.

Every page has navigation, an active-page indicator, the CLI/UI switch, and green/amber/light theme controls. Mobile navigation uses a hamburger menu containing theme controls, navigation links, and Resume; logo, menu button, and CLI/UI controls remain visible in the header. The first visit defaults to UI on every device; explicit `?mode=cli` or `?mode=ui` overrides the saved choice. Page navigation opens UI mode. Browser back/forward restores routes and modes; terminal history survives mode changes.

## Development

```sh
npm install
npm run dev
npm test
npm run lint
npm run build
```

## CLI

`help`, `about`, `whoami`, `neofetch`, `date`, `education`, `experience`, `skills`, `projects`, `open <name|number>`, `certificates`, `cert <name|number>`, `contact`, `socials`, `linkedin`, `github`, `twitter`, `instagram`, `email`, `website`, `resume`, `hire`, `theme <green|amber|light>`, `clear`, `ui`, `goto <page>`.

`open` prints a project summary, features, stack, status and links, with a button to its UI case study. Partial names and typos work, including `open fyn`, `open fynra` and `open aranyma`. `cert` shows the same certificate card and image viewer. Social commands show clickable profile URLs. Loose conversational phrases and aliases work. Unique fuzzy matches run with a “Showing results for” notice; ambiguous matches offer clickable choices. Partial names work (`open expense`, `cert oracle`). Unknown input always offers four command chips. `sudo hire pranith` is a small professional easter egg.

- Ghost suggestions preview completions. Tab completes commands and `open`, `cert`, `theme`, and `goto` arguments.
- Ctrl+L clears output. Short reply animations can be skipped with any key or click and are disabled for reduced motion.
- Up/down arrows browse history while preserving an unfinished draft.
- `/` focuses the prompt outside editable fields and image dialogs.
- Shift+Tab leaves the input. Escape clears it; Tab also leaves an empty prompt.

Body text is 16px with a 1.6 line height. Secondary text and tags are 14px, with nothing below 13px. Page titles are 36–40px, section titles 24–28px, and card titles 18–20px. CLI output is 14px monospace on desktop and 13px on phones, with a 1.5 line height. Native phone edit fields remain 16px to prevent iOS focus zoom. Buttons retain 44px touch targets. All three theme palettes have AA text contrast. Native image dialogs support previous/next buttons, arrow keys, touch swipes, Escape, focus trapping, original-image links, and return focus. Animations respect reduced motion; media does not autoplay.

## Content coverage

See [the old-to-new inventory](docs/content-migration.md) for every migrated page, project, screenshot, demo, certificate, and social link, plus source limitations. All six original certificate images and all five expense-tracker screenshots are retained. Certificate cards show issuer/year in a three-column desktop grid, and all seven entries remain available. VJ Hackathon uses a resume fallback because its image is absent. No project-specific GitHub URLs were present to migrate.

The phone number is not rendered on any page or in CLI output. The original `/resume_pranith.pdf` remains unchanged, as explicitly requested. Contact uses the existing backend; browser validation used mocked delivery, without sending a real message.

Responsive layouts are checked at 360, 390, 414, 768, 1024, and 1440px. Projects have a wide featured card and category filters; certificates have issuer filters and live counts. Filtered collections reserve their measured height to avoid footer jumps. Grids use one column on phones, two at 768–1023px, and up to three from 1024px; two remaining project cards share two desktop columns. Videos keep a 16:9 ratio; image dialogs fit the dynamic viewport. Safe-area insets and `100dvh` support notched phones. CLI output wraps, command chips scroll within their own row, and a Visual Viewport resize handler keeps the prompt in view when a software keyboard reduces the available height.

Focus rings use `:focus-visible` on controls only. Pointer navigation does not focus the main wrapper; keyboard navigation retains route focus and screen-reader continuity. Non-interactive containers never receive a focus outline.

Round 6 case studies, image privacy checks and missing facts are recorded in [Round 6 validation](docs/round6-validation.md).

Round 5 CLI inputs and validation results are recorded in [the validation table](docs/round5-validation.md).

## Loading performance

Poppins is self-hosted unchanged in WOFF2 subsets (license in `public/fonts/OFL.txt`). The production build inlines the small shared stylesheet, preloads the matching responsive portrait only while the UI home is mounted, loads font weights on demand through CSS, and loads CLI/secondary-page code on demand. Image variants in `public/images` are generated from the retained originals; `src/lib/image-assets.json` records dimensions and `srcset` candidates. Card/gallery images remain lazy-loaded, while the home portrait stays eager/high-priority. The original PNG favicon and SEO image URLs remain unchanged.

The viewport keeps `width=device-width`, `initial-scale=1.0` and `viewport-fit=cover`. Mobile CLI keyboard handling uses `visualViewport`, including temporary scroll space for the obscured portion of the layout, so `interactive-widget` is unnecessary. See [console validation](docs/console-validation.md) for route/mode checks.

See [production performance verification](docs/performance-validation.md) for measured before/after results and limitations.
