# Pranith Konda’s portfolio

React + Vite + Tailwind CSS, with a shared CLI/UI shell and one portfolio content source: `src/data/portfolio.js`.

## Routes

`/` is a short introduction with a photo and actions. `/about`, `/skills`, `/projects`, `/certificates`, and `/contact` each show their own content. The three current projects each have a `/projects/:slug` detail page. `/code` and the old project hash bookmarks redirect to the new pages.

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

`help`, `about`, `education`, `experience`, `skills`, `projects`, `open <name|number>`, `certificates`, `cert <name|number>`, `contact`, `socials`, `linkedin`, `github`, `twitter`, `instagram`, `email`, `website`, `resume`, `hire`, `theme <green|amber|light>`, `clear`, `ui`, `goto <page>`.

`open` opens the same project detail route used by UI cards. `cert` shows the same certificate card and image viewer. Social commands show clickable profile URLs. Plain phrases and typo suggestions work, and command chips require no typing.

- Tab completes commands and `open`, `cert`, `theme`, and `goto` arguments.
- Up/down arrows browse history while preserving an unfinished draft.
- `/` focuses the prompt outside editable fields and image dialogs.
- Shift+Tab leaves the input. Escape clears it; Tab also leaves an empty prompt.

Body text is 16px with a 1.6 line height. Secondary text and tags are 14px, with nothing below 13px. Page titles are 36–40px, section titles 24–28px, and card titles 18–20px. CLI output is 14px monospace on desktop and 13px on phones, with a 1.5 line height. Native phone edit fields remain 16px to prevent iOS focus zoom. Buttons retain 44px touch targets. All three theme palettes have AA text contrast. Native image dialogs support Escape, focus trapping, and return focus. Animations respect reduced motion; media does not autoplay.

## Content coverage

See [the old-to-new inventory](docs/content-migration.md) for every migrated page, project, screenshot, demo, certificate, and social link, plus source limitations. All six original certificate images and all five expense-tracker screenshots are retained. Certificate cards show issuer/year in a three-column desktop grid, and all seven entries remain available. VJ Hackathon uses a resume fallback because its image is absent. No project-specific GitHub URLs were present to migrate.

The phone number is not rendered on any page or in CLI output. The original `/resume_pranith.pdf` remains unchanged, as explicitly requested. Contact uses the existing backend; browser validation used mocked delivery, without sending a real message.

Responsive layouts are checked at 360, 390, 414, 768, 1024, and 1440px. Project and certificate grids use one column on phones, two at 768–1023px, and three from 1024px. Videos keep a 16:9 ratio; image dialogs fit the dynamic viewport. Safe-area insets and `100dvh` support notched phones. CLI output wraps, command chips scroll within their own row, and a Visual Viewport resize handler keeps the prompt in view when a software keyboard reduces the available height.

Focus rings use `:focus-visible` on controls only. Pointer navigation does not focus the main wrapper; keyboard navigation retains route focus and screen-reader continuity. Non-interactive containers never receive a focus outline.
