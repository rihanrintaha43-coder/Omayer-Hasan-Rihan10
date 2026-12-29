(() => {
 const d=window.PORTFOLIO_DATA||{},$=id=>document.getElementById(id);
 const make=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x;};
 // Replace server-rendered fallback cards with the current central data when JS is available.
 ["stats-bar","org-grid","timeline","education-grid","skill-list","contribution-grid","project-grid","achievement-list","principle-grid"].forEach(id=>{const root=$(id);if(root)root.replaceChildren();});
 const projectImages={
   "Personal Portfolio Website":"./project-portfolio.webp",
   "TVBD Department Coordination":"./project-tvbd-coordination.webp",
   "CW Five-Part Writing Series":"./project-writing-series.webp",
   "Communication & Public Speaking":"./project-communication.webp",
   "Blue Enigma":"./blue-enigma-mark.svg"
 };
 function add(root,cls,parts,index=0){if(!root)return null;const card=make("article",cls+" card reveal");card.style.setProperty("--delay",Math.min(index*65,260)+"ms");parts.forEach(p=>card.append(p));root.append(card);return card;}
 if($("hero-description"))$("hero-description").textContent=d.intro||"";
 if($("hero-role"))$("hero-role").textContent=d.role||"";
 if($("about-text"))$("about-text").textContent=d.about||"";
 if($("about-role"))$("about-role").textContent=d.role||"";
 if($("about-location"))$("about-location").textContent=d.location||"Bangladesh";
 (d.stats||[]).forEach(s=>{const c=make("div","stat");c.append(make("strong","",s.value),make("p","",s.label));$("stats-bar")?.append(c);});
 (d.organizations||[]).forEach((x,i)=>{
   const c=add($("org-grid"),"org-card",[make("span","org-code",x.code),make("span","org-arrow","↗"),make("h3","",x.name),make("span","org-role",x.role),make("p","",x.description),make("p","org-motto",x.motto)],i);
   if(c && x.url){const a=make("a","org-visit","Visit official platform ↗");a.href=x.url;a.target="_blank";a.rel="noopener noreferrer";a.addEventListener("click",e=>e.stopPropagation());c.append(a);}
 });
 (d.experience||[]).forEach((x,i)=>add($("timeline"),"timeline-item",[make("span","timeline-date",x.period),make("h3","",x.title),make("span","timeline-org",x.organization),make("p","",x.description)],i));
 (d.education||[]).forEach((x,i)=>add($("education-grid"),"education-card",[make("small","",x.period),make("h3","",x.title),make("p","",x.institution),make("p","",x.description)],i));
 (d.skills||[]).forEach((x,i)=>{const n=make("article","skill-card card reveal");n.style.setProperty("--delay",Math.min(i*55,275)+"ms");n.append(make("span","skill-number",String(i+1).padStart(2,"0")));const body=make("div");body.append(make("h3","",x.name),make("p","",x.description));n.append(body);$("skill-list")?.append(n);});
 (d.contributions||[]).forEach((x,i)=>add($("contribution-grid"),"contribution-card",[make("span","project-index",x.number),make("span","project-category",x.category),make("h3","",x.title),make("p","",x.description)],i));
 function projectCard(root,x,i){
   const card=add(root,"project-card",[],i);if(!card)return;
   const img=make("img","project-thumb");img.src=x.image||projectImages[x.title]||"";img.alt=x.imageAlt||x.title;img.loading="lazy";img.decoding="async";img.onerror=()=>{img.classList.add("image-fallback");img.removeAttribute("src");};card.append(img);
   if(x.imageNote)card.append(make("span","image-note",x.imageNote));
   card.append(make("span","project-index",String(i+1).padStart(2,"0")),make("span","project-status",x.status),make("span","project-category",x.category),make("h3","",x.title),make("p","",x.description));
   if(x.url){const a=make("a","project-visit","Explore related platform ↗");a.href=x.url;a.target="_blank";a.rel="noopener noreferrer";card.append(a);}
   if(x.title==="Blue Enigma"){const a=make("a","project-visit","Enter Blue Enigma ↗");a.href="blue-enigma.html";card.append(a);}
 }
 (d.projects||[]).forEach((x,i)=>projectCard($("project-grid"),x,i));
 (d.achievements||[]).forEach((x,i)=>{const wrap=make("article","achievement-item reveal");wrap.style.setProperty("--delay",i*75+"ms");const body=make("div");body.append(make("h3","",x.title),make("p","",x.description));wrap.append(make("span","achievement-year",x.year),body,make("span","achievement-star","✦"));$("achievement-list")?.append(wrap);});
 (d.principles||[]).forEach((x,i)=>add($("principle-grid"),"principle-card",[make("span","project-category",String(i+1).padStart(2,"0")+" · PERSONAL PRINCIPLE"),make("h3","",x.title),make("p","",x.description)],i));
})();