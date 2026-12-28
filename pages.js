(() => {
 const d=window.PORTFOLIO_DATA||{},$=id=>document.getElementById(id);
 const make=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x;};
 const projectImages={
   "Personal Portfolio Website":"project-portfolio.webp",
   "TVBD Department Coordination":"project-tvbd-coordination.webp",
   "CW Five-Part Writing Series":"project-writing-series.webp",
   "Communication & Public Speaking":"project-communication.webp",
   "Blue Enigma":"blue-enigma-mark.svg"
 };
 function add(root,cls,parts,index=0){if(!root)return null;const c=make("article",cls+" card reveal");c.style.setProperty("--delay",Math.min(index*65,260)+"ms");parts.forEach(p=>c.append(p));root.append(c);return c;}
 if($("about-full"))$("about-full").textContent=d.about||"";
 (d.principles||[]).forEach((x,i)=>add($("about-principles"),"principle-card",[make("span","project-category",String(i+1).padStart(2,"0")+" · PERSONAL PRINCIPLE"),make("h3","",x.title),make("p","",x.description)],i));
 (d.experience||[]).forEach((x,i)=>add($("about-timeline"),"timeline-item",[make("span","timeline-date",x.period),make("h3","",x.title),make("span","timeline-org",x.organization),make("p","",x.description)],i));
 (d.organizations||[]).forEach((x,i)=>{
   const c=make("article","org-detail card reveal");c.id=x.id;
   const head=make("div","org-detail-head"),code=make("div","org-detail-code",x.code),name=make("div");
   name.append(make("h2","",x.name),make("span","org-detail-role",x.role+" · "+x.period));
   head.append(code,name);c.append(head,make("p","",x.description),make("p","org-motto",x.motto));
   if(x.url){const a=make("a","btn btn-outline org-official-link","Visit official platform ↗");a.href=x.url;a.target="_blank";a.rel="noopener noreferrer";c.append(a);}
   $("organization-details")?.append(c);
 });
 (d.projects||[]).forEach((x,i)=>{
   const c=add($("project-details"),"project-card",[],i);if(!c)return;
   const img=make("img","project-thumb");img.src=x.image||projectImages[x.title]||"";img.alt=x.imageAlt||x.title;img.loading="lazy";img.decoding="async";img.onerror=()=>{img.classList.add("image-fallback");img.removeAttribute("src");};c.append(img);
   if(x.imageNote)c.append(make("span","image-note",x.imageNote));
   c.append(make("span","project-index",String(i+1).padStart(2,"0")),make("span","project-status",x.status),make("span","project-category",x.category),make("h3","",x.title),make("p","",x.description));
   if(x.url){const a=make("a","project-visit","Explore related platform ↗");a.href=x.url;a.target="_blank";a.rel="noopener noreferrer";c.append(a);}
   if(x.title==="Blue Enigma"){const a=make("a","project-visit","Enter Blue Enigma ↗");a.href="blue-enigma.html";c.append(a);}
 });
 (d.principles||[]).forEach((x,i)=>add($("project-principles"),"principle-card",[make("span","project-category",String(i+1).padStart(2,"0")+" · WORKING PRINCIPLE"),make("h3","",x.title),make("p","",x.description)],i));
 (d.achievements||[]).forEach((x,i)=>{const w=make("article","achievement-item reveal");w.style.setProperty("--delay",i*70+"ms");const body=make("div");body.append(make("h3","",x.title),make("p","",x.description));w.append(make("span","achievement-year",x.year),body,make("span","achievement-star","✦"));$("achievement-details")?.append(w);});
 (d.articles||[]).forEach((x,i)=>add($("article-grid"),"article-card",[make("span","article-category",x.category),make("h3","",x.title),make("p","",x.intro),(()=>{const a=make("a","","Read reflection ↓");a.href="#article-"+i;return a;})()],i));
 (d.articles||[]).forEach((x,i)=>{const c=make("article","blog-feature card reveal");c.id="article-"+i;c.append(make("span","article-category",x.category),make("h2","",x.title),make("p","",x.body));$("article-grid")?.append(c);});
 if($("digital-name"))$("digital-name").textContent=d.name||"Omayer Hasan Rihan";
 if($("digital-role"))$("digital-role").textContent=d.role||"President, TalentVerse Bangladesh";
 if($("digital-tagline"))$("digital-tagline").textContent=d.tagline||"Leadership Through Action.";
 if($("digital-email"))$("digital-email").textContent=d.email?("Email: "+d.email):"A public email address has not been added yet.";
 if($("contact-email-link")&&d.email)$("contact-email-link").href="mailto:"+d.email;
})();