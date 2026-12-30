# OHR Website — Free AI and Visitor Analytics Setup

This setup uses free-tier services. No paid subscription is required, but providers may apply free usage limits.

## 1. AI Assistant (Gemini + Cloudflare Worker)
1. Create a free Cloudflare account and open Workers & Pages.
2. Create a Worker and paste the contents of `cloudflare-worker.js`.
3. In the Worker settings, add a secret named `GEMINI_API_KEY`. Create the key in Google AI Studio. Do not paste the key into GitHub, this repository, or a public chat.
4. Deploy the Worker and copy its public URL.
5. In `advanced.js`, set `window.OHR_AI_ENDPOINT` to that Worker URL (the URL must be configured in the website before AI replies can work).

## 2. Global visitor analytics (Google Analytics 4)
1. Create a free Google Analytics account and a GA4 property for the website.
2. Add a Web data stream for `https://rihanrintaha43-coder.github.io`.
3. Copy the Measurement ID beginning with `G-`.
4. Add that ID to the website's analytics configuration in `site.js` (replace the placeholder `G-XXXXXXXXXX`).

## Privacy and limitations
- Gemini and GA4 have free-tier quotas and provider terms; free does not mean unlimited.
- GA4 reports aggregate visits and events. Ad blockers, consent choices, browser restrictions and network failures can prevent some visits from being recorded.
- Do not collect sensitive personal information in assistant questions or analytics events.
- The Gemini API key must remain a Cloudflare Worker secret. Never expose it in client-side JavaScript.
