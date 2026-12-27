(() => {
const d=window.PORTFOLIO_DATA||{},$=id=>document.getElementById(id);
const put=(id,v)=>{if($(id)&&v)$(id).textContent=v};
put("role",d.role);put("about-role",d.role);put("about-text",d.about);put("year",new Date().getFullYear());
const img=$("photo"),fallback=$("fallback");if(img){img.src=d.photo||"photo.jpg";img.onerror=()=>{img.style.display="none";if(fallback)fallback.style.display="grid"};img.onload=()=>{if(fallback)fallback.style.display="none"}}
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
function card(root,cls,children){const n=el("article",cls+" reveal");children.forEach(c=>n.append(c));root.append(n);return n}
const org=$("orgs");(d.organizations||[]).forEach(x=>card(org,"org-card",[el("span","org-code",x.code),el("span","arrow","↗"),el("h3","",x.title),el("p","role-tag",x.role+" · "+x.tagline),el("p","",x.description)]));
const exp=$("experience");(d.experience||[]).forEach(x=>card(exp,"timeline-item",[el("h3","",x.title),el("small","",x.organization+" · "+x.period),el("p","",x.description)]));
const skills=$("skills-list");(d.skills||[]).forEach(x=>skills.append(el("span","skill reveal",x)));
const edu=$("education-list");(d.education||[]).forEach(x=>card(edu,"edu-card",[el("small","",x.period),el("h3","",x.title),el("p","",x.institution),el("p","",x.description)]));
const projects=$("projects-list");if(!(d.projects||[]).length)card(projects,"project-card",[el("small","","COMING SOON"),el("h3","","More projects ahead"),el("p","","Selected projects and initiatives will be featured here as they develop.")]);else d.projects.forEach(x=>card(projects,"project-card",[el("small","",x.category||"PROJECT"),el("h3","",x.title),el("p","",x.description)]));
const ach=$("achievements-list");(d.achievements||[]).forEach(x=>card(ach,"achievement",[el("b","",x.year),(()=>{const w=el("div");w.append(el("h3","",x.title),el("p","",x.description));return w})(),el("span","","✦")]));
const testimonials=$("testimonials-list"),approved=(d.testimonials||[]).filter(x=>x.approved);if(!approved.length)card(testimonials,"testimonial-card",[el("p","","Testimonials will be added here when approved.")]);else approved.forEach(x=>card(testimonials,"testimonial-card",[el("blockquote","",'“'+x.comment+'”'),el("h3","",x.name),el("small","",x.role)]));
(d.socials||[]).filter(x=>x.url).forEach(s=>["hero-social","socials"].forEach(id=>{const root=$(id);if(root){const a=el("a","",s.label);a.href=s.url;a.target="_blank";a.rel="noopener noreferrer";root.append(a)}}));
if(d.email){$("email").href="mailto:"+d.email}
const menu=$("menu"),nav=$("nav");menu?.addEventListener("click",()=>nav.classList.toggle("open"));nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const targets=document.querySelectorAll(".reveal");if("IntersectionObserver"in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible");else e.target.classList.remove("visible")}),{threshold:.12,rootMargin:"0px 0px -30px 0px"});targets.forEach(x=>io.observe(x))}else targets.forEach(x=>x.classList.add("visible"));
const progress=$("progress"),back=$("backtop");function scroll(){const max=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.width=(max?scrollY/max*100:0)+"%";back?.classList.toggle("show",scrollY>450)}addEventListener("scroll",scroll,{passive:true});scroll();back?.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
const secs=[...document.querySelectorAll("main section[id]")];if("IntersectionObserver"in window){const active=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)nav?.querySelectorAll("a").forEach(a=>a.classList.toggle("active",a.hash==="#"+e.target.id))}),{rootMargin:"-35% 0px -55% 0px"});secs.forEach(s=>active.observe(s))}
})();