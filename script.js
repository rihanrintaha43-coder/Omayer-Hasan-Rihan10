(() => {
 const d = window.PORTFOLIO_DATA || {};
 const $ = id => document.getElementById(id);
 $("heroStatement").textContent = d.statement || "";
 $("aboutText").textContent = d.about || "";
 if (d.photo) $("profilePhoto").src = d.photo;
 if (d.email) { $("emailLink").href = "mailto:"+d.email; $("emailText").textContent = d.email; }
 $("year").textContent = new Date().getFullYear();
 $("stats").innerHTML = (d.stats||[]).map(s=>`<div class="stat"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`).join("");
 $("experienceList").innerHTML = (d.experience||[]).map(x=>`<article class="timeline-item"><small>${esc(x.period)}</small><h3>${esc(x.role)} · ${esc(x.organization)}</h3><p>${esc(x.detail)}</p></article>`).join("");
 $("educationList").innerHTML = (d.education||[]).map(x=>`<article class="stack-item"><small>${esc(x.period)}</small><h3>${esc(x.school)}</h3><p>${esc(x.detail)}</p></article>`).join("");
 $("skillsList").innerHTML = (d.skills||[]).map(x=>`<span>${esc(x)}</span>`).join("");
 $("achievementList").innerHTML = (d.achievements||[]).map(x=>`<article class="achievement-card"><div class="number">${esc(x.number)}</div><h3>${esc(x.title)}</h3><p>${esc(x.detail)}</p></article>`).join("");
 $("testimonialList").innerHTML = (d.testimonials||[]).filter(x=>x.approved).map(x=>`<article class="testimonial-card"><p>“${esc(x.quote)}”</p><h3>${esc(x.name)}</h3><small>${esc(x.title)}</small></article>`).join("") || '<p class="empty">Approved testimonials will appear here.</p>';
 $("menuToggle").addEventListener("click",()=>$("nav").classList.toggle("open"));
 document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>$("nav").classList.remove("open")));
 function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
})();