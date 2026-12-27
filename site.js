(() => {
 const d=window.PORTFOLIO_DATA||{},$=id=>document.getElementById(id);

 // Branded intro loader — shown once per browser tab/session.
 (function installRihanIntro(){
   let alreadySeen=false;
   try { alreadySeen=sessionStorage.getItem("rihan-intro-seen-v1")==="1"; } catch(e) {}
   if(alreadySeen) return;
   try { sessionStorage.setItem("rihan-intro-seen-v1","1"); } catch(e) {}

   const style=document.createElement("style");
   style.textContent=`
    body.rihan-intro-lock{overflow:hidden!important}
    .rihan-intro-screen{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;overflow:hidden;background:radial-gradient(ellipse at 50% 38%,#1c3020 0%,#101a12 42%,#090d0a 78%);color:#f3f6ef;opacity:1;visibility:visible;transition:opacity .7s cubic-bezier(.2,.7,.2,1),visibility .7s;}
    .rihan-intro-screen:before{content:"";position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(#b7d7aa0b 1px,transparent 1px),linear-gradient(90deg,#b7d7aa0b 1px,transparent 1px);background-size:58px 58px;mask-image:radial-gradient(ellipse at center,#000 0%,transparent 78%);}
    .rihan-intro-screen:after{content:"";position:absolute;width:min(72vw,650px);aspect-ratio:1;border:1px solid #9bc89a22;border-radius:50%;box-shadow:0 0 0 45px #9bc89a08,0 0 0 90px #9bc89a05;pointer-events:none;}
    .rihan-intro-inner{position:relative;z-index:1;width:min(760px,88vw);text-align:center;padding:35px 0;animation:rihanIntroRise .9s cubic-bezier(.2,.7,.2,1) both;}
    .rihan-intro-mark{width:66px;height:66px;margin:0 auto 30px;border:1px solid #8eb487;border-radius:17px;display:grid;place-items:center;background:linear-gradient(145deg,#29432c,#142318);box-shadow:0 0 45px #8fbd8730,inset 0 0 18px #b8d6ad16;color:#e0eed9;font:800 16px Manrope,sans-serif;letter-spacing:1px;}
    .rihan-intro-kicker{margin:0 0 15px;color:#b5d2aa;font:700 10px "DM Sans",sans-serif;letter-spacing:3.8px;text-transform:uppercase;}
    .rihan-intro-name{margin:0;color:#f4f6f0;font:800 clamp(31px,6.3vw,66px)/1.12 Manrope,sans-serif;letter-spacing:-2.2px;text-wrap:balance;}
    .rihan-intro-name span{color:#a9d0a0;}
    .rihan-intro-tagline{margin:15px 0 39px;color:#c0cbb9;font:500 clamp(13px,1.8vw,16px) "DM Sans",sans-serif;letter-spacing:1.1px;}
    .rihan-intro-loader{width:min(330px,70vw);margin:0 auto;}
    .rihan-intro-track{height:3px;border-radius:10px;background:#ffffff18;overflow:hidden;}
    .rihan-intro-fill{height:100%;width:0;background:linear-gradient(90deg,#72a978,#c7dfbc);box-shadow:0 0 15px #a7d19a88;transition:width .18s ease;}
    .rihan-intro-meta{display:flex;justify-content:space-between;margin-top:11px;color:#9dad96;font:600 9px "DM Sans",sans-serif;letter-spacing:1.7px;}
    .rihan-intro-percent{color:#dcebd6;font-variant-numeric:tabular-nums;}
    .rihan-intro-skip{position:absolute;right:26px;bottom:24px;z-index:2;border:1px solid #52694d;border-radius:7px;padding:9px 13px;background:#101a12;color:#c7d9bf;font:600 10px "DM Sans",sans-serif;letter-spacing:.7px;cursor:pointer;transition:background .2s,border-color .2s;}
    .rihan-intro-skip:hover{background:#1a2a1b;border-color:#9bc89a;}
    .rihan-intro-screen.is-leaving{opacity:0;visibility:hidden;pointer-events:none;}
    @keyframes rihanIntroRise{from{opacity:0;transform:translateY(22px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}
    @media(max-width:520px){.rihan-intro-mark{width:58px;height:58px;margin-bottom:25px}.rihan-intro-name{letter-spacing:-1.3px}.rihan-intro-tagline{margin-bottom:33px}.rihan-intro-skip{right:15px;bottom:15px}}
    @media(prefers-reduced-motion:reduce){.rihan-intro-inner{animation:none}.rihan-intro-screen,.rihan-intro-fill{transition:none}}
   `;
   document.head.append(style);

   const screen=document.createElement("div");
   screen.className="rihan-intro-screen";
   screen.setAttribute("role","status");
   screen.setAttribute("aria-live","polite");
   const inner=document.createElement("div");inner.className="rihan-intro-inner";
   const mark=document.createElement("div");mark.className="rihan-intro-mark";mark.textContent=d.initials||"OHR";
   const kicker=document.createElement("p");kicker.className="rihan-intro-kicker";kicker.textContent="WELCOME TO MY PORTFOLIO";
   const name=document.createElement("h1");name.className="rihan-intro-name";
   const fullName=d.name||"Omayer Hasan Rihan";
   const words=fullName.trim().split(/\s+/);
   const last=words.pop()||"Rihan";
   name.append(document.createTextNode(words.join(" ")+" "));
   const accent=document.createElement("span");accent.textContent=last;name.append(accent);
   const tagline=document.createElement("p");tagline.className="rihan-intro-tagline";tagline.textContent=d.tagline||"Leadership Through Action.";
   const loader=document.createElement("div");loader.className="rihan-intro-loader";
   const track=document.createElement("div");track.className="rihan-intro-track";
   const fill=document.createElement("div");fill.className="rihan-intro-fill";track.append(fill);
   const meta=document.createElement("div");meta.className="rihan-intro-meta";
   const loading=document.createElement("span");loading.textContent="INITIALIZING EXPERIENCE";
   const percent=document.createElement("span");percent.className="rihan-intro-percent";percent.textContent="0%";
   meta.append(loading,percent);loader.append(track,meta);
   inner.append(mark,kicker,name,tagline,loader);
   const skip=document.createElement("button");skip.className="rihan-intro-skip";skip.type="button";skip.textContent="Skip Intro →";
   screen.append(inner,skip);document.body.append(screen);document.body.classList.add("rihan-intro-lock");

   const start=performance.now();let value=0,loaded=false,closed=false;
   const paint=()=>{fill.style.width=value+"%";percent.textContent=Math.round(value)+"%";};
   const ticker=setInterval(()=>{if(!loaded){value=Math.min(92,value+Math.max(.7,(92-value)*.045));paint();}},70);
   const close=(skipNow=false)=>{
     if(closed)return;closed=true;loaded=true;clearInterval(ticker);
     const finish=()=>{value=100;paint();setTimeout(()=>{screen.classList.add("is-leaving");document.body.classList.remove("rihan-intro-lock");setTimeout(()=>{screen.remove();style.remove();},750);},skipNow?80:310);};
     const minimum=skipNow?0:Math.max(0,1250-(performance.now()-start));
     setTimeout(finish,minimum);
   };
   skip.addEventListener("click",()=>close(true));
   window.addEventListener("load",()=>close(false),{once:true});
   if(document.readyState==="complete")setTimeout(()=>close(false),0);
   setTimeout(()=>close(false),6500);
 })();
 const header=`<a class="brand" href="index.html"><span class="brand-mark">OHR</span><span class="brand-name">OMAYER HASAN RIHAN<em>.</em></span></a>
 <button class="menu-toggle" id="menu-toggle" aria-label="Toggle navigation" aria-expanded="false"><i></i><i></i><i></i></button>
 <nav class="main-nav" id="main-nav" aria-label="Main navigation">
 <a href="index.html" data-nav="home">Home</a><a href="about.html" data-nav="about">About</a>
 <div class="nav-group"><a href="organizations.html" data-nav="organizations">Organizations <span>⌄</span></a><div class="nav-menu"><a href="organizations.html#tvbd">TalentVerse Bangladesh</a><a href="organizations.html#ovilashi">Ovilashi Foundation</a><a href="organizations.html#vya">Visionary Youth Alliance</a></div></div>
 <a href="index.html#education" data-nav="education">Education</a><a href="index.html#skills" data-nav="skills">Skills</a>
 <a href="projects.html" data-nav="projects">Projects</a><a href="achievements.html" data-nav="achievements">Achievements</a><a href="blog.html" data-nav="blog">Notes</a><a href="contact.html" data-nav="contact">Contact</a>
 <div class="nav-group"><a href="#" class="nav-more">More <span>⌄</span></a><div class="nav-menu"><a href="card.html">Digital Profile Card</a><a href="challenge.html">7-Day Growth Challenge</a><a href="admin.html">Admin Panel</a></div></div></nav><a class="header-action" href="contact.html">Let's Connect <span>↗</span></a>`;
 const footer=`<a class="brand" href="index.html"><span class="brand-mark">OHR</span><span class="brand-name">OMAYER HASAN RIHAN<em>.</em></span></a><p>© <span id="footer-year"></span> Omayer Hasan Rihan. All rights reserved.</p><a class="footer-top" href="#top">Back to top ↑</a>`;
 document.querySelectorAll("[data-site-header]").forEach(x=>x.innerHTML=header);
 document.querySelectorAll("[data-site-footer]").forEach(x=>x.innerHTML=footer);
 if($("footer-year"))$("footer-year").textContent=new Date().getFullYear();
 const menu=$("menu-toggle"),nav=$("main-nav");
 menu?.addEventListener("click",()=>{const opened=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(opened));});
 nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",e=>{if(a.classList.contains("nav-more")){e.preventDefault();a.parentElement.classList.toggle("open");return;}nav.classList.remove("open");menu?.setAttribute("aria-expanded","false");}));
 const page=document.body.dataset.page;
 nav?.querySelectorAll("[data-nav]").forEach(a=>a.classList.toggle("active",a.dataset.nav===page));
 const line=$("read-progress"),back=$("back-top");
 function onScroll(){const max=document.documentElement.scrollHeight-innerHeight;if(line)line.style.width=(max>0?scrollY/max*100:0)+"%";back?.classList.toggle("show",scrollY>450);}
 addEventListener("scroll",onScroll,{passive:true});onScroll();
 back?.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
 function revealAll(){
   const list=document.querySelectorAll(".reveal:not([data-reveal-bound])");
   if(!("IntersectionObserver"in window)){list.forEach(x=>x.classList.add("visible"));return;}
   const io=window.__rihanFinalObserver||(window.__rihanFinalObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible");else e.target.classList.remove("visible");}),{threshold:.12,rootMargin:"0px 0px -30px 0px"}));
   list.forEach(x=>{x.dataset.revealBound="1";io.observe(x);});
 }
 revealAll();
 new MutationObserver(revealAll).observe(document.body,{childList:true,subtree:true});
 function addSocials(id){const root=$(id);if(!root)return;(d.socials||[]).filter(x=>x.url).forEach(s=>{const a=document.createElement("a");a.href=s.url;a.textContent=s.label;a.target="_blank";a.rel="noopener noreferrer";root.append(a);});}
 ["hero-socials","contact-social-links","card-socials"].forEach(addSocials);
 if($("email-display"))$("email-display").textContent=d.email?("Public email: "+d.email):"A public email address has not been added yet.";
 if($("digital-name"))$("digital-name").textContent=d.name||"Omayer Hasan Rihan";
 if($("digital-role"))$("digital-role").textContent=d.role||"President, TalentVerse Bangladesh";
 if($("digital-tagline"))$("digital-tagline").textContent=d.tagline||"Leadership Through Action.";
 if($("digital-email"))$("digital-email").textContent=d.email?("Email: "+d.email):"Public email not added.";
 if($("contact-email-link")&&d.email)$("contact-email-link").href="mailto:"+d.email;
 const emailLink=$("contact-email-link");
 if(emailLink&&d.email)emailLink.textContent=d.email;
 const image=$("profile-photo"),fallback=$("photo-fallback");
 if(image){image.src=d.photo||"WhatsApp%20Image%202026-12-26%20at%2010.43.16%20PM.jpeg";image.onerror=()=>{image.style.display="none";if(fallback)fallback.style.display="grid";};image.onload=()=>{if(fallback)fallback.style.display="none";};}
 const quotes=d.quotes||[];let qi=0;
 $("next-quote")?.addEventListener("click",()=>{if(!quotes.length)return;qi=(qi+1)%quotes.length;const target=$("daily-quote");if(target){target.textContent=quotes[qi];}});
 const form=$("contact-form");
 form?.addEventListener("submit",e=>{e.preventDefault();const status=$("form-status");if(!d.email){if(status)status.textContent="The public contact email has not been added yet. Please use a verified social link when one is available.";return;}const name=form.elements.fullName.value.trim(),reply=form.elements.replyEmail.value.trim(),message=form.elements.message.value.trim();const subject=encodeURIComponent("Portfolio enquiry from "+name),body=encodeURIComponent(`Name: ${name}\nReply email: ${reply}\n\n${message}`);location.href=`mailto:${d.email}?subject=${subject}&body=${body}`;if(status)status.textContent="Opening your email application…";});
 $("copy-profile-link")?.addEventListener("click",async()=>{const status=$("card-status");try{await navigator.clipboard.writeText(location.href);if(status)status.textContent="Profile link copied."; }catch(e){if(status)status.textContent=location.href;}});
 $("share-profile")?.addEventListener("click",async()=>{const payload={title:d.name||"Omayer Hasan Rihan",text:d.tagline||"Personal profile",url:location.href};if(navigator.share){try{await navigator.share(payload);}catch(e){}}else{try{await navigator.clipboard.writeText(location.href);$("card-status").textContent="Profile link copied.";}catch(e){$("card-status").textContent=location.href;}}});
 $("download-vcard")?.addEventListener("click",()=>{const rows=["BEGIN:VCARD","VERSION:3.0",`FN:${d.name||"Omayer Hasan Rihan"}`,`TITLE:${d.role||"President, TalentVerse Bangladesh"}`];if(d.email)rows.push(`EMAIL:${d.email}`);rows.push("END:VCARD");const blob=new Blob([rows.join("\r\n")],{type:"text/vcard"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="Omayer-Hasan-Rihan.vcf";a.click();URL.revokeObjectURL(url);});
 const taskRoot=$("challenge-tasks");
 function updateChallenge(){const boxes=[...document.querySelectorAll("#challenge-tasks input")],done=boxes.filter(x=>x.checked).length;if($("challenge-count"))$("challenge-count").textContent=`${done} / ${boxes.length} completed`;if($("challenge-bar"))$("challenge-bar").style.width=(boxes.length?done/boxes.length*100:0)+"%";}
 if(taskRoot){(d.challenge||[]).forEach((task,i)=>{const label=document.createElement("label");label.className="challenge-item";const input=document.createElement("input");input.type="checkbox";input.checked=localStorage.getItem("rihan-final-task-"+i)==="1";const text=document.createElement("div"),b=document.createElement("b"),span=document.createElement("span");b.textContent=`Day ${i+1}`;span.textContent=task;text.append(b,span);label.append(input,text);taskRoot.append(label);input.addEventListener("change",()=>{localStorage.setItem("rihan-final-task-"+i,input.checked?"1":"0");updateChallenge();});});updateChallenge();}
 $("reset-challenge")?.addEventListener("click",()=>{(d.challenge||[]).forEach((_,i)=>localStorage.removeItem("rihan-final-task-"+i));document.querySelectorAll("#challenge-tasks input").forEach(x=>x.checked=false);updateChallenge();});
 const y=$("current-year");if(y)y.textContent=new Date().getFullYear();
})();
