(() => {
  const d = window.PORTFOLIO_DATA || {};
  const byId = id => document.getElementById(id);
  const put = (id, value) => { if (byId(id) && value) byId(id).textContent = value; };
  put("hero-role", d.role);
  put("hero-statement", d.statement);
  put("about-text", d.about);
  put("year", new Date().getFullYear());
  const photo = byId("profile-photo");
  const fallback = byId("photo-fallback");
  if (photo) {
    photo.src = d.photo || "photo.jpg";
    photo.onerror = () => { photo.style.display = "none"; if (fallback) fallback.style.display = "grid"; };
    photo.onload = () => { if (fallback) fallback.style.display = "none"; };
  }
  function cards(id, items, fields) {
    const root = byId(id); if (!root || !Array.isArray(items)) return;
    root.replaceChildren();
    items.forEach(item => {
      const card = document.createElement("article"); card.className = "info-card";
      const title = document.createElement("h3"); title.textContent = item[fields[0]] || "";
      const meta = document.createElement("p"); meta.className = "card-meta"; meta.textContent = [item[fields[1]], item.period].filter(Boolean).join(" · ");
      const desc = document.createElement("p"); desc.textContent = item.description || "";
      card.append(title, meta, desc); root.append(card);
    });
  }
  cards("experience-list", d.experience, ["title","organization"]);
  cards("education-list", d.education, ["title","organization"]);
  cards("achievements-list", d.achievements, ["title","organization"]);
  cards("events-list", d.events, ["title","organization"]);
  cards("testimonials-list", (d.testimonials || []).filter(x => x.approved), ["name","role"]);
  const skills = byId("skills-list");
  (d.skills || []).forEach(value => { const el = document.createElement("span"); el.className = "skill"; el.textContent = value; skills?.append(el); });
  const email = byId("email-link");
  if (d.email && email) { email.href = "mailto:" + d.email; email.textContent = d.email; }
  const socials = byId("social-links");
  (d.socials || []).forEach(s => { if (!s.url) return; const a = document.createElement("a"); a.href = s.url; a.textContent = s.label || "Social"; a.target = "_blank"; a.rel = "noopener noreferrer"; socials?.append(a); });
})();
