# Console and preload validation — 29 December 2026

## Changes

The shared `index.html` previously preloaded Poppins Latin 400/600 and the responsive portrait on every route, including CLI mode. Those three links were removed. Font weights now load through CSS; no explicit font preloads remain. `HomePage.jsx` owns the image preload while the UI home is mounted and removes it on route/mode changes. Its URL, `srcset` candidates and sizes match the rendered portrait, with shared `imageSrcSet`/`imageSource` helpers. The eager/high-priority home image is retained. No other route or CLI screen preloads or requests that portrait.

`interactive-widget=resizes-content` was removed. That optional directive requests layout-viewport resizing as well as visual-viewport resizing; [Chrome's default is visual-only resizing](https://developer.chrome.com/blog/viewport-resize-behavior). The existing Visual Viewport CLI handler sizes the terminal to the visible viewport. A regression simulation exposed document scrolling being clamped while the layout viewport remained tall. The handler now temporarily reserves the obscured height as bottom scroll space on phones and clears it when the keyboard closes. This makes the directive unnecessary for the implemented CLI keyboard behavior and avoids warnings from browsers that do not recognize it. `width=device-width`, `initial-scale=1.0` and `viewport-fit=cover` remain.

## Verification

- Production build, ESLint and all 86 automated tests pass.
- Headless Chrome cold-load checks covered Home, About, Projects, Certificates and Contact in **both UI and CLI modes**, at 360px and 1440px, against the existing development server at `localhost:5173` and production preview at `localhost:4173`: 40 checks.
- Each check used a fresh browser context with caching disabled and waited 6.5 seconds after rendering/fonts to catch delayed unused-preload warnings. Both browser Log events and page console events were captured.
- All 40 checks had **zero unused-preload warnings, zero interactive-widget warnings, zero JavaScript runtime exceptions and zero horizontal overflow**.
- Only UI Home retained an image preload and issued exactly one responsive portrait request; all other screens issued none. The preload was removed after switching Home to CLI and after navigating to Projects.
- Mobile keyboard simulations at 360px and 414px covered both visual-only and full-layout resizing, typing, command submission and keyboard close. With a 900px layout viewport and a 450px visual viewport, the input remained approximately 333–381px from the top, fully inside the visible region. Temporary bottom padding reset to zero on close.
- Keyboard behavior was simulated in Chromium; physical Android/iOS keyboards and Safari were not exercised.

## Messages left

| Environment | Remaining messages |
| --- | --- |
| Development, `localhost:5173` | Vite connection debug output, React DevTools informational notice, and Vercel development/debug logs. No warnings/errors or failed requests in the checked pages/modes. |
| Local production preview, `localhost:4173` | 404s for `/_vercel/insights/script.js` and `/_vercel/speed-insights/script.js`, plus the packages' explanatory load-failure logs. The local preview does not serve these Vercel telemetry endpoints. Deployed telemetry integrations were preserved; deployment was not tested. |
| Build | Existing Browserslist/caniuse-lite database-age notice. Build succeeds. |

Machine-readable route/mode results: [console-validation.json](console-validation.json). Earlier Lighthouse measurements in the performance report are historical and were not rerun for this change.
