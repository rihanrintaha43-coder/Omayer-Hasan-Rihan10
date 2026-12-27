(() => {
 const d=window.PORTFOLIO_DATA||{},$=id=>document.getElementById(id);
 function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
 function card(root,cls,children,i=0){if(!root)return;const n=el("article",cls+" card reveal");n.style.setProperty("--delay",Math.min(i*65,260)+"ms");children.forEach(x=>n.append(x));root.append(n);}
 const title=$("hero-name");if(title){title.replaceChildren();const full=(d.name||"Omayer Hasan Rihan").trim().split(/\s+/);const lastName=full.pop()||"Rihan";const first=document.createTextNode(full.join(" "));const last=el("span","",lastName);title.append(first,document.createElement("br"),last);}
 if($("hero-role"))$("hero-role").textContent=d.role||"President, TalentVerse Bangladesh";
 if($("hero-description"))$("hero-description").textContent=d.heroIntro||"A student and youth leader.";
 if($("about-text"))$("about-text").textContent=d.about||"";
 if($("about-role"))$("about-role").textContent=d.role||"";
 if($("about-location"))$("about-location").textContent=d.location||"Bangladesh";
 const stats=$("stats-bar");(d.stats||[]).forEach((s,i)=>{const w=el("div","stat");w.append(el("strong","",s.value),el("p","",s.label));stats?.append(w);});
 const orgs=$("org-grid");(d.organizations||[]).forEach((x,i)=>{const n=card(orgs,"org-card",[el("span","org-code",x.code),el("span","org-arrow","↗"),el("h3","",x.name),el("span","org-role",x.role),el("p","",x.description),el("p","org-motto",x.motto)],i);});
 const exp=$("timeline");(d.experience||[]).forEach((x,i)=>card(exp,"timeline-item",[el("span","timeline-date",x.period),el("h3","",x.title),el("span","timeline-org",x.organization),el("p","",x.description)],i));
 const skills=$("skill-chips");(d.skills||[]).forEach((s,i)=>{const n=el("span","skill-chip reveal",s);n.style.setProperty("--delay",Math.min(i*40,240)+"ms");skills?.append(n);});
 const edu=$("education-grid");(d.education||[]).forEach((x,i)=>card(edu,"education-card",[el("small","",x.period),el("h3","",x.title),el("p","",x.institution),el("p","",x.description)],i));
 const projects=$("project-grid");(d.projects||[]).forEach((x,i)=>card(projects,"project-card",[el("span","project-index",String(i+1).padStart(2,"0")),el("span","project-status",x.status),el("span","project-category",x.category),el("h3","",x.title),el("p","",x.description)],i));
 const achievements=$("achievement-list");(d.achievements||[]).forEach((x,i)=>{const wrap=el("article","achievement-item reveal");wrap.style.setProperty("--delay",i*70+"ms");const content=el("div");content.append(el("h3","",x.title),el("p","",x.description));wrap.append(el("span","achievement-year",x.year),content,el("span","achievement-star","✦"));achievements?.append(wrap);});
 const troot=$("testimonial-grid"),approved=(d.testimonials||[]).filter(x=>x.approved&&x.comment&&x.name);if(approved.length){approved.forEach((x,i)=>card(troot,"testimonial-card",[el("blockquote","",`“${x.comment}”`),el("h3","",x.name),el("small","",x.role||"")],i));}else{const empty=el("div","testimonial-empty reveal","Approved testimonials will appear here after each contributor confirms their statement.");troot?.append(empty);}
})();