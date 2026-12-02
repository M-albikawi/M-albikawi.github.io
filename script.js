/* =====================================================================
   Moussa Albikawi — profielsite (inhoud komt uit data.js)
   ===================================================================== */
const P = PROFILE;
const $ = (id) => document.getElementById(id);
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const initials = (s) => s.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------------------- Talen ---------------------------- */
const LANGS = ["nl", "en", "fr"];
let lang = localStorage.getItem("lang");
if (!LANGS.includes(lang)) lang = "nl"; // Nederlands is standaard
const t = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.nl ?? "" : v ?? "");

const UI = {
  nl: {
    title: "Profiel", navAbout: "Over mij", navPassions: "Passies", navJourney: "Traject", navCerts: "Certificaten",
    navSkills: "Vaardigheden", navContact: "Contact",
    status: "Open voor werk & samenwerkingen", hello: "Hallo, ik ben",
    ctaContact: "Contacteer mij", ctaJourney: "Bekijk mijn traject", downloadCv: "Download CV",
    aboutTitle: "Gefascineerd door hoe alles achter de schermen werkt.",
    passionsTitle: "Waar ik gepassioneerd over ben.",
    journeyTitle: "Mijn traject tot nu.",
    certsTitle: "Licenties & certificaten.",
    skillsTitle: "Wat ik in huis heb.",
    contactTitle: "Laten we samen iets bouwen.",
    contactText: "Interesse in een samenwerking, stage of gewoon een babbel? Stuur me gerust een bericht — ik antwoord snel.",
    education: "Opleidingen", experience: "Ervaring", languages: "Talen",
    current: "Huidig", obtained: "Behaald op", viewCert: "Bekijk certificaat",
    sendMail: "Stuur een e-mail", copyMail: "Kopieer e-mail", copied: "Gekopieerd!",
    footer: "Ontworpen & gebouwd met passie in België", theme: "Wissel thema", all: "Alles",
  },
  en: {
    title: "Profile", navAbout: "About", navPassions: "Passions", navJourney: "Journey", navCerts: "Certificates",
    navSkills: "Skills", navContact: "Contact",
    status: "Open to work & collaborations", hello: "Hi, I'm",
    ctaContact: "Contact me", ctaJourney: "View my journey", downloadCv: "Download CV",
    aboutTitle: "Fascinated by how everything works behind the scenes.",
    passionsTitle: "What I'm passionate about.",
    journeyTitle: "My journey so far.",
    certsTitle: "Licenses & certifications.",
    skillsTitle: "What I bring to the table.",
    contactTitle: "Let's build something together.",
    contactText: "Interested in a collaboration, an internship or just a chat? Feel free to send me a message — I reply quickly.",
    education: "Education", experience: "Experience", languages: "Languages",
    current: "Current", obtained: "Issued", viewCert: "View certificate",
    sendMail: "Send an email", copyMail: "Copy email", copied: "Copied!",
    footer: "Designed & built with passion in Belgium", theme: "Toggle theme", all: "All",
  },
  fr: {
    title: "Profil", navAbout: "À propos", navPassions: "Passions", navJourney: "Parcours", navCerts: "Certificats",
    navSkills: "Compétences", navContact: "Contact",
    status: "Ouvert au travail & aux collaborations", hello: "Bonjour, je suis",
    ctaContact: "Me contacter", ctaJourney: "Voir mon parcours", downloadCv: "Télécharger le CV",
    aboutTitle: "Fasciné par tout ce qui se passe en coulisses.",
    passionsTitle: "Ce qui me passionne.",
    journeyTitle: "Mon parcours jusqu'ici.",
    certsTitle: "Licences & certifications.",
    skillsTitle: "Ce que je sais faire.",
    contactTitle: "Construisons quelque chose ensemble.",
    contactText: "Intéressé par une collaboration, un stage ou simplement une discussion ? Envoyez-moi un message — je réponds rapidement.",
    education: "Formation", experience: "Expérience", languages: "Langues",
    current: "Actuel", obtained: "Obtenu le", viewCert: "Voir le certificat",
    sendMail: "Envoyer un e-mail", copyMail: "Copier l'e-mail", copied: "Copié !",
    footer: "Conçu & développé avec passion en Belgique", theme: "Changer de thème", all: "Tout",
  },
};

/* ---------------------------- Iconen ---------------------------- */
const ICONS = {
  linkedin: `<svg class="fill" viewBox="0 0 24 24"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>`,
  github: `<svg class="fill" viewBox="0 0 24 24"><path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57l-.02-2.04c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.21.69.82.57A12 12 0 0 0 12 .3"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor"/></svg>`,
  discord: `<svg viewBox="0 0 24 24"><path d="M8.5 6.5a17 17 0 0 1 7 0M8 17.5a14 14 0 0 0 8 0"/><path d="M9 6.2 8.3 5C6.6 5.3 5 5.9 3.8 6.8 2.2 9.4 1.6 12.6 2 16c1.4 1.2 3 2 4.8 2.4l1-1.9M15 6.2l.7-1.2c1.7.3 3.3.9 4.5 1.8 1.6 2.6 2.2 5.8 1.8 9.2-1.4 1.2-3 2-4.8 2.4l-1-1.9"/><circle cx="9" cy="12.5" r="1.3"/><circle cx="15" cy="12.5" r="1.3"/></svg>`,
};
const SOCIAL_NAMES = { linkedin: "LinkedIn", github: "GitHub", instagram: "Instagram", discord: "Discord" };
const SVG = {
  cert: `<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="6"/><path d="M8.5 13.8 7 22l5-3 5 3-1.5-8.2"/><path d="m9.5 9 1.7 1.7L14.5 7.5"/></svg>`,
  check: `<svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg>`,
  cal: `<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>`,
  ext: `<svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg>`,
};

/* ---------------------- Vaste (taal-onafhankelijke) inhoud ---------------------- */
const [first, ...rest] = P.name.split(" ");
$("heroName").innerHTML = `${esc(first)}<span class="last">${esc(rest.join(" "))}</span>`;
$("logo").textContent = initials(P.name);
$("brandName").textContent = "~/" + P.name.toLowerCase().replace(/\s+/g, "-");
$("avatar").innerHTML = P.photo
  ? `<img src="${esc(P.photo)}" alt="${esc(P.name)}" style="object-position:${esc(P.photoPosition || "center")}">`
  : initials(P.name);
$("year").textContent = new Date().getFullYear();
$("footName").textContent = P.name;
$("mailBtn").href = `mailto:${P.email}`;
$("mailText").textContent = P.email;
if (P.cv) $("cvBtn").href = P.cv; else $("cvBtn").remove();

const socialHtml = Object.entries(P.links)
  .filter(([, url]) => url)
  .map(([k, url]) => `<a class="social" href="${esc(url)}" target="_blank" rel="noopener">${ICONS[k] || ""}<span>${SOCIAL_NAMES[k] || k}</span></a>`)
  .join("");
$("socials").innerHTML = socialHtml;
$("contactSocials").innerHTML = socialHtml;


/* ---------------------------- Renderen ---------------------------- */
let firstRender = true;
let activeTab = 0;
const rv = (d = 0) => `reveal${firstRender ? "" : " in"}" style="--d:${d}s`;

const tItem = (title, org, period, text, current, i) => `
  <li class="card spot t-item ${current ? "current " : ""}${rv(i * 0.08)}">
    <span class="t-dot"></span>
    <div class="t-top">
      <span class="t-period">${esc(period)}</span>
      ${current ? `<span class="badge">${esc(UI[lang].current)}</span>` : ""}
    </div>
    <h4>${esc(title)}</h4>
    <div class="t-org">${esc(org)}</div>
    ${text ? `<p>${esc(text)}</p>` : ""}
  </li>`;

function renderSkills() {
  const groups = P.skills;
  $("skillTabs").innerHTML = groups
    .map((g, i) => `<button class="tab${i === activeTab ? " active" : ""}" role="tab" data-i="${i}">${esc(t(g.group))}<span class="count">${g.items.length}</span></button>`)
    .join("");
  const g = groups[activeTab];
  $("skillPanel").innerHTML = g.items
    .map((s, i) => `
      <div class="card spot skill" style="animation-delay:${i * 0.04}s">
        <div class="skill-top"><span class="skill-name">${esc(t(s.name))}</span><span class="skill-lvl">${s.level}%</span></div>
        <div class="bar"><i data-w="${Number(s.level) || 0}"></i></div>
        ${s.text ? `<p class="skill-text">${esc(t(s.text))}</p>` : ""}
      </div>`)
    .join("");
  requestAnimationFrame(() => requestAnimationFrame(() =>
    $("skillPanel").querySelectorAll(".bar i").forEach((b) => (b.style.width = b.dataset.w + "%"))
  ));
  $("skillTabs").querySelectorAll(".tab").forEach((b) =>
    b.addEventListener("click", () => { activeTab = +b.dataset.i; renderSkills(); })
  );
}

function render() {
  const ui = UI[lang];
  document.documentElement.lang = lang;
  document.title = `${P.name} — ${ui.title}`;
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = ui[el.dataset.i18n]));
  $("themeBtn").setAttribute("aria-label", ui.theme);

  const btns = [...document.querySelectorAll("#langSwitch button")];
  btns.forEach((b, i) => {
    b.classList.toggle("active", b.dataset.lang === lang);
    if (b.dataset.lang === lang) document.querySelector(".lang-pill").style.transform = `translateX(${i * 38}px)`;
  });

  // lopende band met technische skills
  const techNames = P.skills.filter((g) => !g.items.some((s) => s.text)).flatMap((g) => g.items.map((s) => t(s.name)));
  const marqueeHtml = techNames.map((n) => `<span>${esc(n)}</span>`).join("");
  $("marquee").innerHTML = marqueeHtml + marqueeHtml;

  $("heroSub").textContent = t(P.headline);
  $("location").textContent = t(P.location);
  $("aboutText").innerHTML = t(P.about).split(/\n\n+/).map((p) => `<p>${esc(p)}</p>`).join("");

  $("stats").innerHTML = (P.stats || [])
    .map((s, i) => `<div class="card spot stat ${rv(i * 0.08)}"><b data-count="${esc(s.value)}">${firstRender ? 0 : esc(s.value)}</b><span>${esc(t(s.label))}</span></div>`)
    .join("");

  $("langs").innerHTML = P.languages
    .map((l) => `
      <div class="lang">
        <b>${esc(t(l.name))}</b>
        <div class="dots" aria-label="${l.dots || 0}/5">${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= (l.dots || 0) ? "on" : ""}"></i>`).join("")}</div>
        <small>${esc(t(l.level))}</small>
      </div>`)
    .join("");

  $("passionsList").innerHTML = P.passions
    .map((p, i) => `
      <article class="card spot passion ${rv(i * 0.08)}">
        <span class="p-num">0${i + 1}</span>
        <div class="p-icon">${p.icon}</div>
        <h3>${esc(t(p.title))}</h3>
        <p>${esc(t(p.text))}</p>
      </article>`)
    .join("");

  $("education").innerHTML = `<span class="fill"></span>` +
    P.education.map((e, i) => tItem(t(e.degree), e.school, t(e.period), t(e.text), e.current, i)).join("");
  if (P.experience && P.experience.length) {
    $("experience").innerHTML = `<span class="fill"></span>` +
      P.experience.map((e, i) => tItem(t(e.role), e.company, t(e.period), t(e.text), false, i)).join("");
  } else {
    $("experienceCol").remove();
  }

  $("certs").innerHTML = P.certificates
    .map((c, i) => `
      <article class="card spot cert ${rv(i * 0.1)}">
        <div class="cert-icon">${SVG.cert}<span class="verified">${SVG.check}</span></div>
        <div>
          <div class="cert-issuer">${esc(t(c.issuer))}</div>
          <h3>${esc(t(c.name))}</h3>
          <div class="cert-date">${SVG.cal}${esc(ui.obtained)} ${esc(t(c.date))}</div>
          ${c.link ? `<a class="cert-link" href="${esc(c.link)}" target="_blank" rel="noopener">${esc(ui.viewCert)}${SVG.ext}</a>` : ""}
        </div>
      </article>`)
    .join("");

  renderSkills();
  startTyping();
  observeReveals();
  updateTimelines();
  firstRender = false;
}

/* ---------------------------- Typ-animatie ---------------------------- */
let typeTimer;
function startTyping() {
  clearTimeout(typeTimer);
  const roles = t(P.roles) || [];
  const el = $("typed");
  if (!roles.length) return;
  if (reduceMotion) { el.textContent = roles[0]; return; }
  let r = 0, c = 0, deleting = false;
  const tick = () => {
    const word = roles[r];
    c += deleting ? -1 : 1;
    el.textContent = word.slice(0, c);
    let wait = deleting ? 35 : 70;
    if (!deleting && c === word.length) { deleting = true; wait = 1800; }
    else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; wait = 350; }
    typeTimer = setTimeout(tick, wait);
  };
  el.textContent = "";
  tick();
}

/* ---------------------------- Verschijnen bij scrollen ---------------------------- */
const revealIO = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    en.target.querySelectorAll?.("[data-count]").forEach(countUp);
    if (en.target.matches("[data-count]")) countUp(en.target);
    revealIO.unobserve(en.target);
  });
}, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

function observeReveals() {
  document.querySelectorAll(".reveal:not(.in)").forEach((el) => revealIO.observe(el));
}

function countUp(b) {
  if (b.dataset.done) return;
  b.dataset.done = 1;
  const target = parseInt(b.dataset.count, 10);
  if (isNaN(target) || reduceMotion) { b.textContent = b.dataset.count; return; }
  const t0 = performance.now(), dur = 1400;
  const step = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    b.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------------------------- Tijdlijn vult zich bij scrollen ---------------------------- */
function updateTimelines() {
  const mid = innerHeight * 0.6;
  document.querySelectorAll(".timeline").forEach((tl) => {
    const r = tl.getBoundingClientRect();
    const h = Math.max(0, Math.min(r.height - 16, mid - r.top));
    const fill = tl.querySelector(".fill");
    if (fill) fill.style.height = h + "px";
    tl.querySelectorAll(".t-item").forEach((it) => {
      it.classList.toggle("lit", it.getBoundingClientRect().top + 30 < mid);
    });
  });
}

/* ---------------------------- Navigatie ---------------------------- */
const nav = $("nav");
function onScroll() {
  const y = scrollY;
  nav.classList.toggle("scrolled", y > 20);
  const max = document.documentElement.scrollHeight - innerHeight;
  $("progress").style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
  updateTimelines();
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", updateTimelines);

const links = [...document.querySelectorAll(".nav-links a")];
const secIO = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("section[id]").forEach((s) => secIO.observe(s));

$("menuBtn").addEventListener("click", () => {
  const open = document.body.classList.toggle("menu-open");
  $("menuBtn").setAttribute("aria-expanded", open);
});
links.forEach((a) => a.addEventListener("click", () => {
  document.body.classList.remove("menu-open");
  $("menuBtn").setAttribute("aria-expanded", false);
}));

/* ---------------------------- Taal & thema ---------------------------- */
document.querySelectorAll("#langSwitch button").forEach((b) =>
  b.addEventListener("click", () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    localStorage.setItem("lang", lang);
    render();
  })
);

const root = document.documentElement;
root.dataset.theme = localStorage.getItem("theme") || "dark";
$("themeBtn").addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme);
  readNetColor();
});

/* ---------------------------- E-mail kopiëren ---------------------------- */
$("copyBtn").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(P.email); } catch { /* geen klembord */ }
  const l = $("copyLabel");
  l.textContent = UI[lang].copied;
  setTimeout(() => (l.textContent = UI[lang].copyMail), 1800);
});

/* ---------------------------- Muis-effecten ---------------------------- */
document.addEventListener("pointermove", (e) => {
  const card = e.target.closest?.(".spot");
  if (card) {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--x", e.clientX - r.left + "px");
    card.style.setProperty("--y", e.clientY - r.top + "px");
  }
}, { passive: true });

if (!reduceMotion && matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.18;
      const y = (e.clientY - r.top - r.height / 2) * 0.3;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener("pointerleave", () => (btn.style.transform = ""));
  });
}

/* ---------------------------- Netwerk-animatie (hero) ---------------------------- */
const canvas = $("net");
const ctx = canvas.getContext("2d");
let W, H, dpr, nodes = [], netRGB = "34, 211, 238", running = true;
const mouse = { x: -9999, y: -9999 };

function readNetColor() {
  netRGB = getComputedStyle(root).getPropertyValue("--net-rgb").trim() || netRGB;
  if (reduceMotion) drawNet();
}
function sizeNet() {
  dpr = Math.min(devicePixelRatio || 1, 2);
  W = canvas.clientWidth; H = canvas.clientHeight;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = Math.min(90, Math.floor((W * H) / 16000));
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
    r: Math.random() * 1.6 + 0.8,
  }));
}
function drawNet() {
  ctx.clearRect(0, 0, W, H);
  const LINK = 140;
  for (const n of nodes) {
    if (!reduceMotion) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    }
  }
  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < LINK) {
        ctx.strokeStyle = `rgba(${netRGB}, ${(1 - d / LINK) * 0.22})`;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
    const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
    if (dm < 190) {
      ctx.strokeStyle = `rgba(${netRGB}, ${(1 - dm / 190) * 0.55})`;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
    }
    ctx.fillStyle = `rgba(${netRGB}, ${dm < 190 ? 0.95 : 0.55})`;
    ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
  }
}
function loop() {
  if (running) drawNet();
  requestAnimationFrame(loop);
}
sizeNet();
readNetColor();
addEventListener("resize", () => { sizeNet(); if (reduceMotion) drawNet(); });
canvas.parentElement.addEventListener("pointermove", (e) => {
  const r = canvas.getBoundingClientRect();
  mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
});
canvas.parentElement.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
new IntersectionObserver(([en]) => (running = en.isIntersecting)).observe(canvas);
document.addEventListener("visibilitychange", () => (running = !document.hidden));
if (reduceMotion) drawNet(); else loop();

/* ---------------------------- Start ---------------------------- */
render();
onScroll();
