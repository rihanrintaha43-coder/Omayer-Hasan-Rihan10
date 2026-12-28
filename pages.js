(() => {
 const d=window.PORTFOLIO_DATA||{},$=id=>document.getElementById(id);
 const make=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x;};
 const projectImages={
   "Personal Portfolio Website":"./project-portfolio.webp",
   "TVBD Department Coordination":"./project-tvbd-coordination.webp",
   "CW Five-Part Writing Series":"./project-writing-series.webp",
   "Communication & Public Speaking":"./project-communication.webp",
   "Blue Enigma":"./blue-enigma-mark.svg"
 };
 function add(root,cls,parts,index=0){
   if(!root)return null;
   const c=make("article",cls+" card reveal");
   c.style.setProperty("--delay",Math.min(index*65,260)+"ms");
   parts.forEach(p=>c.append(p));root.append(c);return c;
 }
 if($("about-full"))$("about-full").textContent=d.about||"";
 (d.principles||[]).forEach((x,i)=>add($("about-principles"),"principle-card",[
   make("span","project-category",String(i+1).padStart(2,"0")+" · PERSONAL PRINCIPLE"),
   make("h3","",x.title),make("p","",x.description)],i));
 (d.experience||[]).forEach((x,i)=>add($("about-timeline"),"timeline-item",[
   make("span","timeline-date",x.period),make("h3","",x.title),
   make("span","timeline-org",x.organization),make("p","",x.description)],i));
 (d.organizations||[]).forEach((x,i)=>{
   const c=make("article","org-detail card reveal");c.id=x.id;
   c.style.setProperty("--delay",Math.min(i*65,260)+"ms");
   const head=make("div","org-detail-head"),code=make("div","org-detail-code",x.code),name=make("div");
   name.append(make("h2","",x.name),make("span","org-detail-role",x.role+" · "+x.period));
   head.append(code,name);c.append(head,make("p","",x.description),make("p","org-motto",x.motto));
   if(x.url){const a=make("a","btn btn-outline org-official-link","Visit official platform ↗");a.href=x.url;a.target="_blank";a.rel="noopener noreferrer";c.append(a);}
   $("organization-details")?.append(c);
 });
 const projectRoot=$("project-details");
 const projectFilterBar=projectRoot?make("div","project-filters"):null;
 const projectCategories=[...new Set((d.projects||[]).map(x=>(x.category||x.status||"Other").trim()).filter(Boolean))];
 if(projectRoot&&projectFilterBar){
   const filters=["All",...projectCategories];
   filters.forEach((name,i)=>{
     const b=make("button","project-filter",name);b.type="button";
     b.setAttribute("aria-pressed",String(i===0));b.dataset.filter=name;
     projectFilterBar.append(b);
   });
   projectRoot.parentNode.insertBefore(projectFilterBar,projectRoot);
   projectFilterBar.addEventListener("click",e=>{
     const b=e.target.closest("button[data-filter]");if(!b)return;
     const chosen=b.dataset.filter;
     projectFilterBar.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
     projectRoot.querySelectorAll(".project-card").forEach(card=>{
       card.hidden=chosen!=="All"&&card.dataset.category!==chosen;
     });
   });
 }
 (d.projects||[]).forEach((x,i)=>{
   const c=add(projectRoot,"project-card",[],i);if(!c)return;
   const img=make("img","project-thumb");
   img.src=x.image||projectImages[x.title]||"";
   img.alt=x.imageAlt||x.title;img.loading="lazy";img.decoding="async";
   img.onerror=()=>{img.classList.add("image-fallback");img.removeAttribute("src");};
   c.append(img);
   if(x.imageNote)c.append(make("span","image-note",x.imageNote));
   const category=(x.category||x.status||"Other").trim();
   c.dataset.category=category;
   c.append(make("span","project-index",String(i+1).padStart(2,"0")),
     make("span","project-status",x.status),make("span","project-category",x.category),
     make("h3","",x.title),make("p","",x.description));
   if(x.url){const a=make("a","project-visit","Explore related platform ↗");a.href=x.url;a.target="_blank";a.rel="noopener noreferrer";c.append(a);}
   if(x.title==="Blue Enigma"){const a=make("a","project-visit","Enter Blue Enigma ↗");a.href="blue-enigma.html";c.append(a);}
 });
 (d.principles||[]).forEach((x,i)=>add($("project-principles"),"principle-card",[
   make("span","project-category",String(i+1).padStart(2,"0")+" · WORKING PRINCIPLE"),
   make("h3","",x.title),make("p","",x.description)],i));
 (d.achievements||[]).forEach((x,i)=>{
   const w=make("article","achievement-item reveal");w.style.setProperty("--delay",i*70+"ms");
   const body=make("div");body.append(make("h3","",x.title),make("p","",x.description));
   w.append(make("span","achievement-year",x.year),body,make("span","achievement-star","✦"));
   $("achievement-details")?.append(w);
 });
 (d.articles||[]).forEach((x,i)=>add($("article-grid"),"article-card",[
   make("span","article-category",x.category),make("h3","",x.title),make("p","",x.intro),
   (()=>{const a=make("a","","Read reflection ↓");a.href="#article-"+i;return a;})()],i));
 (d.articles||[]).forEach((x,i)=>{
   const c=make("article","blog-feature card reveal");c.id="article-"+i;
   c.append(make("span","article-category",x.category),make("h2","",x.title),make("p","",x.body));
   $("article-grid")?.append(c);
 });
 if($("digital-name"))$("digital-name").textContent=d.name||"Omayer Hasan Rihan";
 if($("digital-role"))$("digital-role").textContent=d.role||"President, TalentVerse Bangladesh";
 if($("digital-tagline"))$("digital-tagline").textContent=d.tagline||"Leadership Through Action.";
 if($("digital-email"))$("digital-email").textContent=d.email?("Email: "+d.email):"A public email address has not been added yet.";
 if($("contact-email-link")&&d.email)$("contact-email-link").href="mailto:"+d.email;

 // QR is created only for the public profile URL; no personal contact data is encoded.
 const digitalCard=document.querySelector(".digital-card");
 if(digitalCard&&!digitalCard.querySelector(".digital-qr")){
   const qr=make("div","digital-qr");
   const img=document.createElement("img");
   img.alt="QR code for opening this public digital profile";
   img.loading="lazy";img.decoding="async";
   img.src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=8&data="+encodeURIComponent(location.href);
   img.onerror=()=>{img.hidden=true;};
   const note=make("p","","Scan this code with a phone camera to open the public digital profile. The QR contains only this page URL.");
   qr.append(img,note);digitalCard.append(qr);
 }
})();