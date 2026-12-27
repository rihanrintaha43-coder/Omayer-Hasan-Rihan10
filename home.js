(() => {
 const d=window.PORTFOLIO_DATA||{},$=id=>document.getElementById(id);
 const make=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x;};
 function add(root,cls,parts,index=0){if(!root)return;const card=make("article",cls+" card reveal");card.style.setProperty("--delay",Math.min(index*65,260)+"ms");parts.forEach(p=>card.append(p));root.append(card);}
 if($("hero-description"))$("hero-description").textContent=d.intro||"";
 if($("hero-role"))$("hero-role").textContent=d.role||"";
 if($("about-text"))$("about-text").textContent=d.about||"";
 if($("about-role"))$("about-role").textContent=d.role||"";
 if($("about-location"))$("about-location").textContent=d.location||"Bangladesh";
 (d.stats||[]).forEach(s=>{const c=make("div","stat");c.append(make("strong","",s.value),make("p","",s.label));$("stats-bar")?.append(c);});
 (d.organizations||[]).forEach((x,i)=>{const c=add($("org-grid"),"org-card",[make("span","org-code",x.code),make("span","org-arrow","↗"),make("h3","",x.name),make("span","org-role",x.role),make("p","",x.description),make("p","org-motto",x.motto)],i);});
 (d.experience||[]).forEach((x,i)=>add($("timeline"),"timeline-item",[make("span","timeline-date",x.period),make("h3","",x.title),make("span","timeline-org",x.organization),make("p","",x.description)],i));
 (d.education||[]).forEach((x,i)=>add($("education-grid"),"education-card",[make("small","",x.period),make("h3","",x.title),make("p","",x.institution),make("p","",x.description)],i));
 (d.skills||[]).forEach((x,i)=>{const n=make("article","skill-card card reveal");n.style.setProperty("--delay",Math.min(i*55,275)+"ms");n.append(make("span","skill-number",String(i+1).padStart(2,"0")));const body=make("div");body.append(make("h3","",x.name),make("p","",x.description));n.append(body);$("skill-list")?.append(n);});
 (d.contributions||[]).forEach((x,i)=>add($("contribution-grid"),"contribution-card",[make("span","project-index",x.number),make("span","project-category",x.category),make("h3","",x.title),make("p","",x.description)],i));
 (d.projects||[]).forEach((x,i)=>add($("project-grid"),"project-card",[make("span","project-index",String(i+1).padStart(2,"0")),make("span","project-status",x.status),make("span","project-category",x.category),make("h3","",x.title),make("p","",x.description)],i));
 (d.achievements||[]).forEach((x,i)=>{const wrap=make("article","achievement-item reveal");wrap.style.setProperty("--delay",i*75+"ms");const body=make("div");body.append(make("h3","",x.title),make("p","",x.description));wrap.append(make("span","achievement-year",x.year),body,make("span","achievement-star","✦"));$("achievement-list")?.append(wrap);});
 (d.principles||[]).forEach((x,i)=>add($("principle-grid"),"principle-card",[make("span","project-category",String(i+1).padStart(2,"0")+" · PERSONAL PRINCIPLE"),make("h3","",x.title),make("p","",x.description)],i));
})();