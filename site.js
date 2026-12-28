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
  <div class="nav-group"><a href="#" class="nav-more">More <span>⌄</span></a><div class="nav-menu"><a href="card.html">Digital Profile Card</a><a href="challenge.html">7-Day Growth Challenge</a><a href="admin.html">Admin Panel</a></div></div></nav><a class="header-action" href="contact.html">Let's Connect <span>↗</span></a>`;
  const footer = `<a class="brand" href="index.html"><span class="brand-mark">OHR</span><span class="brand-name">OMAYER HASAN RIHAN<em>.</em></span></a><p>© <span id="footer-year"></span> Omayer Hasan Rihan. All rights reserved.</p><a class="footer-top" href="#top">Back to top ↑</a>`;

  document.querySelectorAll("[data-site-header]").forEach(x => x.innerHTML = header);
  document.querySelectorAll("[data-site-footer]").forEach(x => x.innerHTML = footer);
  if ($("footer-year")) $("footer-year").textContent = new Date().getFullYear();

  const menu = $("menu-toggle"), nav = $("main-nav");
  menu?.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(opened));
  });
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", e => {
    if (a.classList.contains("nav-more")) {
      e.preventDefault();
      a.parentElement.classList.toggle("open");
      return;
    }
    nav.classList.remove("open");
    menu?.setAttribute("aria-expanded", "false");
  }));

  const page = document.body.dataset.page;
  nav?.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === page));
  const line = $("read-progress"), back = $("back-top");
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (line) line.style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
    back?.classList.toggle("show", scrollY > 450);
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  back?.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  function revealAll() {
    const list = document.querySelectorAll(".reveal:not([data-reveal-bound])");
    if (!("IntersectionObserver" in window)) {
      list.forEach(x => x.classList.add("visible"));
      return;
    }
    const io = window.__rihanFinalObserver || (window.__rihanFinalObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add("visible");
        else e.target.classList.remove("visible");
      });
    }, { threshold: .12, rootMargin: "0px 0px -30px 0px" }));
    list.forEach(x => {
      x.dataset.revealBound = "1";
      io.observe(x);
    });
  }
  revealAll();
  new MutationObserver(revealAll).observe(document.body, { childList: true, subtree: true });

  function addSocials(id) {
    const root = $(id);
    if (!root) return;
    (d.socials || []).filter(x => x.url).forEach(s => {
      const a = document.createElement("a");
      a.href = s.url;
      a.textContent = s.label;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      root.append(a);
    });
  }
  ["hero-socials", "contact-social-links", "card-socials"].forEach(addSocials);
  if ($("email-display")) $("email-display").textContent = d.email ? ("Public email: " + d.email) : "A public email address has not been added yet.";

  const image = $("profile-photo"), fallback = $("photo-fallback");
  if (image) {
    image.src = d.photo || "WhatsApp%20Image%202026-12-26%20at%2010.43.16%20PM.jpeg";
    image.onerror = () => {
      image.style.display = "none";
      if (fallback) fallback.style.display = "grid";
    };
    image.onload = () => {
      if (fallback) fallback.style.display = "none";
    };
  }

  const quotes = d.quotes || [];
  let qi = 0;
  $("next-quote")?.addEventListener("click", () => {
    if (!quotes.length) return;
    qi = (qi + 1) % quotes.length;
    const target = $("daily-quote");
    if (target) target.textContent = quotes[qi];
  });

  const form = $("contact-form");
  form?.addEventListener("submit", e => {
    e.preventDefault();
    const status = $("form-status");
    if (!d.email) {
      if (status) status.textContent = "The public contact email has not been added yet. Please use a verified social link when one is available.";
      return;
    }
    const name = form.elements.fullName.value.trim();
    const reply = form.elements.replyEmail.value.trim();
    const message = form.elements.message.value.trim();
    const subject = encodeURIComponent("Portfolio enquiry from " + name);
    const body = encodeURIComponent(`Name: ${name}\nReply email: ${reply}\n\n${message}`);
    location.href = `mailto:${d.email}?subject=${subject}&body=${body}`;
    if (status) status.textContent = "Opening your email application…";
  });

  $("copy-profile-link")?.addEventListener("click", async () => {
    const status = $("card-status");
    try {
      await navigator.clipboard.writeText(location.href);
      if (status) status.textContent = "Profile link copied.";
    } catch (e) {
      if (status) status.textContent = location.href;
    }
  });
  $("share-profile")?.addEventListener("click", async () => {
    const payload = { title: d.name || "Omayer Hasan Rihan", text: d.tagline || "Personal profile", url: location.href };
    if (navigator.share) {
      try { await navigator.share(payload); } catch (e) {}
    } else {
      try {
        await navigator.clipboard.writeText(location.href);
        if ($("card-status")) $("card-status").textContent = "Profile link copied.";
      } catch (e) {
        if ($("card-status")) $("card-status").textContent = location.href;
      }
    }
  });
  $("download-vcard")?.addEventListener("click", () => {
    const rows = ["BEGIN:VCARD", "VERSION:3.0", `FN:${d.name || "Omayer Hasan Rihan"}`, `TITLE:${d.role || "President, TalentVerse Bangladesh"}`];
    if (d.email) rows.push(`EMAIL:${d.email}`);
    rows.push("END:VCARD");
    const blob = new Blob([rows.join("\r\n")], { type: "text/vcard" });
    const url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = "Omayer-Hasan-Rihan.vcf"; a.click();
    URL.revokeObjectURL(url);
  });

  const taskRoot = $("challenge-tasks");
  function updateChallenge() {
    const boxes = [...document.querySelectorAll("#challenge-tasks input")];
    const done = boxes.filter(x => x.checked).length;
    if ($("challenge-count")) $("challenge-count").textContent = `${done} / ${boxes.length} completed`;
    if ($("challenge-bar")) $("challenge-bar").style.width = (boxes.length ? done / boxes.length * 100 : 0) + "%";
  }
  if (taskRoot) {
    (d.challenge || []).forEach((task, i) => {
      const label = document.createElement("label");
      label.className = "challenge-item";
      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = localStorage.getItem("rihan-final-task-" + i) === "1";
      const text = document.createElement("div"), b = document.createElement("b"), span = document.createElement("span");
      b.textContent = `Day ${i + 1}`;
      span.textContent = task;
      text.append(b, span);
      label.append(input, text);
      taskRoot.append(label);
      input.addEventListener("change", () => {
        localStorage.setItem("rihan-final-task-" + i, input.checked ? "1" : "0");
        updateChallenge();
      });
    });
    updateChallenge();
  }
  $("reset-challenge")?.addEventListener("click", () => {
    (d.challenge || []).forEach((_, i) => localStorage.removeItem("rihan-final-task-" + i));
    document.querySelectorAll("#challenge-tasks input").forEach(x => x.checked = false);
    updateChallenge();
  });
  const y = $("current-year");
  if (y) y.textContent = new Date().getFullYear();

  /* TYPEWRITER: each letter appears, then the next short phrase starts. */
  const roleTarget = $("hero-role");
  if (roleTarget && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const phrases = [
      "President, TalentVerse Bangladesh",
      "Focused on Youth Leadership",
      "Building Through Teamwork",
      "Learning Through Action"
    ];
    let phraseIndex = 0, charIndex = 0, deleting = false;
    roleTarget.classList.add("ohr-typewriter");
    roleTarget.setAttribute("aria-label", phrases[0]);
    const typeNext = () => {
      const phrase = phrases[phraseIndex];
      roleTarget.textContent = phrase.slice(0, charIndex);
      if (!deleting && charIndex < phrase.length) {
        charIndex++;
        setTimeout(typeNext, 78);
      } else if (!deleting) {
        deleting = true;
        setTimeout(typeNext, 1450);
      } else if (charIndex > 0) {
        charIndex--;
        setTimeout(typeNext, 34);
      } else {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeNext, 300);
      }
    };
    roleTarget.textContent = "";
    typeNext();
  }

  /* SOFT POINTER LIGHT: follows the mouse without blocking clicks. */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const glow = document.createElement("div");
    glow.className = "ohr-cursor-glow";
    glow.setAttribute("aria-hidden", "true");
    document.body.append(glow);
    let targetX = innerWidth / 2, targetY = innerHeight / 2, currentX = targetX, currentY = targetY;
    let frame = 0;
    const move = e => { targetX = e.clientX; targetY = e.clientY; glow.classList.add("is-visible"); };
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerleave", () => glow.classList.remove("is-visible"));
    const animateGlow = () => {
      currentX += (targetX - currentX) * .16;
      currentY += (targetY - currentY) * .16;
      glow.style.transform = `translate3d(${currentX - 145}px, ${currentY - 145}px, 0)`;
      frame = requestAnimationFrame(animateGlow);
    };
    animateGlow();
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelAnimationFrame(frame);
      else animateGlow();
    });
  }

  const effectsStyle = document.createElement("style");
  effectsStyle.textContent = `
    .ohr-typewriter::after {
      content: "";
      display: inline-block;
      width: 2px;
      height: 1em;
      margin-left: 5px;
      vertical-align: -0.12em;
      background: currentColor;
      animation: ohrTypeCursor .8s steps(1,end) infinite;
    }
    @keyframes ohrTypeCursor { 50% { opacity: 0; } }
    .ohr-cursor-glow {
      position: fixed;
      left: 0; top: 0;
      width: 290px; height: 290px;
      border-radius: 50%;
      pointer-events: none;
      z-index: 40;
      opacity: 0;
      background: radial-gradient(circle, rgba(157,210,164,.14) 0%, rgba(157,210,164,.07) 28%, rgba(157,210,164,0) 70%);
      transition: opacity .25s ease;
      will-change: transform;
    }
    .ohr-cursor-glow.is-visible { opacity: 1; }
    @media (max-width: 820px) { .ohr-cursor-glow { display: none; } }
    @media (prefers-reduced-motion: reduce) {
      .ohr-typewriter::after { animation: none; }
      .ohr-cursor-glow { display: none; }
    }
  `;
  document.head.append(effectsStyle);
})();