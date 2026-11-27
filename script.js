const P = PROFILE;
const $ = (id) => document.getElementById(id);
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const initials = (s) => s.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

// ---------- Talen ----------
const LANGS = ["nl", "en", "fr"];
let lang = localStorage.getItem("lang");
if (!LANGS.includes(lang)) lang = "nl"; // Nederlands is standaard

// Tekst in de gekozen taal (valt terug op Nederlands, of gewone tekst)
const t = (v) => (v && typeof v === "object" ? v[lang] ?? v.nl ?? "" : v ?? "");

// Vaste teksten van de pagina
const UI = {
  nl: {
    title: "Profiel", navAbout: "Over mij", navStudies: "Studies", navCerts: "Certificaten", navSkills: "Vaardigheden",
    navContact: "Contact", contactMe: "Contacteer mij", downloadCv: "Download CV", about: "Over mij",
    passions: "Waar ik gepassioneerd over ben", education: "Opleidingen", experience: "Ervaring",
    certs: "Licenties & certificaten", skills: "Vaardigheden", languages: "Talen", contactTitle: "Laten we connecten",
    contactText: "Interesse in een samenwerking, stage of gewoon een babbel? Stuur me gerust een bericht.",
    sendMail: "Stuur een e-mail", current: "Huidig", obtained: "Behaald", viewCert: "Bekijk certificaat",
    theme: "Wissel thema",
  },
  en: {
    title: "Profile", navAbout: "About", navStudies: "Education", navCerts: "Certificates", navSkills: "Skills",
    navContact: "Contact", contactMe: "Contact me", downloadCv: "Download CV", about: "About me",
    passions: "What I'm passionate about", education: "Education", experience: "Experience",
    certs: "Licenses & certifications", skills: "Skills", languages: "Languages", contactTitle: "Let's connect",
    contactText: "Interested in a collaboration, an internship or just a chat? Feel free to send me a message.",
    sendMail: "Send an email", current: "Current", obtained: "Issued", viewCert: "View certificate",
    theme: "Toggle theme",
  },
  fr: {
    title: "Profil", navAbout: "À propos", navStudies: "Études", navCerts: "Certificats", navSkills: "Compétences",
    navContact: "Contact", contactMe: "Me contacter", downloadCv: "Télécharger le CV", about: "À propos de moi",
    passions: "Mes passions", education: "Formation", experience: "Expérience",
    certs: "Licences & certifications", skills: "Compétences", languages: "Langues", contactTitle: "Restons en contact",
    contactText: "Intéressé par une collaboration, un stage ou simplement une discussion ? N'hésitez pas à m'envoyer un message.",
    sendMail: "Envoyer un e-mail", current: "Actuel", obtained: "Obtenu", viewCert: "Voir le certificat",
    theme: "Changer de thème",
  },
};

// ---------- Dingen die niet van taal afhangen ----------
$("logo").textContent = initials(P.name);
$("name").textContent = P.name;
$("avatar").innerHTML = P.photo
  ? `<img src="${esc(P.photo)}" alt="${esc(P.name)}" style="object-position:${esc(P.photoPosition || "center")}">`
  : initials(P.name);
$("year").textContent = new Date().getFullYear();
$("footName").textContent = P.name;
if (P.cv) $("cvBtn").href = P.cv; else $("cvBtn").remove();
$("mailBtn").href = `mailto:${P.email}`;
$("mailText").textContent = P.email;

const socialNames = { linkedin: "LinkedIn", github: "GitHub", instagram: "Instagram", discord: "Discord" };
const socialHtml = Object.entries(P.links)
  .filter(([, url]) => url)
  .map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${socialNames[k] || k}</a>`)
  .join("");
$("socials").innerHTML = socialHtml;
$("contactSocials").innerHTML = socialHtml;

const tItem = (title, org, period, text, current) => `
  <div class="t-item">
    <div class="t-logo">${esc(initials(org) || "•")}</div>
    <div>
      <h3>${esc(title)}${current ? `<span class="badge">${esc(UI[lang].current)}</span>` : ""}</h3>
      <div class="org">${esc(org)}</div>
      <div class="period">${esc(period)}</div>
      ${text ? `<p>${esc(text)}</p>` : ""}
    </div>
  </div>`;

// ---------- Alles wat vertaald wordt ----------
function render() {
  const ui = UI[lang];
  document.documentElement.lang = lang;
  document.title = `${P.name} — ${ui.title}`;
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = ui[el.dataset.i18n]));
  $("themeBtn").setAttribute("aria-label", ui.theme);
  document.querySelectorAll("#langSwitch button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));

  $("headline").textContent = t(P.headline);
  $("location").textContent = "📍 " + t(P.location);
  $("about-text").textContent = t(P.about);

  $("stats").innerHTML = (P.stats || [])
    .map((s) => `<div class="stat"><b>${esc(s.value)}</b><span>${esc(t(s.label))}</span></div>`)
    .join("");

  $("passions").innerHTML = P.passions
    .map((p) => `<div class="passion"><div class="icon">${p.icon}</div><h3>${esc(t(p.title))}</h3><p>${esc(t(p.text))}</p></div>`)
    .join("");

  $("education").innerHTML = P.education.map((e) => tItem(t(e.degree), e.school, t(e.period), t(e.text), e.current)).join("");
  if (P.experience && P.experience.length) {
    $("experience").innerHTML = P.experience.map((e) => tItem(t(e.role), e.company, t(e.period), t(e.text))).join("");
  } else if ($("experienceCard")) {
    $("experienceCard").remove();
  }

  $("certs").innerHTML = P.certificates
    .map((c) => `
      <div class="cert">
        <div class="seal">🏅</div>
        <div>
          <h3>${esc(t(c.name))}</h3>
          <div class="issuer">${esc(t(c.issuer))}</div>
          <div class="date">${esc(ui.obtained)}${lang === "fr" ? " :" : ":"} ${esc(t(c.date))}</div>
          ${c.link ? `<a href="${esc(c.link)}" target="_blank" rel="noopener">${esc(ui.viewCert)} ↗</a>` : ""}
        </div>
      </div>`)
    .join("");

  const skillsVisible = $("skills").classList.contains("visible");
  $("skillsList").innerHTML = P.skills
    .map(({ group, items }) => `
      <div class="skill-group${items.some((s) => s.text) ? " wide" : ""}">
        <h3>${esc(t(group))}</h3>
        <div class="skill-items">
        ${items.map((s) => `
          <div class="skill">
            <div class="skill-top"><span>${esc(t(s.name))}</span><span>${s.level}%</span></div>
            <div class="bar"><i data-w="${Number(s.level) || 0}" ${skillsVisible ? `style="width:${s.level}%"` : ""}></i></div>
            ${s.text ? `<p class="skill-text">${esc(t(s.text))}</p>` : ""}
          </div>`).join("")}
        </div>
      </div>`)
    .join("");

  $("langs").innerHTML = P.languages
    .map((l) => `<div class="lang"><b>${esc(t(l.name))}</b><span>${esc(t(l.level))}</span></div>`)
    .join("");
}

document.querySelectorAll("#langSwitch button").forEach((b) =>
  b.addEventListener("click", () => {
    lang = b.dataset.lang;
    localStorage.setItem("lang", lang);
    render();
  })
);
render();

// ---------- Thema ----------
const root = document.documentElement;
root.dataset.theme = localStorage.getItem("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
$("themeBtn").onclick = () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme);
};

// ---------- Animaties bij scrollen ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("visible");
    en.target.querySelectorAll(".bar i").forEach((b) => (b.style.width = b.dataset.w + "%"));
    io.unobserve(en.target);
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
