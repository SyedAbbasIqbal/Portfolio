/* ===== HELPERS ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
/** Builds an element with textContent only (no innerHTML, so content can't inject HTML). */
function h(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") e.className = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  e.append(...kids.flat().filter(x => x != null && x !== false && x !== ""));
  return e;
}
const ext = (href, text, cls) => h("a", { class: cls, href, target: "_blank", rel: "noopener noreferrer" }, text);
const pills = list => h("div", { class: "pills" }, list.map(t => h("span", { class: "pill" }, t)));
const checks = list => h("ul", { class: "checks" }, list.map(x => h("li", {}, x)));

/* ===== THEME: dark/light toggle, remembered in the browser ===== */
function initTheme() {
  const btn = $("#themeBtn");
  let t = "dark";
  try { t = localStorage.getItem("theme") || "dark"; } catch {}
  const apply = x => {
    document.documentElement.dataset.theme = x;
    btn.textContent = x === "dark" ? "☀" : "☾";
    btn.setAttribute("aria-label", x === "dark" ? "Switch to light theme" : "Switch to dark theme");
  };
  apply(t);
  btn.addEventListener("click", () => {
    t = t === "dark" ? "light" : "dark";
    apply(t);
    try { localStorage.setItem("theme", t); } catch {}
  });
}

/* ===== NAVBAR: mobile menu + highlight the section being viewed ===== */
function initNavbar() {
  const links = $("#navLinks"), toggle = $(".nav__toggle");
  toggle.addEventListener("click", () => toggle.setAttribute("aria-expanded", links.classList.toggle("open")));
  links.addEventListener("click", e => {
    if (e.target.tagName === "A") { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
  });
  const map = new Map($$("a", links).map(a => [a.getAttribute("href").slice(1), a]));
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    map.forEach(a => a.classList.remove("active"));
    map.get(e.target.id)?.classList.add("active");
  }), { rootMargin: "-45% 0px -50% 0px" });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}

/* ===== HERO: typing animation (skipped if the visitor prefers reduced motion) ===== */
function initTyping() {
  const el = $("#typed"), roles = PORTFOLIO.roles;
  if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let r = 0, i = 0, del = false;
  (function tick() {
    const word = roles[r];
    i += del ? -1 : 1;
    el.textContent = word.slice(0, i);
    let delay = del ? 45 : 90;
    if (!del && i === word.length) { del = true; delay = 1800; }
    else if (del && i === 0) { del = false; r = (r + 1) % roles.length; delay = 400; }
    setTimeout(tick, delay);
  })();
}

/* ===== PHOTOS: show "SA" initials if assets/photo.jpg is missing ===== */
function initPhotos() {
  $$(".photo-frame").forEach(f => {
    const img = $("img", f), fail = () => f.classList.add("no-photo");
    if (img.complete && !img.naturalWidth) fail();
    img.addEventListener("error", fail);
  });
}

/* ===== SKILLS: category tabs + search ===== */
function renderSkills() {
  const tabs = $("#skillTabs"), grid = $("#skillGrid"), q = $("#skillSearch");
  const cats = ["All", ...new Set(PORTFOLIO.skills.flatMap(s => s.cats))];
  const initials = n => (n.includes(" ") ? n.split(" ").map(w => w[0]).join("").slice(0, 2) : n.slice(0, 2)).toUpperCase();
  let cat = "All";
  const draw = () => {
    const term = q.value.trim().toLowerCase();
    const list = PORTFOLIO.skills.filter(s => (cat === "All" || s.cats.includes(cat)) && s.name.toLowerCase().includes(term));
    grid.replaceChildren(...(list.length
      ? list.map(s => h("div", { class: "card skill" },
          h("span", { class: "skill__icon", "aria-hidden": "true" }, s.icon ? h("img", { src: s.icon, alt: "" }) : initials(s.name)),
          h("span", {}, s.name)))
      : [h("p", { class: "empty" }, "No skills match your search.")]));
  };
  tabs.replaceChildren(...cats.map(c => h("button", {
    class: "tab" + (c === cat ? " active" : ""), type: "button",
    onclick: e => { cat = c; $$(".tab", tabs).forEach(b => b.classList.toggle("active", b === e.currentTarget)); draw(); }
  }, c)));
  q.addEventListener("input", draw);
  draw();
}

/* ===== EXPERIENCE: timeline cards ===== */
function renderExperience() {
  $("#expList").replaceChildren(...PORTFOLIO.experience.map(x =>
    h("div", { class: "timeline__item" }, h("article", { class: "card" },
      h("h3", {}, x.role),
      h("p", { class: "meta" }, `${x.company}, ${x.period}, ${x.place}`),
      pills(x.tags), checks(x.points)))));
}

/* ===== PROJECTS: cards + details popup (<dialog>) ===== */
function renderProjects() {
  const dlg = $("#projectModal"), body = $("#modalBody");
  const open = p => {
    body.replaceChildren(
      h("h3", {}, p.title), h("p", { class: "meta" }, p.subtitle),
      h("h4", {}, "Core objective"), h("p", {}, p.objective),
      h("h4", {}, "Key highlights"), checks(p.highlights),
      h("h4", {}, "Modular flow"),
      h("div", { class: "flow" }, p.flow.flatMap((f, i) => i ? [h("span", { class: "arrow", "aria-hidden": "true" }, "→"), h("span", {}, f)] : [h("span", {}, f)])),
      h("h4", {}, "Tech stack"), pills(p.stack),
      h("div", { class: "modal__actions" },
        p.demo && ext(p.demo, "Live Demo", "btn btn--primary"),
        p.repo && ext(p.repo, "View Code on GitHub", "btn btn--primary"),
        h("button", { class: "btn", type: "button", onclick: () => dlg.close() }, "Close")));
    dlg.showModal();
  };
  $("#projectGrid").replaceChildren(...PORTFOLIO.projects.map(p =>
    h("article", { class: "card project" },
      h("span", { class: "project__type" }, p.kind), h("h3", {}, p.title),
      h("p", { class: "meta" }, p.subtitle), h("p", {}, p.summary),
      checks(p.highlights), pills(p.stack),
      h("div", { class: "project__actions" },
        p.demo && ext(p.demo, "Live Demo", "btn btn--primary"),
        h("button", { class: "btn btn--dashed", type: "button", onclick: () => open(p) }, "Details & Architecture")))));
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); }); // click outside closes
}

/* ===== CERTIFICATIONS: hidden when the list in data.js is empty ===== */
function renderCerts() {
  const list = PORTFOLIO.certifications;
  if (!list.length) { $("#certifications").hidden = true; $('a[href="#certifications"]').hidden = true; return; }
  $("#certList").replaceChildren(...list.map(c =>
    h("div", { class: "card cert" }, h("span", { class: "cert__icon", "aria-hidden": "true" }, "★"),
      h("div", {}, h("h3", {}, c.title), h("p", { class: "meta" }, c.issuer)))));
}

/* ===== CONTACT FORM: validate, spam checks, send through Web3Forms to Gmail ===== */
function initContactForm() {
  const f = $("#contactForm"), st = $("#formStatus"), btn = $("button[type=submit]", f);
  let last = 0;
  const say = (m, c = "") => { st.textContent = m; st.className = "status " + c; };
  f.addEventListener("submit", async e => {
    e.preventDefault();
    if (f.botcheck.checked) return; // honeypot: only bots tick this hidden box
    const d = Object.fromEntries(new FormData(f));
    const wait = CONFIG.COOLDOWN_SECONDS * 1000 - (Date.now() - last);
    if (wait > 0) return say(`Please wait ${Math.ceil(wait / 1000)} seconds before sending another message.`, "err");
    if (!d.name.trim() || !d.message.trim()) return say("Enter your name and a message.", "err");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) return say("Enter a valid email address.", "err");
    if (!CONFIG.WEB3FORMS_KEY) return say("The form isn't set up yet. Please email syedabbas.k21@gmail.com.", "err");
    btn.disabled = true; say("Sending...");
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: CONFIG.WEB3FORMS_KEY, name: d.name.trim(), email: d.email.trim(),
          subject: d.subject.trim() || "New message from portfolio", message: d.message.trim(), from_name: "Portfolio website" })
      });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error("send failed");
      last = Date.now(); f.reset(); say("Thank you! Your message has been sent.", "ok");
    } catch { say("Couldn't send your message. Try again or email syedabbas.k21@gmail.com.", "err"); }
    finally { btn.disabled = false; }
  });
}

/* ===== BACK TO TOP ===== */
function initBackToTop() {
  const b = $("#toTop");
  addEventListener("scroll", () => b.classList.toggle("show", scrollY > 500), { passive: true });
  b.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
}

[initTheme, initNavbar, initTyping, initPhotos, renderSkills, renderExperience, renderProjects, renderCerts, initContactForm, initBackToTop].forEach(fn => fn());
