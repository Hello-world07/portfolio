# Production loading performance

Historical measurements from the earlier performance pass. The current preload policy is documented in [console validation](console-validation.md): fonts load through CSS, and the portrait preload is scoped to Home in UI mode. The viewport directive was also removed after fixing the visual-only keyboard resize behavior. Lighthouse scores below have not been remeasured after these changes.

Lighthouse 13.9.1; cold navigation to the home page with default mobile/desktop profiles, headless Chromium, and identical local static serving with gzip. Baseline is the production build captured before these changes, including Round 5. Final measurements ran without parallel browser tests. These are lab results, not measurements of the deployed Vercel site or real-user Core Web Vitals. Earlier mobile baseline runs scored 96–97; individual timings vary.

| Profile | Performance | FCP | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- |
| mobile | 97 → 100 | 1.6s → 0.6s | 2.4s → 1.9s | 22ms → 53ms | 0.000 → 0.000 |
| desktop | 99 → 100 | 0.6s → 0.2s | 0.8s → 0.4s | 0ms → 0ms | 0.003 → 0.000 |

Machine-readable values: [performance-metrics.json](performance-metrics.json).

## Targeted fixes

- Removed the blocking Google Fonts CSS request and external font dependency chain. The exact Poppins v24 WOFF2 files, weights and Unicode subsets are self-hosted, with the OFL license retained. Primary 400/600 fonts are preloaded.
- Inlined the small shared production stylesheet in the HTML. This preserves styling at first paint while eliminating the separate render-blocking CSS request; no asynchronous stylesheet flash was introduced.
- Added a responsive HTML preload matching the eager, high-priority portrait image. Browser timing confirmed exactly one portrait request initiated by the preload. Portrait WebP falls from the original 34,264 bytes to 19,350 bytes at 500px or 11,276 bytes at 320px.
- The reported 13 KiB image opportunity was the favicon PNG reused as the header logo. The header now uses lossless responsive WebP copies. The actual 96×96 PNG favicon and its declarations remain unchanged. Both image-delivery and render-blocking insights report no remaining savings in the final home-page audits.
- Added responsive WebP card/gallery/lightbox variants and explicit image dimensions. Existing below-fold lazy image loading and video preload behavior remain; original full-resolution assets and original-image links are retained.
- Split CLI and secondary-page code from the eager home page. Extracted shared preferences, links, and small content components to avoid importing the terminal resolver and all page components on the home route. No runtime dependency was added. Initial entry JS gzip: 87.7 KiB → 80.7 KiB. Lighthouse estimated unused JS: about 44 KiB → 34 KiB. The remaining estimate is explicitly retained rather than removing required runtime/features.

## Preservation checks

- Production build, ESLint and all 83 automated tests pass. No new warnings; the pre-existing Browserslist database-age notice remains.
- Browser regression passed all nine UI routes and all three themes at 360, 390, 414, 768, 1024 and 1440px. This includes filters/counts, galleries, lightboxes, video ratio, focus rules, overflow, simulated swipes and software-keyboard viewport changes.
- All 68 CLI inputs passed through the production input. Autocomplete, history, Ctrl+L, slash focus, clickable output, animations, reduced motion and browser-back restoration pass.
- Original/optimized home element geometry and font sizes matched within 1px at all six widths after fonts loaded; desktop/mobile screenshots were reviewed.
- No eager Content/TerminalView chunk, external Google font request, duplicate portrait download or blocking stylesheet request appeared on the initial UI route.
- Description, viewport, OG/Twitter tags, canonical URL, JSON-LD and favicon declaration match the baseline verbatim. Favicon, robots.txt and sitemap.xml serve directly with the original byte content and correct MIME types. Original portfolio data, resume, animations and integrations are retained.

## Limits

No deployment was performed. Vercel-only telemetry endpoints are unavailable on the local static server; Analytics and Speed Insights integrations are unchanged. Re-run Lighthouse on Vercel after deployment to include its network/CDN behavior. Physical phones were not used. The shared SPA HTML also preloads the small portrait on direct secondary-page visits.

References: [LCP resource discovery](https://web.dev/articles/optimize-lcp), [React code splitting and unused JS](https://developer.chrome.com/docs/lighthouse/performance/unused-javascript).
