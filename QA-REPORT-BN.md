# OHR Portfolio — Final QA Report

## Admin CMS — OHR Content Studio
- Save button is now the single publish action: no second publish confirmation; it commits changes to GitHub and triggers GitHub Pages deployment.
- Fine-grained token is kept in the current tab's sessionStorage to restore after refresh in that same tab; Disconnect or closing the tab clears the session. No token is stored in localStorage or in repository files.

- Replaced the local-only admin demo with a GitHub-connected content manager.
- Structured editor covers all nested fields and repeatable arrays in data.js, including add/remove/reorder controls.
- Page Text editor covers text nodes and common accessibility/SEO text attributes across the 12 public HTML pages.
- Advanced source editor covers site.js, home.js, pages.js and blue-enigma.js with JavaScript syntax validation before publishing.
- Fine-grained PAT is supplied at runtime and held in the current tab's sessionStorage so a refresh can reconnect; Disconnect or closing the tab clears it. It is not written to localStorage or repository files.
- Save uses Git Data API to create one atomic commit after checking the loaded main-branch SHA, then lets GitHub Pages Actions deploy.
- Required permissions: selected repository only; Contents read/write; Metadata default read-only.


## Homepage recovery — 29 December 2026
- The OHR placeholder initials are hidden by default so they cannot cover a successfully loaded portrait; the JS error handler still reveals them if the image truly fails.
- Hero portrait URL is resolved against the deployed project base URL, with a retry to the current canonical `profile-rihan-20261231.webp` portrait. All homepage and shared-script fallbacks use this versioned portrait.
- Added server-rendered fallback cards for profile statistics, organizations, experience, education, skills, contributions, projects, achievements and principles. `home.js` replaces these fallbacks from `data.js` when JavaScript runs, preventing duplicates.
- Disabled JavaScript no longer leaves the OHR intro overlay covering the homepage.
- `.reveal` content remains visible if JavaScript/IntersectionObserver fails.
- On mobile/tablet, the profile portrait is placed before the hero copy so it is visible immediately on opening.


## Brand refresh — Deep Emerald + Champagne Gold
- The current profile portrait is `profile-rihan-20261231.webp`; legacy portrait files remain only as archived compatibility assets and are not used by current page or script references.
- Replaced the blue-forward interface palette with Deep Forest `#071A14`, Emerald Surface `#102A21`, Champagne Gold `#D6B76A`, Soft Emerald `#35B879` and Warm Ivory `#F4F1E8`.
- Applied the new theme to navigation, buttons, cards, headings, hero overlays, Intro loading rings, page loaders, Blue Enigma artwork and browser favicon.
- All 13 pages receive a matching browser theme-color and versioned CSS/JS URLs to avoid stale cached blue styling.


তারিখ: 29 ডিসেম্বর 2026

## সংশোধিত সমস্যা
1. Mobile hero section-এ experience floating card এবং photo caption-এর মধ্যে আলাদা vertical gap, stacking order ও bounded width দেওয়া হয়েছে।
2. Mobile statistics 2-column grid-এ vertical stack করা হয়েছে; number-এর নিচে label থাকে, পাশের cell-এ ঢোকে না।
3. Counter animation-এ 03 ও 01-এর leading zero বজায় থাকে।
4. Blue Enigma-র Clarity, Consistency, Collaboration, Contribution data যুক্ত; click এবং Arrow/Home/End keyboard navigation কাজ করে।
5. 7-Day Challenge completion-panel initialization order ঠিক; 7/7 হলে 100% ও completion panel দেখা যায়, Reset 0/7 করে।
6. Contact email একটি central data.js source থেকে footer, Contact page, Digital Profile Card এবং downloadable vCard-এ ব্যবহৃত হয়।
7. Homepage Intro heading-কে paragraph করা হয়েছে; homepage-এ একটি main H1 আছে।
8. 13টি HTML page-এ unique description, canonical URL, favicon, Open Graph ও Twitter card metadata যোগ করা হয়েছে। Admin Demo noindex।
9. প্রতিটি secondary page-এ HTML-এর মধ্যেই Skip to content link যোগ হয়েছে; Blue Enigma link তার main content target করে।
10. Mobile menu-তে aria-controls/expanded state sync, More menu keyboard state, Escape close/reset যোগ হয়েছে।
11. Public navigation থেকে local-only Admin Demo সরানো হয়েছে।
12. favicon.svg, robots.txt ও sitemap.xml যোগ করা হয়েছে।
13. Duplicate/legacy source files, old screenshots/docs ও ZIP packages _archive/ subfolders-এ রাখা হয়েছে। style (1).css root-এ রাখা হয়েছে কারণ style.css সেটি import করে।

## Chromium QA — GitHub Pages build artifact
GitHub Actions run 52504124988-এর successful github-pages artifact download করে exact deployed HTML/CSS/JS assets Chromium-এ source-rendered হয়েছে। Sandbox local-server navigation block করায় CSS, scripts ও local images in-memory HTML document-এ inline করা হয়েছিল; remote-hosted page-এ সরাসরি network browser navigation দাবি করা হচ্ছে না।

- 13টি HTML page × 14 viewport widths (320, 360, 390, 412, 600, 768, 820, 960, 1024, 1100, 1101, 1150, 1280, 1366px): 182 responsive checks; horizontal overflow 0।
- 13/13 page: meta description, canonical, favicon, main element ও single main H1; duplicate IDs 0।
- Intro initial visibility, main CTA while Intro visible, 5.45-second cleanup: PASS।
- Mobile hero experience card vs portrait caption: bounding-box overlap false।
- Mobile stat cards: separate 2-column grid cells; value/label separate; card overlap false।
- Navigation drawer open, More menu aria-expanded, Escape close/reset: PASS।
- Blue Enigma: 4 buttons, click update and keyboard next-signal update: PASS।
- Growth challenge: seven tasks, 100% completion, completion panel and reset to 0/7: PASS।
- Digital Profile Card email and vCard EMAIL line: PASS।
- Reduced-motion Intro exit, theme toggle, project category filter: PASS।
- Uncaught page runtime errors: 0।

## Search / repository
- sitemap.xml-এ 12 public URLs; Admin Demo বাদ। robots.txt sitemap reference করে।
- Admin Demo primary navigation-এ নেই এবং noindex, nofollow।
- Old backup files delete না করে _archive/ এ সংরক্ষিত; প্রয়োজনীয় style (1).css রাখা হয়েছে।

## Verification boundary
এই Chromium run GitHub Pages Actions-এর deployed artifact-এর source assets-এর উপর। Live domain-এর real-device/remote browser click-through এবং Lighthouse/Core Web Vitals score এই রিপোর্টে দাবি করা হয়নি। প্রকাশিত পরিবর্তন Android Chrome ও Desktop browser-এ cache-cleared smoke test করলে অতিরিক্ত confidence পাওয়া যাবে।
