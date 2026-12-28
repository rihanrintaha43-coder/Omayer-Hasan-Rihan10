(() => {
  const d = window.PORTFOLIO_DATA || {};
  const $ = id => document.getElementById(id);

  const header = `<a class="brand" href="index.html"><span class="brand-mark">OHR</span><span class="brand-name">OMAYER HASAN RIHAN<em>.</em></span></a>
  <button class="menu-toggle" id="menu-toggle" aria-label="Toggle navigation" aria-expanded="false"><i></i><i></i><i></i></button>
  <nav class="main-nav" id="main-nav" aria-label="Main navigation">
  <a href="index.html" data-nav="home">Home</a><a href="about.html" data-nav="about">About</a>
  <div class="nav-group"><a href="organizations.html" data-nav="organizations">Organizations <span>⌄</span></a><div class="nav-menu"><a href="organizations.html#tvbd">TalentVerse Bangladesh</a><a href="organizations.html#ovilashi">Ovilashi Foundation</a><a href="organizations.html#vya">Visionary Youth Alliance</a></div></div>
  <a href="index.html#education" data-nav="education">Education</a><a href="index.html#skills" data-nav="skills">Skills</a>
  <a href="projects.html" data-nav="projects">Projects</a><a href="achievements.html" data-nav="achievements">Achievements</a><a href="blog.html" data-nav="blog">Notes</a><a href="contact.html" data-nav="contact">Contact</a>
  <div class="nav-group"><a href="#" class="nav-more">More <span>⌄</span></a><div class="nav-menu"><a href="blue-enigma.html">✦ Blue Enigma</a><a href="card.html">Digital Profile Card</a><a href="challenge.html">7-Day Growth Challenge</a><a href="admin.html">Admin Panel</a></div></div></nav>
  <button class="theme-toggle" id="theme-toggle" type="button" aria-label="Switch to light theme" title="Switch theme">
    <svg class="sun-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>
    <svg class="moon-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 15.2A8.5 8.5 0 0 1 8.8 3.6 8.7 8.7 0 1 0 20.4 15.2Z"/></svg>
  </button><a class="header-action" href="contact.html">Let's Connect <span>↗</span></a>`;
  const footer = `<a class="brand" href="index.html"><span class="brand-mark">OHR</span><span class="brand-name">OMAYER HASAN RIHAN<em>.</em></span></a><p>© <span id="footer-year"></span> Omayer Hasan Rihan · <a href="mailto:${d.email||""}">Email</a></p><a class="footer-top" href="#top">Back to top ↑</a>`;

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

  // Signature opening inspired by the motion language of the Ghost Leader site.
  // One exact tagline; three short identity words replace the loading bar.
  if (document.body.dataset.page === "home") {
    let alreadySeen = false;
    try { alreadySeen = sessionStorage.getItem("ohr-intro-seen") === "1"; } catch (e) {}
    if (!alreadySeen && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const intro = document.createElement("div");
      intro.className = "ohr-intro";
      intro.setAttribute("role", "dialog");
      intro.setAttribute("aria-label", "Welcome to Omayer Hasan Rihan");
      intro.innerHTML = `
        <div class="ohr-intro-curtain ohr-intro-curtain-top" aria-hidden="true"></div>
        <div class="ohr-intro-curtain ohr-intro-curtain-bottom" aria-hidden="true"></div>
        <div class="ohr-intro-atmosphere" aria-hidden="true"><i></i><i></i><span></span></div>
        <div class="ohr-intro-inner">
          <div class="ohr-intro-mark" aria-label="OHR logo">
            <span class="ohr-mark-core">OHR</span>
            <i class="ohr-orbit ohr-orbit-a" aria-hidden="true"></i>
            <i class="ohr-orbit ohr-orbit-b" aria-hidden="true"></i>
          </div>
          <div class="ohr-intro-name">Omayer Hasan <span>Rihan</span></div>
          <p class="ohr-intro-tagline">Leadership Through Action.</p>
          <div class="ohr-intro-words" aria-label="Vision, Purpose, Impact"><span>VISION</span><i>•</i><span>PURPOSE</span><i>•</i><span>IMPACT</span></div>
        </div>`;
      document.body.appendChild(intro);
      document.documentElement.classList.add("ohr-intro-active");
      document.body.style.overflow = "hidden";
      let closed = false;
      const closeIntro = () => {
        if (closed) return; closed = true;
        try { sessionStorage.setItem("ohr-intro-seen", "1"); } catch (e) {}
        intro.classList.add("is-leaving");
        document.body.style.overflow = "";
        document.documentElement.classList.remove("ohr-intro-active");
        setTimeout(() => intro.remove(), 1000);
      };
      // 4.2s on screen + 1.0s cinematic curtain exit = 5.2s total.
      setTimeout(closeIntro, 4200);
    }
  }

  const menu = $("menu-toggle"), nav = $("main-nav");
  menu?.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(opened));
  });
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", e => {
    if (a.classList.contains("nav-more")) {
      e.preventDefault(); a.parentElement.classList.toggle("open"); return;
    }
    if (!a.closest(".nav-menu")) { nav.classList.remove("open"); menu?.setAttribute("aria-expanded", "false"); }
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
    if (!("IntersectionObserver" in window)) { list.forEach(x => x.classList.add("visible")); return; }
    const io = window.__rihanFinalObserver || (window.__rihanFinalObserver = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: .12, rootMargin: "0px 0px -30px 0px" }));
    list.forEach(x => { x.dataset.revealBound = "1"; io.observe(x); });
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

  const image = $("profile-photo"), fallback = $("photo-fallback");
  if (image) {
    image.src = d.photo || "profile-rihan.webp";
    image.onerror = () => { image.style.display = "none"; if (fallback) fallback.style.display = "grid"; };
    image.onload = () => { if (fallback) fallback.style.display = "none"; };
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
  function updateChallenge() {
    const boxes = [...document.querySelectorAll("#challenge-tasks input")], done = boxes.filter(x => x.checked).length;
    if ($("challenge-count")) $("challenge-count").textContent = `${done} / ${boxes.length} completed`;
    if ($("challenge-bar")) $("challenge-bar").style.width = (boxes.length ? done / boxes.length * 100 : 0) + "%";
  }
  if (taskRoot) {
    (d.challenge || []).forEach((task, i) => {
      const label=document.createElement("label");label.className="challenge-item";
      const input=document.createElement("input");input.type="checkbox";input.checked=localStorage.getItem("rihan-final-task-"+i)==="1";
      const text=document.createElement("div"),b=document.createElement("b"),span=document.createElement("span");
      b.textContent=`Day ${i+1}`;span.textContent=task;text.append(b,span);label.append(input,text);taskRoot.append(label);
      input.addEventListener("change",()=>{localStorage.setItem("rihan-final-task-"+i,input.checked?"1":"0");updateChallenge();});
    }); updateChallenge();
  }
  $("reset-challenge")?.addEventListener("click",()=>{
    (d.challenge||[]).forEach((_,i)=>localStorage.removeItem("rihan-final-task-"+i));
    document.querySelectorAll("#challenge-tasks input").forEach(x=>x.checked=false);updateChallenge();
  });
  if ($("current-year")) $("current-year").textContent = new Date().getFullYear();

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
})();