# OHR Website — Optional Services Setup

The public portfolio works without these integrations. The services below are optional and require access to your own Cloudflare and Google accounts. Never put API keys or private tokens in this repository.

## 1. Portfolio AI assistant + guestbook + certificate registry

The current `cloudflare-worker.js` uses **Cloudflare Workers AI**. It does not use Gemini and does not require a `GEMINI_API_KEY`.

1. In Cloudflare, create a Worker and deploy the complete contents of `cloudflare-worker.js`.
2. Enable **Workers AI** and add a Workers AI binding named `AI` to the Worker.
3. Create three Cloudflare KV namespaces and bind them to the Worker with these exact variable names:
   - `GUESTBOOK` — public guestbook entries.
   - `CERTIFICATES` — challenge certificate records.
   - `RATE_LIMIT` — request rate-limit records (if using the rate-limit paths in this Worker).
4. Deploy the Worker and copy its HTTPS URL.
5. Open `advanced.js` in this repository and set `window.OHR_AI_ENDPOINT` to that Worker URL. Do not put any secret in this setting; it is a public endpoint.
6. Test AI replies, guestbook submission/listing and certificate verification separately. If a KV binding is missing, the Worker returns a clear configuration error for that feature.

Use Cloudflare's dashboard to manage bindings and inspect Worker logs. The GitHub connection used for this repository does not grant access to your Cloudflare account, so the Worker and KV setup must be completed in Cloudflare.

## 2. Optional global visitor analytics (Google Analytics 4)

1. Create a GA4 property and a Web data stream for `https://rihanrintaha43-coder.github.io`.
2. Copy the Measurement ID beginning with `G-`.
3. In `site.js`, replace the placeholder `G-XXXXXXXXXX` with that ID.
4. Deploy and verify events in the GA4 Realtime report.

The Insights page also shows browser-local activity where enabled. That data is stored only in the visitor's own browser and is not a global visitor counter.

## Privacy and limitations

- Cloudflare Workers AI, KV and Google Analytics are subject to provider quotas, terms and availability; free usage is not unlimited.
- Do not collect sensitive personal information in AI prompts, guestbook messages or analytics.
- Keep API keys and private credentials in provider-side secrets, never in browser JavaScript, HTML, Git commits or public chats.
- A GitHub Pages deployment does not deploy Cloudflare Worker changes automatically.
