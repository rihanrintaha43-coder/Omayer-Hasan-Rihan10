# Repository Audit Report (2026-12-29)

- Archive contains 46 entries total, including its top-level directory; 45 entries are actual files.
- HTML pages: 13. JavaScript files: 9. CSS files: 2. Images/visual assets: 7. SVG: 1. Documentation: 10. Nested ZIP archives: 3.
- All 13 HTML pages reference the shared stylesheet, data source and site controller.
- Home page additionally references `home.js`; eight page templates reference `pages.js`; Blue Enigma page references `blue-enigma.js`. CV is static HTML.
- `style.css` imports `style (1).css`; both required.
- `data.js` is active; `data (1).js` and `data (2).js` are non-identical unused snapshots.
- `app.js` and `script.js` are not referenced by any of the 13 HTML pages in this archive. They are retained, not deleted.
- All local file references extracted from HTML were found in the package.
- Node.js syntax check run against all 9 JavaScript files.
- Three nested archives preserved untouched.

## Not verified in this environment

Live Pages deployment, every breakpoint in a full browser QA matrix, assistive-technology testing, remote services and all click flows have not been fully validated. The updated files should be smoke-tested after GitHub Pages deployment.

## Intro Architecture Revision — 2026-12-29

- Home Intro is now static HTML in `index.html`, rather than being created by the shared `site.js` controller.
- Critical visibility rules are inline in the document head; full visual treatment is in `style.css`.
- It no longer locks body scrolling. Pointer events pass through to the site except on the Skip control.
- The intro sequence is approximately 4.4s visible + 0.8s fade-out.
- Previous dynamic intro creation and its old CSS block were removed to prevent duplicates.
- See `FINAL-QA-REPORT-BN.md` for Chromium and static validation results and deployment limitations.
