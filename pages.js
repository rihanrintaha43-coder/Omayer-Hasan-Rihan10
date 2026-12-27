(() => {
 const d=window.PORTFOLIO_DATA||{},$=id=>document.getElementById(id);
 const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
 function revealCard(root,cls,children,i=0){if(!root)return;const c=make("article",cls+" card reveal");c.style.setProperty("--delay",Math.min(i*65,260)+"ms");children.forEach(x=>c.append(x));root.append(c);}
 if($("about-full"))$("about-full").textContent=d.about||"";
 const at=$("about-timeline");(d.experience||[]).forEach((x,i)=>revealCard(at,"timeline-item",[make("span","timeline-date",x.period),make("h3","",x.title),make("span","timeline-org",x.organization),make("p","",x.description)],i));
 const orgRoot=$("organization-details");(d.organizations||[]).forEach((x,i)=>{const section=document.createElement("article");section.className="org-detail card reveal";section.id=x.id;const head=make("div","org-detail-head");head.append(make("div","org-detail-code",x.code),(()=>{const w=make("div");w.append(make("h2","",x.name),make("span","org-detail-role",x.role+" · "+x.period));return w;})());section.append(head,make("p","",x.description),make("p","org-motto",x.motto));orgRoot?.append(section);});
 const pr=$("project-details");(d.projects||[]).forEach((x,i)=>revealCard(pr,"project-card",[make("span","project-index",String(i+1).padStart(2,"0")),make("span","project-status",x.status),make("span","project-category",x.category),make("h3","",x.title),make("p","",x.description)],i));
 const ar=$("achievement-details");(d.achievements||[]).forEach((x,i)=>{const wrap=make("article","achievement-item reveal");wrap.style.setProperty("--delay",i*70+"ms");const body=make("div");body.append(make("h3","",x.title),make("p","",x.description));wrap.append(make("span","achievement-year",x.year),body,make("span","achievement-star","✦"));ar?.append(wrap);});
 if($("digital-name"))$("digital-name").textContent=d.name||"Omayer Hasan Rihan";
 if($("digital-role"))$("digital-role").textContent=d.role||"President, TalentVerse Bangladesh";
 if($("digital-tagline"))$("digital-tagline").textContent=d.tagline||"Leadership Through Action.";
 if($("digital-email"))$("digital-email").textContent=d.email?("Email · "+d.email):"Email details will be added when confirmed.";
 if($("email-display"))$("email-display").textContent=d.email?("Email · "+d.email):"";
 if($("reset-challenge"))$("reset-challenge").addEventListener("click",()=>{(d.challenge||[]).forEach((_,i)=>localStorage.removeItem("rihan-challenge-"+i));document.querySelectorAll("#challenge-tasks input").forEach(x=>x.checked=false);updateChallenge();});
 const taskRoot=$("challenge-tasks");if(taskRoot){(d.challenge||[]).forEach((task,i)=>{const label=make("label","challenge-item");const input=make("input");input.type="checkbox";input.checked=localStorage.getItem("rihan-challenge-"+i)==="1";const text=make("div");text.append(make("b","",`Day ${i+1}`),make("span","",task));label.append(input,text);taskRoot.append(label);input.addEventListener("change",()=>{localStorage.setItem("rihan-challenge-"+i,input.checked?"1":"0");updateChallenge();});});updateChallenge();}
 function updateChallenge(){const boxes=[...document.querySelectorAll("#challenge-tasks input")],done=boxes.filter(x=>x.checked).length;if($("challenge-count"))$("challenge-count").textContent=`${done} / ${boxes.length} completed`;if($("challenge-bar"))$("challenge-bar").style.width=(boxes.length?done/boxes.length*100:0)+"%";}
})();
