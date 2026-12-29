(() => {
  const d = window.PORTFOLIO_DATA || {};
  const $ = id => document.getElementById(id);
  const set = (id, value) => { const node=$(id); if(node && value) node.textContent=value; };
  set("welcome-text", d.welcome);
  set("hero-tagline", d.tagline);
  set("hero-statement", d.statement);
  set("hero-role", d.role);
  set("about-role", d.role);
  set("about-text", d.about);
  set("about-location", d.location);
  set("current-year", new Date().getFullYear());

  const name = d.name || "Omayer Hasan Rihan";
  const heroName = $("hero-name");
  if (heroName) {
    heroName.replaceChildren();
    const first = document.createTextNode(name.replace(/\s+Rihan$/i, ""));
    const last = document.createElement("span");
    last.className = "hero-name-last";
    last.textContent = name.match(/Rihan$/i) ? "Rihan" : "";
    heroName.append(first, document.createElement("br"), last);
  }

  const photo=$("profile-photo"), initials=$("portrait-initials");
  if(photo){
    photo.src=d.photo||"photo.jpg";
    photo.onerror=()=>{photo.style.display="none";if(initials)initials.style.display="grid";};
    photo.onload=()=>{if(initials)initials.style.display="none";};
  }

  function node(tag, cls, text) {
    const el=document.createElement(tag);
    if(cls) el.className=cls;
    if(text!==undefined && text!==null) el.textContent=text;
    return el;
  }
  function addCard(root, cls, children, index=0) {
    if(!root) return;
    const card=node("article",cls+" reveal");
    card.style.setProperty("--delay",`${Math.min(index*75,300)}ms`);
    children.forEach(child=>card.append(child));
    root.append(card);
    return card;
  }

  const orgRoot=$("organization-grid");
  (d.organizations||[]).forEach((item,index)=>{
    const id = index===0 ? "org-tv" : index===1 ? "org-of" : "org-vya";
    const card=node("article","organization-card reveal");
    card.id=id;
    card.style.setProperty("--delay",`${index*90}ms`);
    card.append(
      node("span","organization-code",item.code||"ORG"),
      node("span","card-arrow","↗"),
      node("h3","",item.name),
      node("span","organization-role",item.role),
      node("p","",item.description),
      node("p","organization-motto",item.motto)
    );
    orgRoot?.append(card);
  });

  const experienceRoot=$("experience-timeline");
  (d.experience||[]).forEach((item,index)=>{
    addCard(experienceRoot,"experience-item",[
      node("span","experience-time",item.year),
      node("h3","",item.title),
      node("span","experience-place",item.place),
      node("p","",item.description)
    ],index);
  });

  const educationRoot=$("education-grid");
  (d.education||[]).forEach((item,index)=>{
    addCard(educationRoot,"education-card",[
      node("span","education-period",item.period),
      node("h3","",item.title),
      node("p","",item.institution),
      node("p","",item.description)
    ],index);
  });

  const skillRoot=$("skills-grid");
  (d.skills||[]).forEach((skill,index)=>{
    const chip=node("span","skill-chip reveal",skill);
    chip.style.setProperty("--delay",`${index*45}ms`);
    skillRoot?.append(chip);
  });

  const contributionRoot=$("contribution-grid");
  (d.contributions||[]).forEach((item,index)=>{
    addCard(contributionRoot,"contribution-card",[
      node("span","contribution-number",item.number),
      node("span","contribution-category",item.category),
      node("h3","",item.title),
      node("p","",item.description)
    ],index);
  });

  const achievementRoot=$("achievement-list");
  (d.achievements||[]).forEach((item,index)=>{
    addCard(achievementRoot,"achievement-item",[
      node("span","achievement-year",item.year),
      (()=>{const wrap=node("div");wrap.append(node("h3","",item.title),node("p","",item.description));return wrap;})(),
      node("span","achievement-star","✦")
    ],index);
  });

  const testimonialRoot=$("testimonial-grid");
  const approved=(d.testimonials||[]).filter(item=>item.approved && item.comment && item.name);
  if(approved.length){
    approved.forEach((item,index)=>{
      addCard(testimonialRoot,"testimonial-card",[
        node("blockquote","",`“${item.comment}”`),
        node("h3","",item.name),
        node("small","",item.role||"")
      ],index);
    });
  } else {
    const pending=node("div","testimonial-pending reveal","Testimonials will be added here after the respective individuals approve their statements.");
    testimonialRoot?.append(pending);
  }

  function appendSocials(rootId){
    const root=$(rootId);
    (d.socials||[]).filter(item=>item.url).forEach(item=>{
      const a=node("a","",item.label);
      a.href=item.url; a.target="_blank"; a.rel="noopener noreferrer";
      root?.append(a);
    });
  }
  appendSocials("hero-socials");
  appendSocials("contact-links");

  const contactButton=$("contact-button");
  if(d.email && contactButton) contactButton.href=`mailto:${d.email}`;

  const quotes=[
    "Small steps, taken consistently, can create meaningful progress.",
    "Leadership begins with responsibility, not recognition.",
    "A team grows stronger when every member has the chance to contribute.",
    "Keep learning. Keep improving. Keep showing up.",
    "Good ideas become meaningful through thoughtful action."
  ];
  let quoteIndex=0;
  $("next-quote")?.addEventListener("click",()=>{
    quoteIndex=(quoteIndex+1)%quotes.length;
    const target=$("daily-quote");
    if(target){target.classList.add("quote-changing");setTimeout(()=>{target.textContent=quotes[quoteIndex];target.classList.remove("quote-changing");},140);}
  });

  $("copy-profile")?.addEventListener("click",async()=>{
    const text=`${d.name||"Omayer Hasan Rihan"}\n${d.role||"Youth Leader"}\n${window.location.href}`;
    const status=$("copy-status");
    try{
      await navigator.clipboard.writeText(text);
      if(status) status.textContent="Profile details copied.";
    }catch(e){
      if(status) status.textContent="Copy is unavailable in this browser.";
    }
  });

  const menu=$("menu-toggle"), nav=$("main-nav");
  menu?.addEventListener("click",()=>{
    const open=nav.classList.toggle("open");
    menu.setAttribute("aria-expanded",String(open));
  });
  nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
    nav.classList.remove("open");
    menu?.setAttribute("aria-expanded","false");
  }));

  // Scroll reveal for every section and generated card. Animations replay on re-entry.
  const revealTargets=document.querySelectorAll(
    ".section-heading,.about-visual,.about-content,.organization-card,.experience-item,.education-card,.skill-chip,.contribution-card,.achievement-item,.testimonial-card,.testimonial-pending,.quote-card,.digital-card,.guiding-inner,.contact-content,.hero-content,.hero-portrait"
  );
  if("IntersectionObserver" in window){
    const revealObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting) entry.target.classList.add("visible");
        else entry.target.classList.remove("visible");
      });
    },{threshold:.12,rootMargin:"0px 0px -35px 0px"});
    revealTargets.forEach(item=>revealObserver.observe(item));
  } else revealTargets.forEach(item=>item.classList.add("visible"));

  const readingLine=$("reading-line"), backToTop=$("back-to-top");
  function updateScroll(){
    const max=document.documentElement.scrollHeight-window.innerHeight;
    if(readingLine) readingLine.style.width=`${max>0 ? (window.scrollY/max)*100 : 0}%`;
    backToTop?.classList.toggle("show",window.scrollY>450);
  }
  window.addEventListener("scroll",updateScroll,{passive:true});
  updateScroll();
  backToTop?.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));

  if("IntersectionObserver" in window){
    const activeObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          nav?.querySelectorAll(".nav-link").forEach(link=>{
            link.classList.toggle("active",link.getAttribute("href")===`#${entry.target.id}`);
          });
        }
      });
    },{rootMargin:"-35% 0px -55% 0px"});
    document.querySelectorAll("main section[id]").forEach(section=>activeObserver.observe(section));
  }
})();
