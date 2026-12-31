(() => {
  const d = window.PORTFOLIO_DATA || {};
  // FREE SERVICE CONFIG — fill these two values after creating the free services.
  window.OHR_GA_MEASUREMENT_ID = "G-XXXXXXXXXX";
  window.OHR_AI_ENDPOINT = "https://ohraiassistant.rihan-rintaha43.workers.dev";
  const $ = id => document.getElementById(id);

  // Load the small responsive override without replacing the original stylesheet.
  if (!document.getElementById("ohr-responsive-update")) {
    const updateStyle = document.createElement("style");
    updateStyle.id = "ohr-responsive-update";
    updateStyle.textContent = "\n/* OHR RESPONSIVE WEBSITE UPDATE — dynamically loaded by site.js */\n:where(.org-card,.timeline-item,.education-card,.skill-card,.project-card,.contribution-card,\n.achievement-item,.principle-card,.gallery-feature,.extra-card,.testimonial-card,\n.info-panel,.org-detail,.digital-card) { box-sizing:border-box; min-width:0; }\n:where(.org-card,.timeline-item,.education-card,.skill-card,.project-card,.contribution-card,\n.principle-card,.extra-card,.testimonial-card,.info-panel,.org-detail,.digital-card) { overflow-wrap:anywhere; }\n.org-card { padding:clamp(22px,2.2vw,30px)!important; }\n.timeline-item { padding:24px 28px!important; }\n.education-card,.contribution-card,.project-card,.extra-card,.testimonial-card,\n.info-panel,.org-detail,.digital-card { padding:clamp(22px,2.2vw,30px)!important; }\n.skill-card { padding:clamp(22px,2.3vw,31px)!important; gap:clamp(15px,1.9vw,23px)!important; align-items:flex-start; }\n.skill-card > div { flex:1 1 auto; min-width:0; }\n.principle-card { padding:clamp(22px,2.3vw,31px)!important; gap:12px!important; min-height:0!important; }\n.achievement-item { padding:22px 18px!important; gap:18px!important; }\n.project-card .project-thumb { display:block; width:100%; height:auto; aspect-ratio:16/9; object-fit:cover; margin:0 0 16px; }\n.gallery-feature { grid-template-columns:minmax(145px,190px) minmax(0,1fr)!important; align-items:center; gap:clamp(18px,2.5vw,30px)!important; padding:clamp(18px,2vw,26px)!important; }\n.gallery-feature > img { display:block; width:min(100%,190px)!important; height:224px!important; max-height:224px!important; aspect-ratio:4/5; margin:0 auto; object-fit:cover; object-position:center 28%; border-radius:16px!important; }\n.gallery-feature > div { min-width:0; padding:8px 4px!important; }\n.heading-note,.page-intro,.hero-description,.org-card > p:not(.org-motto),\n.about-content > p:not(.eyebrow),.timeline-item > p,.education-card > p,.skill-card p,\n.project-card > p,.contribution-card > p,.achievement-item > p,.principle-card > p,\n.gallery-feature > div > p:last-child,.extra-card > p:not(.eyebrow),.testimonial-card > p,\n.info-panel > p:not(.eyebrow),.org-detail p:not(.org-detail-role),\n.contact-inner > p:not(.eyebrow),.digital-card > p,.challenge-item span {\n font-size:clamp(18px,calc(1.1vw + 13px),24px)!important; line-height:1.8!important;\n}\n.ohr-intro { min-height:100vh; min-height:100dvh; padding:clamp(18px,3vw,34px); }\n.ohr-intro-inner { width:min(640px,94vw); padding:clamp(16px,3vw,28px); }\n.ohr-intro-mark { width:108px!important; height:108px!important; border-radius:50%!important; margin:0 auto 32px!important; }\n.ohr-intro-mark:before { inset:-12px!important; border-radius:50%!important; }\n.ohr-intro-mark:after { inset:-26px!important; border-radius:50%!important; }\n.ohr-orbit { border-radius:50%!important; }\n.ohr-orbit-a { inset:-19px!important; }\n.ohr-orbit-b { inset:-31px!important; }\n.ohr-intro-name span { display:inline; }\n@media(max-width:820px) {\n .heading-note,.page-intro,.hero-description,.org-card > p:not(.org-motto),\n .about-content > p:not(.eyebrow),.timeline-item > p,.education-card > p,.skill-card p,\n .project-card > p,.contribution-card > p,.achievement-item > p,.principle-card > p,\n .gallery-feature > div > p:last-child,.extra-card > p:not(.eyebrow),.testimonial-card > p,\n .info-panel > p:not(.eyebrow),.contact-inner > p:not(.eyebrow) { font-size:19px!important; line-height:1.78!important; }\n .gallery-feature { grid-template-columns:minmax(125px,170px) minmax(0,1fr)!important; }\n .gallery-feature > img { width:min(100%,170px)!important; height:205px!important; max-height:205px!important; }\n .skill-card,.principle-card { padding:22px 23px!important; }\n}\n@media(max-width:560px) {\n .gallery-feature { grid-template-columns:1fr!important; gap:16px!important; padding:19px!important; text-align:left; }\n .gallery-feature > img { width:158px!important; height:196px!important; max-height:196px!important; }\n .gallery-feature > div { padding:2px 3px!important; }\n .skill-card,.principle-card,.org-card,.education-card,.project-card,.contribution-card,\n .extra-card,.testimonial-card,.info-panel { padding:20px 18px!important; }\n .timeline-item { padding:19px 18px!important; }\n .achievement-item { grid-template-columns:70px minmax(0,1fr)!important; gap:12px!important; }\n .ohr-intro-mark { width:92px!important; height:92px!important; margin-bottom:28px!important; }\n .ohr-intro-name { font-size:clamp(23px,7vw,31px)!important; }\n .ohr-intro-tagline { font-size:13px!important; }\n}\n";

    updateStyle.textContent += String.raw`
/* GHOST-LEADER-INSPIRED OHR DESIGN SYSTEM — original implementation */
:root {
  --ohr-brand: #2563eb;
  --ohr-brand-bright: #45b8ff;
  --ohr-brand-soft: #9bdcff;
  --ohr-panel-glass: color-mix(in srgb, var(--panel, #121d16) 78%, transparent);
  --ohr-ease: cubic-bezier(.2,.8,.2,1);
}
html { scroll-padding-top: 104px; -webkit-text-size-adjust: 100%; }
body { -webkit-font-smoothing: antialiased; }
.site-header {
  position: sticky; top: 0; z-index: 100;
  min-height: 78px; padding: 0 clamp(16px,4.5vw,64px);
  background: color-mix(in srgb, var(--bg, #080c09) 82%, transparent);
  border-bottom: 1px solid color-mix(in srgb, var(--line, #304333) 76%, transparent);
  backdrop-filter: blur(20px) saturate(1.22);
  -webkit-backdrop-filter: blur(20px) saturate(1.22);
  box-shadow: 0 8px 32px rgba(0,0,0,.08);
}
.brand { gap: 12px; text-decoration: none; }
.brand-mark {
  width: 42px; height: 42px; border-radius: 13px;
  border: 1px solid color-mix(in srgb, var(--ohr-brand-soft) 48%, var(--line, #304333));
  color: #f1fff6;
  background: linear-gradient(145deg, #176b48, #0d3828 72%, #071a14);
  box-shadow: 0 7px 24px rgba(40,122,80,.28), inset 0 1px 0 rgba(255,255,255,.18);
  font-size: 11px; letter-spacing: .8px;
}
.brand-name { font-size: 12px; letter-spacing: 1.3px; }
.main-nav { gap: clamp(7px,1.05vw,16px); }
.main-nav > a, .nav-group > a {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 10px 9px; border-radius: 10px;
  font-size: clamp(10px,.82vw,12px); font-weight: 600;
  color: var(--muted, #b0bca9);
  transition: color .2s, background .2s, transform .2s;
}
.main-nav > a:hover, .nav-group > a:hover,
.main-nav a.active {
  color: var(--text, #f4f6ef);
  background: color-mix(in srgb, var(--ohr-brand) 16%, transparent);
}
.main-nav a.active:after { display: none; }
.nav-group > a span { color: var(--ohr-brand-soft); }
.nav-menu {
  top: calc(100% + 9px); left: 0; min-width: 220px;
  padding: 9px; gap: 3px;
  background: var(--ohr-panel-glass);
  border: 1px solid var(--line, #304333);
  border-radius: 16px;
  box-shadow: 0 22px 60px rgba(0,0,0,.28);
  backdrop-filter: blur(20px);
}
.nav-menu a {
  display: block; padding: 10px 12px; border-radius: 9px;
  font-size: 12px; color: var(--muted, #b0bca9);
}
.nav-menu a:hover { background: color-mix(in srgb, var(--ohr-brand) 18%, transparent); color: var(--text, #f4f6ef); }
.header-action {
  padding: 10px 14px; border: 1px solid color-mix(in srgb, var(--ohr-brand-bright) 45%, var(--line, #304333));
  border-radius: 11px; font-size: 11px; font-weight: 700;
  background: color-mix(in srgb, var(--ohr-brand) 10%, transparent);
  transition: transform .25s var(--ohr-ease), background .25s;
}
.header-action:hover { transform: translateY(-2px); background: color-mix(in srgb, var(--ohr-brand) 20%, transparent); }
.menu-toggle {
  width: 42px; height: 42px; border-radius: 12px;
  border: 1px solid var(--line, #304333);
  background: var(--panel, #121d16); cursor: pointer;
}
.menu-toggle i { width: 19px; margin: 4px auto; border-radius: 2px; transition: transform .25s, opacity .2s; }
.menu-toggle[aria-expanded="true"] i:first-child { transform: translateY(6px) rotate(45deg); }
.menu-toggle[aria-expanded="true"] i:nth-child(2) { opacity: 0; }
.menu-toggle[aria-expanded="true"] i:last-child { transform: translateY(-6px) rotate(-45deg); }
.ohr-nav-scrim {
  position: fixed; inset: 78px 0 0; z-index: 88;
  border: 0; padding: 0; background: rgba(0,0,0,.48);
  backdrop-filter: blur(3px); opacity: 0; visibility: hidden;
  transition: opacity .28s, visibility .28s;
}
.ohr-nav-scrim.is-open { opacity: 1; visibility: visible; }
@media (min-width: 1101px) {
  .ohr-nav-scrim { display: none !important; }
}
@media (max-width: 1100px) {
  .site-header { min-height: 72px; padding: 0 18px; gap: 12px; }
  .menu-toggle { display: block; order: 3; }
  .theme-toggle { margin-left: auto; }
  .header-action { display: none; }
  .main-nav {
    position: fixed !important; z-index: 101;
    left: 12px; top: 82px; bottom: 12px;
    width: min(86vw, 360px); height: auto; max-height: calc(100dvh - 94px);
    display: flex !important; flex-direction: column; align-items: stretch;
    justify-content: flex-start; gap: 4px; overflow-y: auto; overscroll-behavior: contain;
    padding: 18px 14px calc(22px + env(safe-area-inset-bottom)) !important;
    border: 1px solid var(--line, #304333); border-radius: 22px;
    background: var(--panel, #121d16);
    box-shadow: 0 26px 80px rgba(0,0,0,.42);
    transform: translateX(calc(-100% - 24px)); opacity: 0; visibility: hidden;
    transition: transform .34s var(--ohr-ease), opacity .25s, visibility .34s;
  }
  .main-nav.open { transform: translateX(0); opacity: 1; visibility: visible; }
  .main-nav > a, .nav-group > a {
    width: 100%; min-height: 44px; padding: 12px 14px;
    border-radius: 12px; font-size: 14px; justify-content: space-between;
  }
  .nav-group { width: 100%; }
  .nav-menu {
    position: static; min-width: 0; width: 100%; margin: 5px 0 8px;
    padding: 7px; border-radius: 13px; box-shadow: none;
    background: color-mix(in srgb, var(--bg, #080c09) 70%, transparent);
  }
  .nav-menu a { padding: 11px 12px; font-size: 13px; }
}
@media (max-width: 560px) {
  .site-header { min-height: 68px; }
  .brand-mark { width: 38px; height: 38px; }
  .brand-name { font-size: 9px; letter-spacing: .65px; }
  .ohr-nav-scrim { inset: 68px 0 0; }
  .main-nav { top: 76px; max-height: calc(100dvh - 88px); }
}
.card {
  position: relative; isolation: isolate;
  transition: transform .3s var(--ohr-ease), box-shadow .3s, border-color .3s;
}
.card::before {
  content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
  background: radial-gradient(300px circle at var(--ohr-mx,50%) var(--ohr-my,0%),
    color-mix(in srgb, var(--ohr-brand-bright) 12%, transparent), transparent 70%);
  opacity: 0; transition: opacity .3s;
}
.card:hover::before { opacity: 1; }
.card:hover { transform: translateY(-4px); }
.page-hero {
  position: relative; isolation: isolate; overflow: hidden;
  background:
    radial-gradient(ellipse at 84% 8%, color-mix(in srgb, var(--ohr-brand) 20%, transparent), transparent 52%),
    linear-gradient(180deg, color-mix(in srgb, var(--panel, #121d16) 32%, transparent), transparent);
}
.page-hero::after {
  content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; opacity: .16;
  background-image: linear-gradient(var(--line, #304333) 1px, transparent 1px),
                    linear-gradient(90deg, var(--line, #304333) 1px, transparent 1px);
  background-size: 38px 38px;
  mask-image: radial-gradient(ellipse at 78% 15%, #000, transparent 68%);
}
.hero { isolation: isolate; }
.hero::before { opacity: .75; }
.hero-glow { filter: blur(70px); }
.hero-orbit { border-color: color-mix(in srgb, var(--ohr-brand-soft) 48%, transparent); }
.hero-orbit.outer { border-color: color-mix(in srgb, var(--ohr-brand-bright) 22%, transparent); }
.hero-photo { box-shadow: 0 28px 90px rgba(0,0,0,.32), 0 0 40px color-mix(in srgb, var(--ohr-brand) 18%, transparent); }
.section-heading { align-items: flex-end; }
.section-heading h2, .page-title { letter-spacing: -.035em; }
.heading-note, .page-intro { max-width: 440px; }
.org-card, .skill-card, .principle-card, .project-card, .contribution-card,
.education-card, .extra-card, .testimonial-card, .info-panel, .org-detail,
.digital-card, .gallery-feature, .timeline-item {
  border-radius: 18px;
}
.project-card .project-thumb {
  display: block; width: 100%; height: auto; aspect-ratio: 16 / 9;
  object-fit: cover; border-radius: 12px; background: var(--panel, #121d16);
}
.project-card .project-thumb.image-fallback { display: none; }
.project-filters {
  display: flex; gap: 8px; overflow-x: auto; padding: 4px 2px 14px;
  margin: 0 0 10px; scrollbar-width: none;
}
.project-filters::-webkit-scrollbar { display: none; }
.project-filter {
  flex: 0 0 auto; border: 1px solid var(--line, #304333);
  border-radius: 999px; background: var(--panel, #121d16);
  color: var(--muted, #b0bca9); padding: 9px 16px;
  font: 700 11px Manrope, sans-serif; cursor: pointer;
  transition: color .2s, border-color .2s, background .2s, transform .2s;
}
.project-filter:hover { transform: translateY(-2px); border-color: var(--ohr-brand-bright); color: var(--text, #f4f6ef); }
.project-filter[aria-pressed="true"] { color: #fff; border-color: var(--ohr-brand); background: linear-gradient(120deg,var(--ohr-brand),var(--ohr-brand-bright)); }
.project-card[hidden] { display: none !important; }
.digital-qr {
  display: flex; align-items: center; gap: 16px; flex-wrap: wrap;
  margin-top: 22px; padding: 14px; border: 1px solid color-mix(in srgb, var(--ohr-brand-bright) 32%, var(--line, #304333));
  border-radius: 14px; background: rgba(255,255,255,.035);
}
.digital-qr img {
  display: block; width: 116px; height: 116px; padding: 7px;
  border-radius: 10px; background: #fff; object-fit: contain;
}
.digital-qr p { max-width: 250px; margin: 0; color: var(--muted, #b0bca9); font-size: 13px; line-height: 1.65; }
.ohr-challenge-ring {
  display: flex; align-items: center; gap: 18px; margin: 18px 0 20px;
  padding: 15px 17px; border: 1px solid var(--line, #304333);
  border-radius: 16px; background: rgba(255,255,255,.025);
}
.ohr-challenge-ring svg { width: 94px; height: 94px; flex: 0 0 94px; transform: rotate(-90deg); }
.ohr-challenge-ring circle { fill: none; stroke-width: 8; }
.ohr-challenge-ring .track { stroke: color-mix(in srgb, var(--muted, #b0bca9) 20%, transparent); }
.ohr-challenge-ring .progress {
  stroke: var(--ohr-brand-bright); stroke-linecap: round;
  stroke-dasharray: 276.46; stroke-dashoffset: 276.46;
  transition: stroke-dashoffset .65s var(--ohr-ease);
}
.ohr-challenge-ring .ring-value {
  transform: rotate(90deg); transform-origin: 50% 50%;
  fill: var(--text, #f4f6ef); font: 800 18px Manrope, sans-serif;
}
.ohr-challenge-ring strong { display: block; color: var(--text, #f4f6ef); font: 800 15px Manrope, sans-serif; }
.ohr-challenge-ring small { display: block; margin-top: 5px; color: var(--muted, #b0bca9); font-size: 12px; line-height: 1.6; }
.ohr-page-loader {
  position: fixed; inset: 0; z-index: 99990; display: grid; place-items: center;
  background: #06100b; color: #eef7f1; opacity: 1; visibility: visible;
  transition: opacity .45s ease, visibility .45s ease;
}
.ohr-page-loader.is-hidden { opacity: 0; visibility: hidden; pointer-events: none; }
.ohr-page-loader-inner { display: grid; justify-items: center; gap: 17px; text-align: center; padding: 24px; }
.ohr-page-loader-mark {
  width: 64px; height: 64px; display: grid; place-items: center; position: relative;
  border-radius: 19px; color: white; font: 900 15px Manrope, sans-serif; letter-spacing: 1px;
  background: linear-gradient(135deg,#287a50,#143d2c);
  box-shadow: 0 12px 40px rgba(40,122,80,.28);
}
.ohr-page-loader-mark::before, .ohr-page-loader-mark::after {
  content: ""; position: absolute; inset: -9px; border: 1.5px solid #79d6ab;
  border-top-color: transparent; border-radius: 50%; animation: ohrPageSpin 1.2s linear infinite;
}
.ohr-page-loader-mark::after { inset: -16px; border-color: #3fae7c66; border-bottom-color: #8ce6bc; animation-direction: reverse; animation-duration: 1.8s; }
.ohr-page-loader-label { color: #c9e9d8; font: 700 10px Manrope, sans-serif; letter-spacing: 2.4px; }
@keyframes ohrPageSpin { to { transform: rotate(360deg); } }
.site-footer {
  padding: 28px clamp(18px,5vw,72px);
  border-top: 1px solid var(--line, #304333);
  background: color-mix(in srgb, var(--panel, #121d16) 40%, transparent);
}
.back-top { z-index: 120; border-radius: 13px; backdrop-filter: blur(12px); }
@media(max-width:820px) {
  .section-heading { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; }
  .heading-note,.page-intro { max-width: 100%; }
  .ohr-challenge-ring { gap: 13px; }
}
@media(max-width:560px) {
  .ohr-challenge-ring { padding: 12px; gap: 11px; }
  .ohr-challenge-ring svg { width: 78px; height: 78px; flex-basis: 78px; }
  .digital-qr { align-items: flex-start; }
  .digital-qr img { width: 100px; height: 100px; }
  .page-hero { padding-top: 58px; }
}
@media(prefers-reduced-motion:reduce) {
  .ohr-page-loader-mark::before,.ohr-page-loader-mark::after { animation: none; }
  .card,.card::before,.nav-menu,.main-nav { transition-duration: .01ms !important; }
}
`;

    updateStyle.textContent += String.raw`
.ohr-challenge-completion {
  margin-top: 18px; padding: 20px; border-radius: 16px;
  border: 1px solid color-mix(in srgb, var(--ohr-brand-bright) 45%, var(--line, #304333));
  background: linear-gradient(145deg, color-mix(in srgb, var(--ohr-brand) 17%, var(--panel, #121d16)), var(--panel, #121d16));
}
.ohr-challenge-completion[hidden] { display:none !important; }
.ohr-challenge-completion > strong { display:block; color:var(--text,#f4f6ef); font:800 17px Manrope,sans-serif; }
.ohr-challenge-completion > p { margin:7px 0 15px; color:var(--muted,#b0bca9); font-size:13px; line-height:1.7; }
.ohr-challenge-actions { display:flex; flex-wrap:wrap; gap:9px; }
.ohr-challenge-actions .btn { cursor:pointer; border:0; }
`;

    updateStyle.textContent += String.raw`
/* FINAL OHR BLUE REPAIR LAYER — intentionally last to resolve legacy overrides */
:root {
  --bg: #071A14; --bg-soft: #0B241B; --panel: #102A21; --panel-2: #15382B;
  --line: #294B3B; --text: #F4F1E8; --muted: #C7D0C4; --muted-2: #9AAE9D;
  --accent: #D6B76A; --accent-2: #B99545; --cyan: #35B879;
  --ohr-brand: #176B48; --ohr-brand-bright: #35B879; --ohr-brand-soft: #D6B76A;
}
html[data-theme="dark"] { color-scheme: dark; }
body { overflow-wrap: break-word; }
:where(.org-card,.timeline-item,.education-card,.skill-card,.project-card,.contribution-card,
 .achievement-item,.principle-card,.gallery-feature,.extra-card,.testimonial-card,
 .info-panel,.org-detail,.digital-card) { min-width:0; box-sizing:border-box; }
:where(.org-card,.timeline-item,.education-card,.skill-card,.project-card,.contribution-card,
 .achievement-item,.principle-card,.gallery-feature,.extra-card,.testimonial-card,
 .info-panel,.org-detail,.digital-card) > * { min-width:0; overflow-wrap:anywhere; }
.heading-note,.page-intro,.hero-description,.org-card > p:not(.org-motto),
.about-content > p:not(.eyebrow),.timeline-item > p,.education-card > p,.skill-card p,
.project-card > p,.contribution-card > p,.achievement-item > p,.principle-card > p,
.gallery-feature > div > p:last-child,.extra-card > p:not(.eyebrow),.testimonial-card > p,
.info-panel > p:not(.eyebrow),.org-detail p:not(.org-detail-role),
.contact-inner > p:not(.eyebrow),.digital-card > p,.challenge-item span {
  font-size:clamp(17px,1.35vw + 11px,22px)!important; line-height:1.78!important;
}
.org-card,.education-card,.project-card,.contribution-card,.extra-card,.testimonial-card,
.info-panel,.org-detail,.digital-card { padding:clamp(20px,2.2vw,30px)!important; gap:clamp(12px,1.5vw,20px); }
.skill-card,.principle-card { padding:clamp(20px,2.2vw,30px)!important; gap:14px!important; }
.timeline-item { padding:clamp(19px,2vw,28px)!important; }
.achievement-item { padding:clamp(18px,2vw,24px)!important; gap:clamp(12px,1.6vw,20px)!important; }
.gallery-feature { grid-template-columns:minmax(130px,180px) minmax(0,1fr)!important; gap:clamp(16px,2.5vw,28px)!important; padding:clamp(18px,2vw,26px)!important; }
.gallery-feature > img { width:min(100%,180px)!important; height:auto!important; aspect-ratio:4/5!important; max-height:230px!important; object-fit:cover!important; object-position:center 28%; margin-inline:auto!important; }
.project-card .project-thumb { width:100%; height:auto; aspect-ratio:16/9; object-fit:cover; border-radius:12px; }
.project-card:has(.project-thumb[src$="blue-enigma-mark.svg"]) .project-thumb { object-fit:contain; background:#071a36; padding:12px; }
.site-header { background:color-mix(in srgb,var(--bg) 88%,transparent); border-color:var(--line); }
.brand-mark { color:#bce8ff; border-color:#368ed2; background:linear-gradient(145deg,#143b68,#0b1d36); }
.header-action,.btn-primary,.btn-blue { color:#071A14; border-color:#D6B76A; background:linear-gradient(125deg,#E2C982,#D6B76A 52%,#B99545); }
.ohr-intro-skip { margin-top:18px; min-height:40px; padding:8px 15px; border:1px solid #68c9ff88; border-radius:999px; color:#d9f3ff; background:#0b2a4b99; font:600 12px Manrope,sans-serif; cursor:pointer; }
.ohr-intro-skip:focus-visible,.menu-toggle:focus-visible,a:focus-visible,button:focus-visible { outline:3px solid #78ceff; outline-offset:3px; }
.ohr-intro { z-index:9999; }
.ohr-intro-mark { border-radius:50%; }
.ohr-orbit-a { border-color:#78d7ff!important; }
.ohr-orbit-b { border-color:#3c8df0!important; }
@media(max-width:820px) {
 .heading-note,.page-intro,.hero-description,.org-card > p:not(.org-motto),
 .about-content > p:not(.eyebrow),.timeline-item > p,.education-card > p,.skill-card p,
 .project-card > p,.contribution-card > p,.achievement-item > p,.principle-card > p,
 .gallery-feature > div > p:last-child,.extra-card > p:not(.eyebrow),.testimonial-card > p,
 .info-panel > p:not(.eyebrow),.contact-inner > p:not(.eyebrow) { font-size:17px!important; }
 .gallery-feature { grid-template-columns:minmax(110px,150px) minmax(0,1fr)!important; }
 .gallery-feature > img { width:min(100%,150px)!important; }
 .site-header { gap:10px; }
 .brand-name { max-width:calc(100vw - 155px); white-space:normal; line-height:1.2; }
 .header-action { display:none; }
}
@media(max-width:560px) {
 .gallery-feature { grid-template-columns:minmax(0,1fr)!important; text-align:left; }
 .gallery-feature > img { width:min(100%,156px)!important; max-height:196px!important; }
 .skill-card,.principle-card,.org-card,.education-card,.project-card,.contribution-card,
 .extra-card,.testimonial-card,.info-panel { padding:19px 17px!important; }
 .timeline-item { padding:18px 17px!important; }
 .achievement-item { grid-template-columns:64px minmax(0,1fr)!important; }
 .hero-actions { display:flex; flex-wrap:wrap; gap:12px!important; }
 .hero-actions > * { min-width:0; }
 .hero-role { max-width:100%; overflow-wrap:anywhere; }
 .ohr-intro-inner { width:min(94vw,520px); }
 .ohr-intro-mark { width:92px!important; height:92px!important; }
}
@media(prefers-reduced-motion:reduce) {
 html { scroll-behavior:auto!important; }
 *,*::before,*::after { animation-duration:.01ms!important; animation-iteration-count:1!important; transition-duration:.01ms!important; }
 .ohr-intro { animation:none!important; }
}
`;

    updateStyle.textContent += String.raw`

/* OHR EMERALD + CHAMPAGNE — final runtime overrides */
:root{--bg:#071A14;--bg-soft:#0B241B;--panel:#102A21;--panel-2:#15382B;--line:#294B3B;--text:#F4F1E8;--muted:#C7D0C4;--muted-2:#9AAE9D;--accent:#D6B76A;--accent-2:#B99545;--cyan:#35B879;--ohr-brand:#176B48;--ohr-brand-bright:#35B879;--ohr-brand-soft:#D6B76A}
.site-header{background:color-mix(in srgb,#071A14 91%,transparent)!important;border-color:#294B3B!important}
.brand-mark{color:#F4F1E8!important;border-color:#D6B76A!important;background:linear-gradient(145deg,#176B48,#0D3828 72%,#071A14)!important;box-shadow:0 7px 24px rgba(53,184,121,.2),inset 0 1px 0 rgba(255,255,255,.18)!important}
.brand-name em,.eyebrow,.section-index,.page-kicker,.project-category,.timeline-date,.article-category{color:#D6B76A!important}
.main-nav>a:hover,.nav-group>a:hover,.main-nav a.active,.nav-menu a:hover{color:#F4F1E8!important;background:rgba(214,183,106,.12)!important}
.nav-menu{background:#102A21!important;border-color:#42664F!important}
.header-action,.btn-primary,.btn-blue{color:#071A14!important;border-color:#D6B76A!important;background:linear-gradient(125deg,#E2C982,#D6B76A 52%,#B99545)!important;box-shadow:0 9px 26px rgba(185,149,69,.18)!important}
.btn-outline{color:#E9D7A5!important;border-color:#806B3B!important;background:rgba(214,183,106,.045)!important}
.btn-outline:hover{background:rgba(214,183,106,.12)!important}
.section-heading h2 span,.page-title span,.hero-tagline,.hero h1 span,.contact-inner h2 span{color:#D6B76A!important}
.text-link,.footer-top,.contact-list-link,.project-visit,.org-visit,.contact-email-big{color:#E2C982!important}
.card,.org-card,.skill-card,.project-card,.principle-card,.education-card,.timeline-item,.info-panel,.extra-card,.testimonial-card,.org-detail,.digital-card,.achievement-item,.contact-premium-card{border-color:#294B3B!important;background:linear-gradient(145deg,#15382B,#102A21 74%,#0D241B)!important;box-shadow:0 12px 34px rgba(0,0,0,.18),inset 0 1px 0 rgba(214,183,106,.045)!important}
.card:hover,.org-card:hover,.skill-card:hover,.project-card:hover,.principle-card:hover,.education-card:hover,.extra-card:hover{border-color:rgba(214,183,106,.56)!important;box-shadow:0 18px 42px rgba(0,0,0,.24),0 0 24px rgba(53,184,121,.07)!important}
.hero-orbit,.about-orbit{border-color:rgba(214,183,106,.44)!important}.hero-orbit.outer{border-color:rgba(53,184,121,.26)!important}
.photo-caption,.hero-float,.hero-count{border-color:rgba(214,183,106,.3)!important;background:rgba(7,26,20,.88)!important}
.float-icon,.stat strong,.achievement-year,.skill-number,.project-index,.org-code{color:#D6B76A!important}
.ticker{background:#102A21!important;color:#D6B76A!important}
.guiding-section,.contact-section{background:radial-gradient(ellipse at 50% 0%,rgba(53,184,121,.12),transparent 58%),#0B241B!important}
.ohr-intro-screen{background:#071A14!important;color:#F4F1E8!important}
.ohr-intro-screen::before{background:radial-gradient(ellipse at 50% 42%,rgba(53,184,121,.23),transparent 42%),radial-gradient(circle at 14% 18%,rgba(214,183,106,.11),transparent 29%),radial-gradient(circle at 88% 84%,rgba(53,184,121,.12),transparent 30%),linear-gradient(145deg,#071A14,#0B241B 52%,#04110C)!important}
.ohr-intro-screen::after{background-image:linear-gradient(rgba(214,183,106,.15) 1px,transparent 1px),linear-gradient(90deg,rgba(214,183,106,.15) 1px,transparent 1px)!important}
.ohr-intro-atmosphere span{background:#35B879!important}.ohr-intro-atmosphere span:nth-child(2){background:#D6B76A!important}
.ohr-intro-logo{color:#F4F1E8!important;border-color:rgba(214,183,106,.72)!important;background:linear-gradient(145deg,#1A7952,#105037 58%,#071A14)!important;box-shadow:0 15px 58px rgba(53,184,121,.27),inset 0 1px 0 rgba(255,255,255,.28)!important}
.ohr-intro-orbit{border-color:rgba(214,183,106,.42)!important}.ohr-intro-orbit-a{border-top-color:#F0DCA7!important;border-right-color:#35B879!important}
.ohr-intro-orbit-a i,.ohr-intro-orbit-b i{background:#D6B76A!important;box-shadow:0 0 15px 3px rgba(214,183,106,.55)!important}
.ohr-intro-overline,.ohr-intro-name span{color:#D6B76A!important}.ohr-intro-name,.ohr-intro-tagline{color:#F4F1E8!important}
.ohr-intro-progress{background:rgba(214,183,106,.2)!important}.ohr-intro-progress i{background:linear-gradient(90deg,#35B879,#D6B76A)!important}
.ohr-intro-skip{color:#E9D7A5!important;border-color:rgba(214,183,106,.36)!important;background:rgba(16,42,33,.76)!important}
.menu-toggle,.theme-toggle{border-color:#294B3B!important;background:#102A21!important}.menu-toggle i{background:#E2C982!important}
.ohr-cursor-glow{background:radial-gradient(circle,rgba(53,184,121,.13),rgba(214,183,106,.05) 36%,transparent 72%)!important}
.enigma-hero,.signal-room,.signal-display,.enigma-manifesto{background-color:#071A14!important;color:#F4F1E8!important}
.enigma-hero h1 span,.enigma-manifesto h2 span,.enigma-overline,.signal-kicker{color:#D6B76A!important}
.enigma-orbit,.signal-visual-ring{border-color:rgba(214,183,106,.42)!important}
.signal-visual-core{color:#E2C982!important;background:#102A21!important;border-color:#D6B76A!important}
.enigma-dot,.signal-particle{background:#35B879!important;box-shadow:0 0 15px rgba(53,184,121,.5)!important}
::selection{background:rgba(214,183,106,.3);color:#F4F1E8}:focus-visible{outline-color:#E2C982!important}

`;

    updateStyle.textContent += String.raw\`
/* MOBILE MENU FIX: backdrop-filter on sticky header traps fixed nav inside header */
@media (max-width: 1100px) {
  .site-header {
    -webkit-backdrop-filter: none !important;
    backdrop-filter: none !important;
    overflow: visible !important;
  }
  .main-nav,
  .main-nav.open {
    position: fixed !important;
    left: 12px !important;
    right: auto !important;
    top: calc(76px + env(safe-area-inset-top)) !important;
    bottom: max(12px, env(safe-area-inset-bottom)) !important;
    width: min(88vw, 360px) !important;
    height: auto !important;
    max-height: calc(100dvh - 92px) !important;
    box-sizing: border-box !important;
    overflow-x: hidden !important;
    overflow-y: auto !important;
    transform: translateX(calc(-100% - 28px)) !important;
    opacity: 0 !important;
    visibility: hidden !important;
    pointer-events: none !important;
  }
  .main-nav.open {
    transform: translateX(0) !important;
    opacity: 1 !important;
    visibility: visible !important;
    pointer-events: auto !important;
  }
  .ohr-nav-scrim {
    position: fixed !important;
    inset: 68px 0 0 !important;
    z-index: 10000 !important;
  }
  .site-header { z-index: 10001 !important; }
  .main-nav { z-index: 10003 !important; }
}
@media (max-width: 560px) {
  .main-nav,
  .main-nav.open {
    top: calc(76px + env(safe-area-inset-top)) !important;
    max-height: calc(100dvh - 88px) !important;
  }
}
\`;
    document.head.appendChild(updateStyle);
  }

  const header = `<a class="brand" href="index.html"><span class="brand-mark">OHR</span><span class="brand-name">OMAYER HASAN RIHAN<em>.</em></span></a>
  <button class="menu-toggle" id="menu-toggle" aria-label="Toggle navigation" aria-controls="main-nav" aria-expanded="false"><i></i><i></i><i></i></button>
  <nav class="main-nav" id="main-nav" aria-label="Main navigation">
  <a href="index.html" data-nav="home">Home</a><a href="about.html" data-nav="about">About</a>
  <div class="nav-group"><a href="organizations.html" data-nav="organizations">Organizations <span>⌄</span></a><div class="nav-menu"><a href="organizations.html#tvbd">TalentVerse Bangladesh</a><a href="organizations.html#ovilashi">Ovilashi Foundation</a><a href="organizations.html#vya">Visionary Youth Alliance</a></div></div>
  <a href="index.html#education" data-nav="education">Education</a><a href="index.html#skills" data-nav="skills">Skills</a>
  <a href="projects.html" data-nav="projects">Projects</a><a href="achievements.html" data-nav="achievements">Achievements</a><a href="blog.html" data-nav="blog">Notes</a><a href="contact.html" data-nav="contact">Contact</a>
  <div class="nav-group"><a href="#" class="nav-more" aria-expanded="false">More <span>⌄</span></a><div class="nav-menu"><a href="gallery.html">Gallery</a><a href="cv.html">CV / Print</a><a href="blue-enigma.html">✦ Blue Enigma</a><a href="card.html">Digital Profile Card</a><a href="challenge.html">7-Day Growth Challenge</a><a href="insights.html">Insights & Verification</a></div></div></nav>
  <button class="theme-toggle" id="theme-toggle" type="button" aria-label="Switch to light theme" title="Switch theme">
    <svg class="sun-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>
    <svg class="moon-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 15.2A8.5 8.5 0 0 1 8.8 3.6 8.7 8.7 0 1 0 20.4 15.2Z"/></svg>
  </button><a class="header-action" href="contact.html">Let's Connect <span>↗</span></a>`;
  const footer = `<a class="brand" href="index.html"><span class="brand-mark">OHR</span><span class="brand-name">OMAYER HASAN RIHAN<em>.</em></span></a><p>© <span id="footer-year"></span> Omayer Hasan Rihan · <a href="${d.email ? `mailto:${d.email}` : "contact.html"}">${d.email ? "Email" : "Contact"}</a></p><a class="footer-top" href="#top">Back to top ↑</a>`;

  document.querySelectorAll("[data-site-header]").forEach(x => x.innerHTML = header);
  document.querySelectorAll("[data-site-footer]").forEach(x => x.innerHTML = footer);
  if ($("footer-year")) $("footer-year").textContent = new Date().getFullYear();

  // Theme switch: dark is the default; remember the visitor's choice.
  const themeButton = $("theme-toggle");
  const setTheme = mode => {
    document.documentElement.dataset.theme = mode;
    try { localStorage.setItem("ohr-theme", mode); } catch (e) {}
    if (themeButton) {
      const next = mode === "dark" ? "light" : "dark";
      themeButton.setAttribute("aria-label", "Switch to " + next + " theme");
      themeButton.setAttribute("title", "Switch to " + next + " theme");
    }
  };
  let savedTheme = "dark";
  try { savedTheme = localStorage.getItem("ohr-theme") || "dark"; } catch (e) {}
  setTheme(savedTheme === "light" ? "light" : "dark");
  themeButton?.addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

  // Home intro is static HTML and runs independently before this shared controller.
  if (document.body.dataset.page !== "home") {
    const loader = document.createElement("div");
    loader.className = "ohr-page-loader";
    loader.setAttribute("aria-hidden", "true");
    loader.innerHTML = `<div class="ohr-page-loader-inner">
      <div class="ohr-page-loader-mark">OHR</div>
      <div class="ohr-page-loader-label">OMAYER HASAN RIHAN</div>
    </div>`;
    document.body.appendChild(loader);
    let loaderClosed = false;
    const finishPageLoader = () => {
      if (loaderClosed) return;
      loaderClosed = true;
      loader.classList.add("is-hidden");
      setTimeout(() => loader.remove(), 520);
    };
    window.addEventListener("load", () => setTimeout(finishPageLoader, 120), { once: true });
    setTimeout(finishPageLoader, 1500);
  }

  if (!$("skip-to-content") && $("main")) {
    const skip = document.createElement("a");
    skip.id = "skip-to-content";
    skip.className = "skip-link";
    skip.href = "#main-content";
    skip.textContent = "Skip to content";
    const main = $("main");
    main.id = main.id || "main-content";
    document.body.insertBefore(skip, document.body.firstChild);
  }

  const menu = $("menu-toggle"), nav = $("main-nav");
  const navScrim = document.createElement("button");
  navScrim.className = "ohr-nav-scrim";
  navScrim.type = "button";
  navScrim.setAttribute("aria-label", "Close navigation menu");
  document.body.appendChild(navScrim);
  const closeNavigation = () => {
    nav?.classList.remove("open");
    nav?.querySelectorAll(".nav-group.open").forEach(group => group.classList.remove("open"));
    nav?.querySelectorAll(".nav-more").forEach(link => link.setAttribute("aria-expanded", "false"));
    menu?.setAttribute("aria-expanded", "false");
    navScrim.classList.remove("is-open");
    document.body.classList.remove("ohr-menu-open");
  };
  const openNavigation = () => {
    if (!nav) return;
    nav.classList.add("open");
    menu?.setAttribute("aria-expanded", "true");
    navScrim.classList.add("is-open");
    document.body.classList.add("ohr-menu-open");
  };
  menu?.addEventListener("click", () => nav?.classList.contains("open") ? closeNavigation() : openNavigation());
  navScrim.addEventListener("click", closeNavigation);
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeNavigation(); });
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", e => {
    if (a.classList.contains("nav-more")) {
      e.preventDefault();
      const group = a.parentElement;
      const expanded = group.classList.toggle("open");
      a.setAttribute("aria-expanded", String(expanded));
      return;
    }
    if (!a.closest(".nav-menu")) closeNavigation();
  }));

  const page = document.body.dataset.page;
  nav?.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === page));
  const line = $("read-progress"), back = $("back-top");
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (line) line.style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
    back?.classList.toggle("show", scrollY > 450);
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  back?.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  function revealAll() {
    const list = document.querySelectorAll(".reveal:not([data-reveal-bound])");
    if (!("IntersectionObserver" in window)) { list.forEach(x => x.classList.add("visible")); }
    else {
      const io = window.__rihanFinalObserver || (window.__rihanFinalObserver = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
      }, { threshold: .12, rootMargin: "0px 0px -30px 0px" }));
      list.forEach(x => { x.dataset.revealBound = "1"; io.observe(x); });
    }
    document.querySelectorAll(".card:not([data-ohr-spotlight])").forEach(card => {
      card.dataset.ohrSpotlight = "1";
      card.addEventListener("pointermove", e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--ohr-mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--ohr-my", `${e.clientY - r.top}px`);
      }, { passive: true });
    });
  }
  revealAll();
  new MutationObserver(revealAll).observe(document.body, { childList: true, subtree: true });

  function addSocials(id) {
    const root = $(id); if (!root) return;
    (d.socials || []).filter(x => x.url).forEach(s => {
      const a = document.createElement("a"); a.href = s.url; a.textContent = s.label;
      if (!s.url.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
      root.append(a);
    });
  }
  ["hero-socials", "contact-social-links", "card-socials"].forEach(addSocials);
  if ($("email-display")) $("email-display").textContent = d.email ? ("Public email: " + d.email) : "A public email address has not been added yet.";
  document.querySelectorAll("[data-contact-email]").forEach(el => {
    if (d.email) {
      el.textContent = d.email;
      if (el.tagName === "A") el.href = "mailto:" + d.email;
    } else if (el.tagName === "A") {
      el.href = "contact.html";
      el.textContent = "Contact page";
    }
  });
  document.querySelectorAll("[data-contact-email-action]").forEach(el => {
    el.href = d.email ? ("mailto:" + d.email + "?subject=Portfolio%20Enquiry") : "contact.html";
  });

  const image = $("profile-photo"), fallback = $("photo-fallback");
  if (image) {
    const defaultPhoto = new URL("./profile-rihan-new.jpg", document.baseURI).href;
    const requestedPhoto = String(d.photo || "./profile-rihan-new.jpg").trim();
    let photoUrl = defaultPhoto;
    try { photoUrl = new URL(requestedPhoto, document.baseURI).href; } catch (_) {}
    image.loading = "eager";
    image.decoding = "async";
    image.fetchPriority = "high";
    image.style.display = "block";
    image.onerror = () => {
      if (image.dataset.ohrRetry !== "1" && image.src !== defaultPhoto) {
        image.dataset.ohrRetry = "1";
        image.src = defaultPhoto;
        return;
      }
      image.style.display = "none";
      if (fallback) fallback.style.display = "grid";
    };
    image.onload = () => {
      image.style.display = "block";
      if (fallback) fallback.style.display = "none";
    };
    image.src = photoUrl;
  }

  const quotes = d.quotes || []; let qi = 0;
  $("next-quote")?.addEventListener("click", () => {
    if (!quotes.length) return; qi = (qi + 1) % quotes.length;
    const target = $("daily-quote"); if (target) target.textContent = quotes[qi];
  });

  const form = $("contact-form");
  form?.addEventListener("submit", e => {
    e.preventDefault(); const status = $("form-status");
    if (!d.email) { if (status) status.textContent = "A public contact email has not been added yet."; return; }
    const name = form.elements.fullName.value.trim(), reply = form.elements.replyEmail.value.trim(), message = form.elements.message.value.trim();
    const subject = encodeURIComponent("Portfolio enquiry from " + name);
    const body = encodeURIComponent(`Name: ${name}\nReply email: ${reply}\n\n${message}`);
    location.href = `mailto:${d.email}?subject=${subject}&body=${body}`;
    if (status) status.textContent = "Opening your email application…";
  });

  $("copy-profile-link")?.addEventListener("click", async () => {
    const status = $("card-status");
    try { await navigator.clipboard.writeText(location.href); if (status) status.textContent = "Profile link copied."; }
    catch (e) { if (status) status.textContent = location.href; }
  });
  $("share-profile")?.addEventListener("click", async () => {
    const payload = { title: d.name || "Omayer Hasan Rihan", text: d.tagline || "Personal profile", url: location.href };
    if (navigator.share) { try { await navigator.share(payload); } catch (e) {} }
    else { try { await navigator.clipboard.writeText(location.href); if ($("card-status")) $("card-status").textContent = "Profile link copied."; } catch (e) { if ($("card-status")) $("card-status").textContent = location.href; } }
  });
  $("download-vcard")?.addEventListener("click", () => {
    const rows = ["BEGIN:VCARD", "VERSION:3.0", `FN:${d.name || "Omayer Hasan Rihan"}`, `TITLE:${d.role || "President, TalentVerse Bangladesh"}`];
    if (d.email) rows.push(`EMAIL:${d.email}`); rows.push("END:VCARD");
    const blob = new Blob([rows.join("\r\n")], { type: "text/vcard" }), url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = "Omayer-Hasan-Rihan.vcf"; a.click(); URL.revokeObjectURL(url);
  });

  const taskRoot = $("challenge-tasks");
  let challengeRingProgress = null, challengeRingValue = null;
  let challengeCompletion = null;
  if (taskRoot) {
    const ring = document.createElement("div");
    ring.className = "ohr-challenge-ring";
    ring.innerHTML = `<svg viewBox="0 0 100 100" role="img" aria-label="Challenge completion progress">
      <circle class="track" cx="50" cy="50" r="44"></circle>
      <circle class="progress" cx="50" cy="50" r="44"></circle>
      <text class="ring-value" x="50" y="56" text-anchor="middle">0%</text>
    </svg><div><strong>Your weekly progress</strong><small>Every completed task is one more step forward.</small></div>`;
    const heading = taskRoot.parentElement?.querySelector("h3");
    if (heading) heading.insertAdjacentElement("afterend", ring);
    else taskRoot.parentElement?.insertBefore(ring, taskRoot);
    challengeRingProgress = ring.querySelector(".progress");
    challengeRingValue = ring.querySelector(".ring-value");
  }
  function updateChallenge() {
    const boxes = [...document.querySelectorAll("#challenge-tasks input")], done = boxes.filter(x => x.checked).length;
    const ratio = boxes.length ? done / boxes.length : 0;
    if ($("challenge-count")) $("challenge-count").textContent = `${done} / ${boxes.length} completed`;
    if ($("challenge-bar")) $("challenge-bar").style.width = (ratio * 100) + "%";
    if (challengeRingProgress) challengeRingProgress.style.strokeDashoffset = (276.46 * (1 - ratio)).toFixed(2);
    if (challengeRingValue) challengeRingValue.textContent = `${Math.round(ratio * 100)}%`;
    if (challengeCompletion) challengeCompletion.hidden = !(boxes.length && done === boxes.length);
  }
  if (taskRoot) {
    (d.challenge || []).forEach((task, i) => {
      const label=document.createElement("label");label.className="challenge-item";
      const input=document.createElement("input");input.type="checkbox";try { input.checked=localStorage.getItem("rihan-final-task-"+i)==="1"; } catch (_) { input.checked=false; }
      const text=document.createElement("div"),b=document.createElement("b"),span=document.createElement("span");
      b.textContent=`Day ${i+1}`;span.textContent=task;text.append(b,span);label.append(input,text);taskRoot.append(label);
      input.addEventListener("change",()=>{try { localStorage.setItem("rihan-final-task-"+i,input.checked?"1":"0"); } catch (_) {} updateChallenge();});
    }); updateChallenge();
  }
  if (taskRoot) {
    challengeCompletion = document.createElement("div");
    challengeCompletion.className = "ohr-challenge-completion";
    challengeCompletion.hidden = true;
    const heading=document.createElement("strong");heading.textContent="Seven days. Seven steps. One meaningful achievement.";
    const intro=document.createElement("p");intro.textContent="Congratulations! You completed the 7-Day Personal Growth Challenge. Enter your name exactly as you want it printed.";
    const label=document.createElement("label");label.htmlFor="ohr-certificate-recipient";label.className="ohr-certificate-name-label";label.textContent="Participant name";
    const name=document.createElement("input");name.id="ohr-certificate-recipient";name.className="ohr-certificate-name";name.type="text";name.maxLength=60;name.autocomplete="name";name.placeholder="Enter your full name";
    const issue=document.createElement("button");issue.type="button";issue.className="btn btn-primary";issue.id="issue-growth-certificate";issue.textContent="CREATE MY CERTIFICATE";
    const download=document.createElement("button");download.type="button";download.className="btn btn-outline";download.id="download-growth-certificate";download.textContent="DOWNLOAD CERTIFICATE";download.hidden=true;
    const actions=document.createElement("div");actions.className="ohr-challenge-actions";actions.append(issue,download);
    const status=document.createElement("p");status.id="ohr-certificate-status";status.className="ohr-certificate-status";status.setAttribute("aria-live","polite");
    challengeCompletion.append(heading,intro,label,name,actions,status);taskRoot.parentElement?.append(challengeCompletion);
    let certificate=null;
    function renderCertificate(cert){
      const canvas=document.createElement("canvas");canvas.width=1800;canvas.height=1273;const ctx=canvas.getContext("2d");if(!ctx)return;
      const w=canvas.width,h=canvas.height,g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,"#071b14");g.addColorStop(.55,"#123e2b");g.addColorStop(1,"#071710");ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      ctx.strokeStyle="#dfc47f";ctx.lineWidth=12;ctx.strokeRect(38,38,w-76,h-76);ctx.strokeStyle="#dfc47f77";ctx.lineWidth=3;ctx.strokeRect(62,62,w-124,h-124);
      ctx.textAlign="center";ctx.fillStyle="#e8d49b";ctx.font="700 34px Georgia";ctx.fillText("OHR  /  PERSONAL GROWTH & DEVELOPMENT",w/2,155);
      ctx.fillStyle="#fffaf0";ctx.font="700 76px Georgia";ctx.fillText("CERTIFICATE OF COMPLETION",w/2,275);
      ctx.fillStyle="#e8d49b";ctx.font="italic 34px Georgia";ctx.fillText("This certificate is proudly presented to",w/2,390);
      ctx.fillStyle="#ffffff";ctx.font="700 82px Georgia";ctx.fillText(cert.recipient,w/2,515);ctx.strokeStyle="#dfc47f";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(360,555);ctx.lineTo(1440,555);ctx.stroke();
      ctx.fillStyle="#dcebe0";ctx.font="30px Georgia";ctx.fillText("In recognition of completing all seven steps of the",w/2,650);
      ctx.fillStyle="#e8d49b";ctx.font="700 49px Georgia";ctx.fillText("7-DAY PERSONAL GROWTH CHALLENGE",w/2,725);
      ctx.fillStyle="#dcebe0";ctx.font="27px Georgia";ctx.fillText("Your commitment to learning, consistency and positive action is worth celebrating.",w/2,800);
      ctx.font="25px Georgia";ctx.fillText("May every small step become part of a greater journey. Keep learning. Keep growing.",w/2,855);
      ctx.textAlign="left";ctx.fillStyle="#e8d49b";ctx.font="italic 82px \"Brush Script MT\",\"Segoe Script\",cursive";ctx.fillText("Rihan",235,1045);ctx.strokeStyle="#dfc47f";ctx.beginPath();ctx.moveTo(220,1060);ctx.lineTo(620,1060);ctx.stroke();
      ctx.fillStyle="#fffaf0";ctx.font="bold 24px Georgia";ctx.fillText("OMAYER HASAN RIHAN",220,1100);ctx.fillStyle="#c9dfcf";ctx.font="20px Georgia";ctx.fillText("ISSUER · OHR PORTFOLIO",220,1135);
      ctx.textAlign="right";ctx.fillStyle="#dcebe0";ctx.font="22px Georgia";ctx.fillText("ISSUED: "+new Date(cert.issuedAt).toLocaleDateString(),1570,1030);ctx.fillStyle="#e8d49b";ctx.font="bold 23px Arial";ctx.fillText("CERTIFICATE ID: "+cert.id,1570,1080);ctx.fillStyle="#c9dfcf";ctx.font="16px Arial";ctx.fillText("VERIFY: "+cert.verificationUrl,1570,1120);
      ctx.textAlign="center";ctx.fillStyle="#b8cbbd";ctx.font="18px Arial";ctx.fillText("Self-attested learning challenge completion · "+cert.id,w/2,1190);
      const a=document.createElement("a");a.download="OHR-7-Day-Certificate-"+cert.id+".png";a.href=canvas.toDataURL("image/png");a.click();
    }
    issue.addEventListener("click",async()=>{
      const boxes=[...document.querySelectorAll("#challenge-tasks input")];if(boxes.length!==7||boxes.some(x=>!x.checked)){status.textContent="Please complete all seven challenge steps first.";return;}
      const recipient=name.value.trim();if(recipient.length<2){name.focus();status.textContent="Please enter your name (at least 2 characters).";return;}
      issue.disabled=true;issue.textContent="CREATING…";status.textContent="Registering your certificate in the public verification registry…";
      try{const response=await fetch("https://ohraiassistant.rihan-rintaha43.workers.dev/",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"certificate-issue",recipient,completedDays:7})});const result=await response.json();if(!response.ok||!result.certificate)throw new Error(result.error||"Certificate registry is unavailable.");certificate=result.certificate;status.textContent="Certificate created and registered. Unique ID: "+certificate.id;download.hidden=false;renderCertificate(certificate);}
      catch(error){status.textContent=error.message+" The registry may need its Cloudflare KV binding."; }
      finally{issue.disabled=false;issue.textContent="CREATE MY CERTIFICATE";}
    });
    download.addEventListener("click",()=>{if(certificate)renderCertificate(certificate);});
    $("share-growth-badge")?.addEventListener("click",async()=>{const msg="I completed the 7-Day Personal Growth Challenge on Omayer Hasan Rihan's portfolio.";try{if(navigator.share)await navigator.share({title:"7-Day Growth Challenge",text:msg,url:location.href});else await navigator.clipboard.writeText(msg+" "+location.href);}catch(_){}});
  }
  $("reset-challenge")?.addEventListener("click",()=>{
    (d.challenge||[]).forEach((_,i)=>{ try { localStorage.removeItem("rihan-final-task-"+i); } catch (_) {} });
    document.querySelectorAll("#challenge-tasks input").forEach(x=>x.checked=false);updateChallenge();
  });
  if ($("current-year")) $("current-year").textContent = new Date().getFullYear();

  function animateProfileStats() {
    document.querySelectorAll("#stats-bar .stat strong:not([data-ohr-counted])").forEach(el => {
      el.dataset.ohrCounted = "1";
      const raw = el.textContent.trim();
      const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
      if (!match) return;
      const target = Number(match[1]), suffix = match[2] || "";
      const numberWidth = match[1].split(".")[0].length;
      const start = performance.now(), duration = 850;
      const step = now => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${String(Math.round(target * eased)).padStart(numberWidth, "0")}${suffix}`;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }
  const statsRoot = $("stats-bar");
  if (statsRoot) new MutationObserver(animateProfileStats).observe(statsRoot, { childList: true, subtree: true });
  setTimeout(animateProfileStats, 500);


  /* Letter-by-letter rotating headline */
  const roleTarget=$("hero-role");
  if(roleTarget&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    const phrases=["President, TalentVerse Bangladesh","Focused on Youth Leadership","Building Through Teamwork","Blue Enigma · Ideas Into Action"];
    let pi=0,ci=0,del=false;
    roleTarget.classList.add("ohr-typewriter");
    const tick=()=>{const phrase=phrases[pi];roleTarget.textContent=phrase.slice(0,ci);
      if(!del&&ci<phrase.length){ci++;setTimeout(tick,72);}
      else if(!del){del=true;setTimeout(tick,1400);}
      else if(ci>0){ci--;setTimeout(tick,32);}
      else{del=false;pi=(pi+1)%phrases.length;setTimeout(tick,260);}
    };roleTarget.textContent="";tick();
  }

  /* Subtle electric-blue mouse light, desktop only */
  if(window.matchMedia("(hover: hover) and (pointer: fine)").matches&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    const glow=document.createElement("div");glow.className="ohr-cursor-glow";glow.setAttribute("aria-hidden","true");document.body.append(glow);
    let tx=innerWidth/2,ty=innerHeight/2,cx=tx,cy=ty,frame=0;
    addEventListener("pointermove",e=>{tx=e.clientX;ty=e.clientY;glow.classList.add("is-visible");},{passive:true});
    addEventListener("pointerleave",()=>glow.classList.remove("is-visible"));
    const animate=()=>{cx+=(tx-cx)*.17;cy+=(ty-cy)*.17;glow.style.transform=`translate3d(${cx-150}px,${cy-150}px,0)`;frame=requestAnimationFrame(animate);};
    animate();document.addEventListener("visibilitychange",()=>{if(document.hidden)cancelAnimationFrame(frame);else animate();});
  }
  const effect=document.createElement("style");
  effect.textContent=`.ohr-typewriter::after{content:"";display:inline-block;width:2px;height:1em;margin-left:5px;vertical-align:-.12em;background:currentColor;animation:ohrBlink .8s steps(1,end) infinite}@keyframes ohrBlink{50%{opacity:0}}.ohr-cursor-glow{position:fixed;left:0;top:0;width:300px;height:300px;border-radius:50%;pointer-events:none;z-index:40;opacity:0;background:radial-gradient(circle,rgba(61,142,255,.16),rgba(48,122,255,.07) 30%,transparent 70%);transition:opacity .2s;will-change:transform}.ohr-cursor-glow.is-visible{opacity:1}@media(max-width:820px){.ohr-cursor-glow{display:none}}@media(prefers-reduced-motion:reduce){.ohr-cursor-glow{display:none}.ohr-typewriter::after{animation:none}}`;
  document.head.append(effect);

  // Gentle title entrance and portrait depth effect (mouse devices only).
  const heroTitle = document.querySelector(".hero h1");
  if (heroTitle && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroTitle.classList.add("ohr-title-enter");
  }
  const portrait = document.querySelector(".hero-photo");
  if (portrait && window.matchMedia("(hover:hover) and (pointer:fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    portrait.addEventListener("pointermove", e => {
      const r = portrait.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      portrait.style.transform = `perspective(900px) rotateY(${(x*9).toFixed(2)}deg) rotateX(${(-y*7).toFixed(2)}deg)`;
    }, {passive:true});
    portrait.addEventListener("pointerleave", () => { portrait.style.transform = ""; });
  }
  // OHR global analytics. Set window.OHR_GA_MEASUREMENT_ID to the GA4 ID beginning with G-.
  const gaId = String(window.OHR_GA_MEASUREMENT_ID || "").trim();
  if (/^G-[A-Z0-9]+$/.test(gaId) && !window.__ohrGaLoaded) {
    window.__ohrGaLoaded = true;
    const gaScript = document.createElement("script");
    gaScript.async = true;
    gaScript.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(gaId);
    document.head.appendChild(gaScript);
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", gaId, { anonymize_ip: true });
  }

})();

// OHR advanced public features loader.
if (document.body && document.body.dataset.page !== "admin") { const s=document.createElement("script"); s.src="advanced.js?v=ohr-portfolio-heading-20261230-6"; s.async=false; document.head.appendChild(s); }


/* OHR public guestbook */
(function(){
 const form=document.getElementById("ohr-guestbook-form");if(!form)return;
 const status=document.getElementById("ohr-guest-status"),list=document.getElementById("ohr-guestbook-entries"),url="https://ohraiassistant.rihan-rintaha43.workers.dev/";
 function render(entries){list.replaceChildren();if(!entries.length){const p=document.createElement("p");p.className="ohr-guest-empty";p.textContent="Be the first to leave a kind note.";list.append(p);return;}entries.forEach(entry=>{const card=document.createElement("article");card.className="ohr-guest-entry";const name=document.createElement("strong"),msg=document.createElement("p"),date=document.createElement("small");name.textContent=entry.name;msg.textContent=entry.message;date.textContent=new Date(entry.createdAt).toLocaleDateString();card.append(name,msg,date);list.append(card);});}
 async function load(){const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"guestbook-list"})});const d=await r.json();if(!r.ok||!d.ok)throw new Error(d.error||"Guestbook unavailable");render(d.entries||[]);}
 load().catch(()=>{list.textContent="Guestbook is temporarily unavailable. Please try again later.";});
 form.addEventListener("submit",async e=>{e.preventDefault();const name=document.getElementById("ohr-guest-name").value.trim(),message=document.getElementById("ohr-guest-message").value.trim();if(document.getElementById("ohr-guest-website").value)return;if(!document.getElementById("ohr-guest-consent").checked)return;const btn=form.querySelector("button");btn.disabled=true;btn.textContent="Sending…";status.textContent="Submitting your message…";try{const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"guestbook-submit",name,message})});const d=await r.json();if(!r.ok||!d.ok)throw new Error(d.error||"Submission failed");form.reset();status.textContent="Thank you! Your message has been added to the guestbook.";await load();}catch(err){status.textContent=err.message+" Please try again later.";}finally{btn.disabled=false;btn.textContent="Post Message ↗";}});
})();
