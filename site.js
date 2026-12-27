(() => {
  const d = window.PORTFOLIO_DATA || {};
  const $ = id => document.getElementById(id);

  // Updated branded intro: logo, full name and personal tagline only.
  (function installRihanIntro() {
    let alreadySeen = false;
    try { alreadySeen = sessionStorage.getItem('rihan-intro-seen-v2') === '1'; } catch (e) {}
    if (alreadySeen) return;
    try { sessionStorage.setItem('rihan-intro-seen-v2', '1'); } catch (e) {}

    const style = document.createElement('style');
    style.textContent = `
      body.rihan-intro-lock { overflow: hidden !important; }
      .rihan-intro-screen {
        position: fixed; inset: 0; z-index: 99999; display: grid; place-items: center;
        overflow: hidden; padding: 28px 22px; background:
          radial-gradient(ellipse at 50% 38%, #203923 0%, #111b12 43%, #080c09 82%);
        color: #f3f6ef; opacity: 1; visibility: visible;
        transition: opacity .85s cubic-bezier(.2,.7,.2,1), visibility .85s;
      }
      .rihan-intro-screen:before {
        content: ''; position: absolute; inset: 0; pointer-events: none;
        background-image: linear-gradient(#b7d7aa0a 1px, transparent 1px), linear-gradient(90deg,#b7d7aa0a 1px,transparent 1px);
        background-size: 58px 58px; mask-image: radial-gradient(ellipse at center,#000 0%,transparent 78%);
      }
      .rihan-intro-screen:after {
        content: ''; position: absolute; width: min(76vw,720px); aspect-ratio: 1;
        border: 1px solid #9bc89a22; border-radius: 50%;
        box-shadow: 0 0 0 48px #9bc89a08, 0 0 0 96px #9bc89a05; pointer-events: none;
      }
      .rihan-intro-inner {
        position: relative; z-index: 1; width: min(1040px,94vw); text-align: center;
        animation: rihanIntroRise .85s cubic-bezier(.2,.7,.2,1) both;
      }
      .rihan-intro-mark {
        width: 104px; height: 104px; margin: 0 auto 34px; border: 1px solid #8eb487; border-radius: 25px;
        display: grid; place-items: center; background: linear-gradient(145deg,#29432c,#142318);
        box-shadow: 0 0 58px #8fbd8738,inset 0 0 22px #b8d6ad1c;
        color: #e0eed9; font: 900 27px Manrope,sans-serif; letter-spacing: 1.5px;
        animation: rihanLogoIn 1.05s cubic-bezier(.2,.7,.2,1) .08s both;
      }
      .rihan-intro-name {
        margin: 0; color: #f4f6f0; font: 900 clamp(40px,7.1vw,82px)/1.08 Manrope,sans-serif;
        letter-spacing: -2.8px; text-wrap: balance;
        text-shadow: 0 8px 38px #0007;
        animation: rihanNameIn .95s cubic-bezier(.2,.7,.2,1) .2s both;
      }
      .rihan-intro-name span { color: #a9d0a0; }
      .rihan-intro-tagline {
        margin: 22px 0 0; color: #d1ddc9; font: 600 clamp(17px,2.1vw,22px) 'DM Sans',sans-serif;
        letter-spacing: 1.2px; animation: rihanNameIn .9s cubic-bezier(.2,.7,.2,1) .38s both;
      }
      .rihan-intro-screen.is-leaving { opacity: 0; visibility: hidden; pointer-events: none; }
      @keyframes rihanIntroRise { from { opacity: 0; } to { opacity: 1; } }
      @keyframes rihanLogoIn { from { opacity: 0; transform: translateY(24px) scale(.88); } to { opacity: 1; transform: translateY(0) scale(1); } }
      @keyframes rihanNameIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
      @media(max-width:600px) {
        .rihan-intro-screen { padding: 24px 18px; }
        .rihan-intro-mark { width: 84px; height: 84px; margin-bottom: 29px; border-radius: 21px; font-size: 23px; }
        .rihan-intro-name { max-width: 100%; font-size: clamp(34px,9.5vw,46px); line-height: 1.12; letter-spacing: -1.5px; }
        .rihan-intro-tagline { margin-top: 18px; font-size: clamp(16px,4.6vw,19px); letter-spacing: .6px; }
      }
      @media(max-width:370px) {
        .rihan-intro-mark { width: 76px; height: 76px; margin-bottom: 25px; }
        .rihan-intro-name { font-size: 32px; letter-spacing: -1.2px; }
        .rihan-intro-tagline { font-size: 15px; }
      }
      @media(prefers-reduced-motion:reduce) {
        .rihan-intro-inner, .rihan-intro-mark, .rihan-intro-name, .rihan-intro-tagline { animation: none; }
        .rihan-intro-screen { transition: none; }
      }
    `;
    document.head.append(style);

    const screen = document.createElement('div');
    screen.className = 'rihan-intro-screen';
    screen.setAttribute('role', 'status');
    screen.setAttribute('aria-label', 'Portfolio introduction');
    const inner = document.createElement('div');
    inner.className = 'rihan-intro-inner';
    const mark = document.createElement('div');
    mark.className = 'rihan-intro-mark';
    mark.textContent = d.initials || 'OHR';
    const name = document.createElement('h1');
    name.className = 'rihan-intro-name';
    const fullName = d.name || 'Omayer Hasan Rihan';
    const parts = fullName.trim().split(/\s+/);
    const last = parts.pop() || 'Rihan';
    name.append(document.createTextNode(parts.join(' ') + ' '));
    const accent = document.createElement('span');
    accent.textContent = last;
    name.append(accent);
    const tagline = document.createElement('p');
    tagline.className = 'rihan-intro-tagline';
    tagline.textContent = d.tagline || 'Leadership Through Action.';
    inner.append(mark, name, tagline);
    screen.append(inner);
    document.body.append(screen);
    document.body.classList.add('rihan-intro-lock');

    window.setTimeout(() => {
      screen.classList.add('is-leaving');
      document.body.classList.remove('rihan-intro-lock');
      window.setTimeout(() => { screen.remove(); style.remove(); }, 850);
    }, 4700);
  })();

  // Mobile readability and layout polish is injected here so every page is updated together.
  const mobileStyle = document.createElement('style');
  mobileStyle.id = 'rihan-responsive-polish';
  mobileStyle.textContent = `
    html, body { max-width: 100%; overflow-x: hidden; }
    img, video, iframe, canvas, svg { max-width: 100%; }
    .container { min-width: 0; }
    .hero h1, .page-title, .section-heading h2, .contact-inner h2 { overflow-wrap: anywhere; }
    .hero-description, .page-intro, .heading-note, .info-panel p, .about-content>p:not(.eyebrow),
    .project-card p, .contribution-card p, .org-card p, .timeline-item p, .article-card p,
    .education-card p, .digital-card p { overflow-wrap: anywhere; }
    @media (max-width: 820px) {
      .site-header { padding-left: 4.5%; padding-right: 4.5%; }
      .main-nav { max-height: calc(100dvh - 74px); overflow-y: auto; }
      .main-nav>a, .nav-group>a { font-size: 15px; }
      .nav-menu a { font-size: 14px; padding: 10px 12px; }
      .hero { padding-top: 48px; }
      .hero-grid { min-width: 0; }
      .hero-art { max-width: 100%; overflow: hidden; }
      .stats-bar { grid-template-columns: repeat(2,minmax(0,1fr)); }
      .org-grid, .principle-grid, .article-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
      .project-grid, .contribution-grid, .education-grid, .skill-list, .extras-grid, .profile-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
      .container { padding-left: 5%; padding-right: 5%; }
      .page-hero { padding-top: 52px; }
      .page-intro, .heading-note { font-size: 15px; }
    }
    @media (max-width: 600px) {
      body { font-size: 15px; line-height: 1.75; }
      .site-header { height: 70px; padding: 0 15px; gap: 8px; }
      .brand { gap: 8px; }
      .brand-mark { width: 34px; height: 34px; flex: 0 0 34px; }
      .brand-name { font-size: 9px; letter-spacing: .4px; }
      .menu-toggle { padding: 6px; }
      .header-action { font-size: 10px; padding: 7px 9px; }
      .main-nav { top: 69px; padding: 17px 20px 23px; gap: 13px; }
      .main-nav>a, .nav-group>a { font-size: 15px; }
      .nav-menu { min-width: 0; width: 100%; }
      .container { padding-left: 19px; padding-right: 19px; }
      .hero { padding: 44px 0 72px; }
      .hero h1 { font-size: clamp(39px,10.5vw,55px); line-height: 1.08; letter-spacing: -2px; }
      .hero-tagline { font-size: 18px; }
      .hero-description { font-size: 15px; line-height: 1.85; }
      .hero-role { font-size: 13px; }
      .hero-actions { gap: 10px; }
      .btn { min-height: 43px; padding: 11px 15px; font-size: 12px; }
      .hero-art { height: 340px; }
      .hero-photo { width: min(220px,65vw); height: 285px; }
      .hero-orbit { width: 285px; height: 285px; }
      .hero-orbit.outer { width: 330px; height: 330px; }
      .hero-float { max-width: 145px; padding: 8px 9px; }
      .hero-float b { font-size: 10px; }
      .hero-float small { font-size: 9px; }
      .stats-bar { padding: 21px 19px; gap: 15px 10px; }
      .stat { gap: 8px; padding-right: 7px; }
      .stat strong { font-size: 22px; }
      .stat p { font-size: 11px; }
      .section-space { padding-top: 61px; padding-bottom: 61px; }
      .section-heading { margin-bottom: 27px; }
      .section-heading h2 { font-size: clamp(30px,8vw,38px); letter-spacing: -1px; }
      .eyebrow { font-size: 10px; letter-spacing: 1.8px; }
      .heading-note { font-size: 14px; }
      .org-grid, .principle-grid, .article-grid, .project-grid, .contribution-grid,
      .education-grid, .skill-list, .extras-grid, .profile-grid { grid-template-columns: minmax(0,1fr); }
      .org-card, .project-card, .contribution-card, .education-card, .info-panel,
      .principle-card, .article-card, .extra-card { padding: 19px; }
      .org-card h3, .project-card h3, .contribution-card h3, .education-card h3,
      .principle-card h3, .article-card h3 { font-size: 17px; }
      .org-card p, .project-card p, .contribution-card p, .education-card p,
      .principle-card p, .article-card p, .info-panel p { font-size: 14px; line-height: 1.8; }
      .about-section { padding-left: 19px; padding-right: 19px; }
      .about-art { height: 235px; }
      .about-content>p:not(.eyebrow) { font-size: 14px; }
      .about-facts { flex-wrap: wrap; gap: 13px 20px; }
      .page-hero { padding-top: 43px; padding-bottom: 39px; }
      .page-title { font-size: clamp(34px,9vw,45px); letter-spacing: -1.3px; line-height: 1.12; }
      .page-kicker { font-size: 9px; letter-spacing: 1.8px; }
      .page-intro { font-size: 14px; line-height: 1.8; }
      .page-body { padding-top: 35px; padding-bottom: 65px; }
      .timeline { padding-left: 22px; }
      .timeline-item { padding: 17px; }
      .timeline-item:before { left: -29px; }
      .achievement-item { grid-template-columns: 54px minmax(0,1fr) auto; gap: 9px; padding: 17px 3px; }
      .achievement-year { font-size: 10px; }
      .achievement-item h3 { font-size: 14px; }
      .achievement-item p { font-size: 12px; }
      .contact-section { padding: 69px 19px; }
      .contact-inner h2 { font-size: clamp(35px,9vw,46px); letter-spacing: -1.4px; }
      .contact-inner>p:not(.eyebrow) { font-size: 14px; }
      .contact-form, .admin-form { grid-template-columns: minmax(0,1fr); }
      .contact-form .wide, .admin-form .wide, .admin-form .actions { grid-column: 1; }
      .digital-card { padding: 22px; }
      .digital-card h2 { font-size: 27px; }
      .admin-shell { margin: 35px auto; padding: 0 18px; }
      .admin-shell h1 { font-size: 34px; }
      .site-footer { padding: 23px 18px; text-align: center; justify-content: center; }
      .site-footer>* { width: 100%; justify-content: center; }
      .back-top { right: 14px; bottom: 14px; }
    }
    @media (max-width: 370px) {
      .brand-name { font-size: 8px; }
      .header-action { padding: 6px 7px; font-size: 9px; }
      .hero h1 { font-size: 38px; }
      .hero-art { height: 315px; }
      .float-a { right: -2px; }
      .float-b { left: -2px; }
      .stat strong { font-size: 19px; }
    }
    @media (prefers-reduced-motion: reduce) {
      .rihan-intro-inner, .reveal { animation: none !important; transition: none !important; }
      .reveal { opacity: 1 !important; transform: none !important; }
    }
  `;
  document.head.append(mobileStyle);

  const header = `<a class="brand" href="index.html"><span class="brand-mark">OHR</span><span class="brand-name">OMAYER HASAN RIHAN<em>.</em></span></a>
    <button class="menu-toggle" id="menu-toggle" aria-label="Toggle navigation" aria-expanded="false"><i></i><i></i><i></i></button>
    <nav class="main-nav" id="main-nav" aria-label="Main navigation">
      <a href="index.html" data-nav="home">Home</a><a href="about.html" data-nav="about">About</a>
      <div class="nav-group"><a href="organizations.html" data-nav="organizations">Organizations <span>⌄</span></a><div class="nav-menu"><a href="organizations.html#tvbd">TalentVerse Bangladesh</a><a href="organizations.html#ovilashi">Ovilashi Foundation</a><a href="organizations.html#vya">Visionary Youth Alliance</a></div></div>
      <a href="index.html#education" data-nav="education">Education</a><a href="index.html#skills" data-nav="skills">Skills</a>
      <a href="projects.html" data-nav="projects">Projects</a><a href="achievements.html" data-nav="achievements">Achievements</a><a href="blog.html" data-nav="blog">Notes</a><a href="contact.html" data-nav="contact">Contact</a>
      <div class="nav-group"><a href="#" class="nav-more">More <span>⌄</span></a><div class="nav-menu"><a href="card.html">Digital Profile Card</a><a href="challenge.html">7-Day Growth Challenge</a><a href="admin.html">Admin Panel</a></div></div>
    </nav><a class="header-action" href="contact.html">Let's Connect <span>↗</span></a>`;
  const footer = `<a class="brand" href="index.html"><span class="brand-mark">OHR</span><span class="brand-name">OMAYER HASAN RIHAN<em>.</em></span></a><p>© <span id="footer-year"></span> Omayer Hasan Rihan. All rights reserved.</p><a class="footer-top" href="#top">Back to top ↑</a>`;
  document.querySelectorAll('[data-site-header]').forEach(x => x.innerHTML = header);
  document.querySelectorAll('[data-site-footer]').forEach(x => x.innerHTML = footer);
  if ($('footer-year')) $('footer-year').textContent = new Date().getFullYear();

  const menu = $('menu-toggle'), nav = $('main-nav');
  menu?.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(opened));
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', e => {
    if (a.classList.contains('nav-more')) {
      e.preventDefault();
      a.parentElement.classList.toggle('open');
      return;
    }
    if (a.closest('.nav-group') && window.matchMedia('(max-width: 820px)').matches && a.parentElement.classList.contains('nav-group')) {
      // Allow the main organization link to navigate normally.
    }
    nav.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
  }));

  const page = document.body.dataset.page;
  nav?.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === page));
  const line = $('read-progress'), back = $('back-top');
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (line) line.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
    back?.classList.toggle('show', scrollY > 450);
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  back?.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  function revealAll() {
    const list = document.querySelectorAll('.reveal:not([data-reveal-bound])');
    if (!('IntersectionObserver' in window)) { list.forEach(x => x.classList.add('visible')); return; }
    const io = window.__rihanFinalObserver || (window.__rihanFinalObserver = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: .12, rootMargin: '0px 0px -30px 0px' }));
    list.forEach(x => { x.dataset.revealBound = '1'; io.observe(x); });
  }
  revealAll();
  new MutationObserver(revealAll).observe(document.body, { childList: true, subtree: true });

  function addSocials(id) {
    const root = $(id); if (!root) return;
    (d.socials || []).filter(x => x.url).forEach(s => {
      const a = document.createElement('a'); a.href = s.url; a.textContent = s.label;
      a.target = '_blank'; a.rel = 'noopener noreferrer'; root.append(a);
    });
  }
  ['hero-socials', 'contact-social-links', 'card-socials'].forEach(addSocials);
  if ($('email-display')) $('email-display').textContent = d.email ? ('Public email: ' + d.email) : 'A public email address has not been added yet.';
  if ($('digital-name')) $('digital-name').textContent = d.name || 'Omayer Hasan Rihan';
  if ($('digital-role')) $('digital-role').textContent = d.role || 'President, TalentVerse Bangladesh';
  if ($('digital-tagline')) $('digital-tagline').textContent = d.tagline || 'Leadership Through Action.';
  if ($('digital-email')) $('digital-email').textContent = d.email ? ('Email: ' + d.email) : 'Public email not added.';
  if ($('contact-email-link') && d.email) $('contact-email-link').href = 'mailto:' + d.email;
  const emailLink = $('contact-email-link');
  if (emailLink && d.email) emailLink.textContent = d.email;
  const image = $('profile-photo'), fallback = $('photo-fallback');
  if (image) {
    image.src = d.photo || 'WhatsApp%20Image%202026-12-26%20at%2010.43.16%20PM.jpeg';
    image.onerror = () => { image.style.display = 'none'; if (fallback) fallback.style.display = 'grid'; };
    image.onload = () => { if (fallback) fallback.style.display = 'none'; };
  }

  const quotes = d.quotes || []; let qi = 0;
  $('next-quote')?.addEventListener('click', () => {
    if (!quotes.length) return;
    qi = (qi + 1) % quotes.length;
    const target = $('daily-quote'); if (target) target.textContent = quotes[qi];
  });
  const form = $('contact-form');
  form?.addEventListener('submit', e => {
    e.preventDefault(); const status = $('form-status');
    if (!d.email) { if (status) status.textContent = 'The public contact email has not been added yet. Please use a verified social link when one is available.'; return; }
    const name = form.elements.fullName.value.trim(), reply = form.elements.replyEmail.value.trim(), message = form.elements.message.value.trim();
    const subject = encodeURIComponent('Portfolio enquiry from ' + name);
    const body = encodeURIComponent(`Name: ${name}\nReply email: ${reply}\n\n${message}`);
    location.href = `mailto:${d.email}?subject=${subject}&body=${body}`;
    if (status) status.textContent = 'Opening your email application…';
  });

  $('copy-profile-link')?.addEventListener('click', async () => {
    const status = $('card-status');
    try { await navigator.clipboard.writeText(location.href); if (status) status.textContent = 'Profile link copied.'; }
    catch (e) { if (status) status.textContent = location.href; }
  });
  $('share-profile')?.addEventListener('click', async () => {
    const payload = { title: d.name || 'Omayer Hasan Rihan', text: d.tagline || 'Personal profile', url: location.href };
    if (navigator.share) { try { await navigator.share(payload); } catch (e) {} }
    else { try { await navigator.clipboard.writeText(location.href); $('card-status').textContent = 'Profile link copied.'; } catch (e) { $('card-status').textContent = location.href; } }
  });
  $('download-vcard')?.addEventListener('click', () => {
    const rows = ['BEGIN:VCARD', 'VERSION:3.0', `FN:${d.name || 'Omayer Hasan Rihan'}`, `TITLE:${d.role || 'President, TalentVerse Bangladesh'}`];
    if (d.email) rows.push(`EMAIL:${d.email}`);
    rows.push('END:VCARD');
    const blob = new Blob([rows.join('\r\n')], { type: 'text/vcard' });
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'Omayer-Hasan-Rihan.vcf'; a.click(); URL.revokeObjectURL(url);
  });

  const taskRoot = $('challenge-tasks');
  function updateChallenge() {
    const boxes = [...document.querySelectorAll('#challenge-tasks input')], done = boxes.filter(x => x.checked).length;
    if ($('challenge-count')) $('challenge-count').textContent = `${done} / ${boxes.length} completed`;
    if ($('challenge-bar')) $('challenge-bar').style.width = (boxes.length ? done / boxes.length * 100 : 0) + '%';
  }
  if (taskRoot) {
    (d.challenge || []).forEach((task, i) => {
      const label = document.createElement('label'); label.className = 'challenge-item';
      const input = document.createElement('input'); input.type = 'checkbox'; input.checked = localStorage.getItem('rihan-final-task-' + i) === '1';
      const text = document.createElement('div'), b = document.createElement('b'), span = document.createElement('span');
      b.textContent = `Day ${i + 1}`; span.textContent = task; text.append(b, span); label.append(input, text); taskRoot.append(label);
      input.addEventListener('change', () => { localStorage.setItem('rihan-final-task-' + i, input.checked ? '1' : '0'); updateChallenge(); });
    });
    updateChallenge();
  }
  $('reset-challenge')?.addEventListener('click', () => {
    (d.challenge || []).forEach((_, i) => localStorage.removeItem('rihan-final-task-' + i));
    document.querySelectorAll('#challenge-tasks input').forEach(x => x.checked = false);
    updateChallenge();
  });
  const y = $('current-year'); if (y) y.textContent = new Date().getFullYear();
})();
