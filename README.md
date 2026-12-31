# Omayer Hasan Rihan — Personal Portfolio

A static multi-page personal portfolio deployed through GitHub Pages.

## Active website files
- index.html — homepage and independent OHR intro sequence.
- style.css and style (1).css — shared styling. Both are required: style.css imports style (1).css.
- data.js — single source of portfolio, email, organization, project and Blue Enigma signal data.
- site.js — shared navigation, theme, accessibility and interaction controller.
- home.js / pages.js — homepage and detail-page rendering.
- blue-enigma.js — keyboard-accessible Blue Enigma signal controls.
- favicon.svg, robots.txt, sitemap.xml — browser identity and crawler metadata.

## Public pages
Home, About, Organizations, Projects, Achievements, Notes, Blue Enigma, Digital Profile Card, 7-Day Growth Challenge, Gallery, CV and Contact.

admin.html is an unlisted, noindex editing workspace. It can publish repository content through a user-supplied, repository-scoped GitHub fine-grained token. Treat the token as a password; it is held in the current tab's session storage.

## Deployment
The main branch is deployed through GitHub Pages Actions. Commit changes to main and confirm that build and deploy jobs succeed.

## Archive
Historical ZIPs, duplicate data snapshots and upload instructions are preserved in _archive/. That directory is intentionally excluded from the published Jekyll site.

## Brand palette — Deep Emerald + Champagne Gold

- Deep Forest background: `#071A14`
- Emerald surface: `#102A21`
- Champagne Gold accent: `#D6B76A`
- Soft Emerald interaction: `#35B879`
- Warm Ivory text: `#F4F1E8`

This palette is applied consistently to the site shell, navigation, cards, buttons, OHR intro, Blue Enigma artwork and favicon.

## OHR Complete Overhaul

The shared visual layer is in `ohr-overhaul.css`, loaded by `style.css`. The current portrait is `profile-rihan-20261231.webp` and is referenced by the shared portfolio data and page metadata.

## OHR Content Studio

Open `/admin.html` to edit all structured portfolio data, static page text/SEO/accessibility labels, and selected JavaScript-generated UI strings. To publish, connect a GitHub fine-grained personal access token restricted to this repository with **Contents: Read and write** and Metadata read-only. The token is kept in the current tab's session storage for that tab session only (not localStorage, and never in repository files). Publishing creates one atomic commit on `main`, which triggers GitHub Pages deployment. Keep the token private and revoke it when no longer needed.

The editor uses a single **Save Changes** action: after the first connection in a tab, pressing Save commits edits and automatically triggers GitHub Pages deployment. The connection is restored after refresh in that same tab; closing the tab or pressing Disconnect clears it.
