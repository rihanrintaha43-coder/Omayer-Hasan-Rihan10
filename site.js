(() => {
 const d=window.PORTFOLIO_DATA||{};
 const $=id=>document.getElementById(id);
 const header=`<a class="brand" href="index.html"><span class="brand-mark">OHR</span><span class="brand-name">OMAYER HASAN RIHAN<em>.</em></span></a>
 <button class="menu-toggle" id="menu-toggle" aria-label="Toggle navigation" aria-expanded="false"><i></i><i></i><i></i></button>
 <nav class="main-nav" id="main-nav" aria-label="Main navigation">
 <a href="index.html#home" data-nav="home">Home</a><a href="about.html" data-nav="about">About</a>
 <div class="nav-group"><a href="organizations.html" data-nav="organizations">Organizations <span>⌄</span></a><div class="nav-menu"><a href="organizations.html#tvbd">TalentVerse Bangladesh</a><a href="organizations.html#ovilashi">Ovilashi Foundation</a><a href="organizations.html#vya">Visionary Youth Alliance</a></div></div>
 <a href="index.html#education" data-nav="education">Education</a><a href="index.html#skills" data-nav="skills">Skills</a>
 <a href="projects.html" data-nav="projects">Projects</a><a href="achievements.html" data-nav="achievements">Achievements</a><a href="contact.html" data-nav="contact">Contact</a>
 <div class="nav-group"><a href="#" class="nav-more">More <span>⌄</span></a><div class="nav-menu"><a href="blog.html">Blog & Updates</a><a href="card.html">Digital Profile Card</a><a href="challenge.html">7-Day Growth Challenge</a><a href="admin.html">Admin Panel</a></div></div>
 </nav><a class="header-action" href="contact.html">Let's Connect <span>↗</span></a>`;
 const footer=`<a class="brand" href="index.html"><span class="brand-mark">OHR</span><span class="brand-name">OMAYER HASAN RIHAN<em>.</em></span></a><p>© <span id="footer-year"></span> Omayer Hasan Rihan. All rights reserved.</p><a class="footer-top" href="index.html#home">Back to top ↑</a>`;
 document.querySelectorAll("[data-site-header]").forEach(el=>el.innerHTML=header);
 document.querySelectorAll("[data-site-footer]").forEach(el=>el.innerHTML=footer);
 $("footer-year") && ($("footer-year").textContent=new Date().getFullYear());
 const menu=$("menu-toggle"),nav=$("main-nav");
 menu?.addEventListener("click",()=>{const opened=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(opened));});
 nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{if(!a.classList.contains("nav-more")){nav.classList.remove("open");menu?.setAttribute("aria-expanded","false");}}));
 nav?.querySelector(".nav-more")?.addEventListener("click",e=>{e.preventDefault();e.currentTarget.parentElement.classList.toggle("open");});
 const page=document.body.dataset.page;
 nav?.querySelectorAll("[data-nav]").forEach(a=>a.classList.toggle("active",a.dataset.nav===page));
 const line=$("read-progress"),top=$("back-top");
 const onScroll=()=>{const max=document.documentElement.scrollHeight-innerHeight;if(line)line.style.width=(max>0?scrollY/max*100:0)+"%";top?.classList.toggle("show",scrollY>450);};
 addEventListener("scroll",onScroll,{passive:true});onScroll();
 top?.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
 function observeReveals(){
  const items=document.querySelectorAll(".reveal:not([data-observed])");
  if(!("IntersectionObserver"in window)){items.forEach(x=>x.classList.add("visible"));return;}
  const io=window.__rihanRevealObserver||(window.__rihanRevealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add("visible");else entry.target.classList.remove("visible");}),{threshold:.12,rootMargin:"0px 0px -28px 0px"}));
  items.forEach(x=>{x.dataset.observed="1";io.observe(x);});
 }
 observeReveals();
 const revealWatch=new MutationObserver(observeReveals);
 revealWatch.observe(document.body,{childList:true,subtree:true});
 const quotes=d.quotes||[];
 let quoteIndex=0;
 $("next-quote")?.addEventListener("click",()=>{if(!quotes.length)return;quoteIndex=(quoteIndex+1)%quotes.length;const target=$("daily-quote");if(target){target.classList.add("changing");setTimeout(()=>{target.textContent=quotes[quoteIndex];target.classList.remove("changing");},140);}});
 $("copy-profile")?.addEventListener("click",async()=>{const status=$("copy-status");const text=`${d.name||"Omayer Hasan Rihan"}\n${d.role||"President, TalentVerse Bangladesh"}\n${location.href}`;try{await navigator.clipboard.writeText(text);if(status)status.textContent="Profile details copied."; }catch(e){if(status)status.textContent="Copy is not available in this browser.";}});
 const socials=d.socials||[];
 ["hero-socials","contact-links","card-socials"].forEach(id=>{const root=$(id);if(!root)return;socials.filter(s=>s.url).forEach(s=>{const a=document.createElement("a");a.href=s.url;a.textContent=s.label;a.target="_blank";a.rel="noopener noreferrer";root.append(a);});});
 const photo=$("profile-photo"),fallback=$("photo-fallback");
 if(photo){photo.src=d.photo||"photo.jpg";photo.onerror=()=>{photo.style.display="none";if(fallback)fallback.style.display="grid";};photo.onload=()=>{if(fallback)fallback.style.display="none";};}
 const email=$("contact-email-link");
 if(email&&d.email){email.href="mailto:"+d.email;email.textContent=d.email;}
 const year=$("current-year");if(year)year.textContent=new Date().getFullYear();
 const copyLink=$("copy-profile-link");
 copyLink?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(location.href);$("card-status").textContent="Link copied."; }catch(e){$("card-status").textContent=location.href;}});
 const share=$("share-profile");
 share?.addEventListener("click",async()=>{const payload={title:d.name||"Omayer Hasan Rihan",text:d.tagline||"Personal profile",url:location.href};if(navigator.share){try{await navigator.share(payload);}catch(e){}}else{try{await navigator.clipboard.writeText(location.href);$("card-status").textContent="Link copied.";}catch(e){$("card-status").textContent=location.href;}}});
 const vcard=$("download-vcard");
 vcard?.addEventListener("click",()=>{const lines=["BEGIN:VCARD","VERSION:3.0",`FN:${d.name||"Omayer Hasan Rihan"}`,`TITLE:${d.role||"Youth Leader"}`];if(d.email)lines.push(`EMAIL:${d.email}`);lines.push("END:VCARD");const blob=new Blob([lines.join("\r\n")],{type:"text/vcard"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="Omayer-Hasan-Rihan.vcf";a.click();URL.revokeObjectURL(a.href);});
 // 7-day challenge saves checkmarks locally on this device.
 const taskRoot=$("challenge-tasks");
 if(taskRoot){
  const tasks=d.challenge||[];
  tasks.forEach((task,i)=>{const label=document.createElement("label");label.className="challenge-item";const cb=document.createElement("input");cb.type="checkbox";cb.checked=localStorage.getItem("rihan-challenge-"+i)==="1";const text=document.createElement("div");const b=document.createElement("b");b.textContent=`Day ${i+1}`;const span=document.createElement("span");span.textContent=task;text.append(b,span);label.append(cb,text);taskRoot.append(label);cb.addEventListener("change",()=>{localStorage.setItem("rihan-challenge-"+i,cb.checked?"1":"0");updateChallenge();});});
  function updateChallenge(){const boxes=[...taskRoot.querySelectorAll("input")],done=boxes.filter(x=>x.checked).length;const count=$("challenge-count"),bar=$("challenge-bar");if(count)count.textContent=`${done} / ${boxes.length} completed`;if(bar)bar.style.width=(boxes.length?done/boxes.length*100:0)+"%";}
  updateChallenge();
 }
 const contactForm=$("contact-form");
 contactForm?.addEventListener("submit",e=>{e.preventDefault();const status=$("form-status");if(!d.email){if(status)status.textContent="The contact email has not been added yet. It can be set through the Admin Panel.";return;}const name=contactForm.elements.fullName.value.trim(),from=contactForm.elements.replyEmail.value.trim(),message=contactForm.elements.message.value.trim();const subject=encodeURIComponent("Portfolio enquiry from "+name);const body=encodeURIComponent(`Name: ${name}\nReply email: ${from}\n\n${message}`);location.href=`mailto:${d.email}?subject=${subject}&body=${body}`;if(status)status.textContent="Opening your email app…";});
})();
