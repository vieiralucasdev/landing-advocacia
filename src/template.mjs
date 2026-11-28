// Gera o HTML do site a partir do site.config.mjs.
// Normalmente você NÃO precisa editar este arquivo para um novo cliente.
import { icon } from "./icons.mjs";

// ---------- helpers ----------
export const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// *texto* vira <em>texto</em> (destaque em itálico dourado nos títulos)
const rich = (s) => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>");

const initials = (name) =>
  name
    .replace(/^(Dra?\.)\s*/i, "")
    .split(/\s+/)
    .filter((p) => p && p[0] === p[0].toUpperCase())
    .slice(0, 2)
    .map((p) => p[0])
    .join("");

const waLink = (c, msg = c.contact.whatsappMessage) =>
  `https://wa.me/${c.contact.whatsapp}?text=${encodeURIComponent(msg)}`;
const mapsLink = (c) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.contact.mapsQuery)}`;
const mapsEmbed = (c) => `https://www.google.com/maps?q=${encodeURIComponent(c.contact.mapsQuery)}&output=embed`;
const ext = 'target="_blank" rel="noopener noreferrer"';

const head = (eyebrow, title, id, text = "", extra = "") => `
    <div class="section-head reveal ${extra}">
      ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ""}
      <h2 id="${id}">${rich(title)}</h2>
      ${text ? `<p>${esc(text)}</p>` : ""}
    </div>`;

// ---------- partes ----------
const logo = (c, extraClass = "") => {
  const b = c.brand;
  return `<a class="logo ${extraClass}" href="/#inicio" aria-label="${esc(b.name)} – início">
    ${b.logoMark ? `<img class="logo-mark" src="${esc(b.logoMark)}" alt="" width="59" height="49">` : ""}
    <span class="logo-text"><span class="logo-word">${esc(b.wordmark || b.name)}</span>${
      b.tagline ? `<span class="logo-tag">${esc(b.tagline)}</span>` : ""
    }</span>
  </a>`;
};

const demoBar = (c) =>
  c.demo
    ? `<div class="demo-bar" role="note">${
        c.demoNote ? esc(c.demoNote) : `<strong>Site demonstrativo.</strong> Nomes e contatos são exemplos.`
      }</div>`
    : "";

const navLinks = (c) => c.nav.map((n) => `<a href="${esc(n.href)}">${esc(n.label)}</a>`).join("");

const header = (c) => `
<header class="site-header" data-header>
  <div class="container header-inner">
    ${logo(c)}
    <nav class="main-nav" aria-label="Seções">${navLinks(c)}</nav>
    <div class="header-actions">
      <a class="btn btn-gold btn-sm header-cta" href="${waLink(c)}" ${ext}>${icon("whatsapp")}<span>Agendar</span></a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu-mobile" aria-label="Abrir menu" data-menu-toggle>
        <span class="menu-open">${icon("menu")}</span><span class="menu-close">${icon("close")}</span>
      </button>
    </div>
  </div>
  <div class="mobile-menu" id="menu-mobile" hidden data-mobile-menu>
    <nav aria-label="Menu">${navLinks(c)}</nav>
    <a class="btn btn-gold" href="${waLink(c)}" ${ext}>${icon("whatsapp")} ${esc(c.hero.cta)}</a>
  </div>
</header>`;

const hero = (c) => {
  const h = c.hero;
  return `
<section class="hero" id="inicio" aria-labelledby="hero-title">
  <div class="container hero-grid">
    <div class="hero-content">
      <p class="eyebrow">${esc(h.eyebrow)}</p>
      <h1 id="hero-title">${rich(h.title)}</h1>
      <p class="hero-text">${esc(h.text)}</p>
      <div class="hero-actions">
        <a class="btn btn-gold btn-lg" href="${waLink(c)}" ${ext}>${icon("whatsapp")} ${esc(h.cta)}</a>
        <a class="btn btn-ghost btn-lg" href="#atuacao">${esc(h.ctaSecondary)} ${icon("arrow")}</a>
      </div>
      <ul class="hero-facts">${h.facts.map((f) => `<li>${icon("check")}<span>${esc(f)}</span></li>`).join("")}</ul>
    </div>
    <div class="hero-media" aria-hidden="true">
      <div class="hero-frame">
        <img src="${esc(c.brand.logoFull)}" alt="" width="737" height="390" fetchpriority="high">
      </div>
    </div>
  </div>
</section>`;
};

const values = (c) => `
<section class="values" aria-label="Nossos valores">
  <div class="container">
    <ul class="values-grid">
      ${c.values
        .map((v) => `<li class="value reveal">${icon(v.icon)}<div><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p></div></li>`)
        .join("")}
    </ul>
  </div>
</section>`;

const about = (c) => {
  const a = c.about;
  return `
<section class="section about" id="escritorio" aria-labelledby="escritorio-title">
  <div class="container about-grid">
    <div class="about-content reveal">
      <p class="eyebrow">${esc(a.eyebrow)}</p>
      <h2 id="escritorio-title">${rich(a.title)}</h2>
      ${a.paragraphs.map((p) => `<p class="about-text">${esc(p)}</p>`).join("")}
    </div>
    <div class="about-side reveal">
      <ul class="check-list">${a.points.map((p) => `<li>${icon("check")}<span>${esc(p)}</span></li>`).join("")}</ul>
      ${a.quote ? `<blockquote class="about-quote"><p>${esc(a.quote)}</p><cite>${esc(c.brand.name)}</cite></blockquote>` : ""}
    </div>
  </div>
</section>`;
};

const areas = (c) => {
  const s = c.areas;
  return `
<section class="section areas" id="atuacao" aria-labelledby="atuacao-title">
  <div class="container">
    ${head(s.eyebrow, s.title, "atuacao-title", s.text)}
    <ul class="area-grid">
      ${s.items
        .map(
          (it) => `<li class="area reveal">
        <span class="area-icon">${icon(it.icon)}</span>
        <h3>${esc(it.title)}</h3>
        <p>${esc(it.text)}</p>
        ${
          it.details?.length
            ? `<details class="area-details"><summary>Ver detalhes ${icon("chevron")}</summary><ul>${it.details
                .map((d) => `<li>${esc(d)}</li>`)
                .join("")}</ul></details>`
            : ""
        }
      </li>`
        )
        .join("")}
    </ul>
  </div>
</section>`;
};

const team = (c) => {
  const t = c.team;
  return `
<section class="section team" id="equipe" aria-labelledby="equipe-title">
  <div class="container">
    ${head(t.eyebrow, t.title, "equipe-title")}
    <ul class="team-grid">
      ${t.items
        .map(
          (m) => `<li class="member reveal">
        <div class="member-photo">${
          m.photo
            ? `<img src="${esc(m.photo)}" alt="Foto de ${esc(m.name)}" loading="lazy" decoding="async" width="480" height="560">`
            : `<span class="member-initials" aria-hidden="true">${esc(initials(m.name))}</span>${c.demo ? `<span class="member-photo-note">Espaço para foto</span>` : ""}`
        }</div>
        <div class="member-body">
          <p class="member-role">${esc(m.role)}</p>
          <h3>${esc(m.name)}</h3>
          <p class="member-oab">${esc(m.oab)}</p>
          <p class="member-text">${esc(m.text)}</p>
        </div>
      </li>`
        )
        .join("")}
    </ul>
  </div>
</section>`;
};

const steps = (c) => `
<section class="section steps" id="como-trabalhamos" aria-labelledby="passos-title">
  <div class="container">
    ${head(c.steps.eyebrow, c.steps.title, "passos-title", "", "section-head-light")}
    <ol class="step-list">
      ${c.steps.items
        .map(
          (it, i) => `<li class="step reveal">
        <span class="step-num">${String(i + 1).padStart(2, "0")}</span>
        <h3>${esc(it.title)}</h3><p>${esc(it.text)}</p>
      </li>`
        )
        .join("")}
    </ol>
  </div>
</section>`;

const faq = (c) => `
<section class="section faq" id="duvidas" aria-labelledby="duvidas-title">
  <div class="container faq-grid">
    ${head(c.faq.eyebrow, c.faq.title, "duvidas-title", "", "faq-head")}
    <div class="faq-list reveal">
      ${c.faq.items
        .map(
          (f, i) => `<details class="faq-item"${i === 0 ? " open" : ""}>
        <summary><span>${esc(f.q)}</span><span class="faq-icon">${icon("plus")}</span></summary>
        <p>${esc(f.a)}</p>
      </details>`
        )
        .join("")}
    </div>
  </div>
</section>`;

const cta = (c) => `
<section class="cta" aria-labelledby="cta-title">
  <div class="container cta-inner reveal">
    <div>
      <h2 id="cta-title">${rich(c.cta.title)}</h2>
      <p>${esc(c.cta.text)}</p>
    </div>
    <a class="btn btn-gold btn-lg" href="${waLink(c)}" ${ext}>${icon("whatsapp")} ${esc(c.cta.button)}</a>
  </div>
</section>`;

const contact = (c) => {
  const k = c.contact;
  const a = k.address;
  return `
<section class="section contact" id="contato" aria-labelledby="contato-title">
  <div class="container contact-grid">
    <div class="contact-info reveal">
      <p class="eyebrow">Contato</p>
      <h2 id="contato-title">Fale com o <em>escritório</em></h2>
      <ul class="info-list">
        <li>${icon("pin")}<div><strong>Endereço</strong><address>${esc(a.street)}<br>${esc(a.district)} · ${esc(a.city)} – ${esc(a.state)}<br>CEP ${esc(a.zip)}</address></div></li>
        <li>${icon("clock")}<div><strong>Horário</strong>${k.hours.map((h) => `<span>${esc(h.days)}: ${esc(h.time)}</span>`).join("")}</div></li>
        <li>${icon("whatsapp")}<div><strong>WhatsApp</strong><a href="${waLink(c)}" ${ext}>${esc(k.whatsappDisplay)}</a></div></li>
        <li>${icon("phone")}<div><strong>Telefone</strong><a href="tel:${esc(k.phone)}">${esc(k.phoneDisplay)}</a></div></li>
        ${k.email ? `<li>${icon("mail")}<div><strong>E-mail</strong><a href="mailto:${esc(k.email)}">${esc(k.email)}</a></div></li>` : ""}
      </ul>
      <a class="btn btn-outline" href="${mapsLink(c)}" ${ext}>${icon("pin")} Abrir no Google Maps</a>
    </div>
    <div class="map-box reveal" data-map data-src="${esc(mapsEmbed(c))}">
      <div class="map-placeholder">
        <span class="map-pin">${icon("pin")}</span>
        <p><strong>${esc(a.district)} · ${esc(a.city)}</strong></p>
        <button class="btn btn-navy btn-sm" type="button" data-map-load>Carregar mapa</button>
        <small>O mapa é carregado do Google Maps somente após o clique.</small>
      </div>
    </div>
  </div>
</section>`;
};

const footer = (c, year) => {
  const k = c.contact;
  return `
<footer class="site-footer">
  <div class="container footer-top">
    ${logo(c, "logo-footer")}
    <nav class="footer-nav" aria-label="Rodapé">${navLinks(c)}</nav>
    <ul class="footer-social">
      ${k.instagram ? `<li><a href="${esc(k.instagram)}" ${ext} aria-label="Instagram ${esc(k.instagramHandle)}">${icon("instagram")}</a></li>` : ""}
      ${k.linkedin ? `<li><a href="${esc(k.linkedin)}" ${ext} aria-label="LinkedIn">${icon("linkedin")}</a></li>` : ""}
      <li><a href="${waLink(c)}" ${ext} aria-label="WhatsApp">${icon("whatsapp")}</a></li>
    </ul>
  </div>
  <div class="container footer-legal">
    <p>${esc(c.legal.firm)} · ${esc(c.legal.registration)}. Conteúdo de caráter informativo, que não substitui a análise individual de um advogado.</p>
    <p>© ${year} ${esc(c.brand.name)} · ${esc(k.address.city)} – ${esc(k.address.state)}${
      c.credits?.text ? ` · <a href="${esc(c.credits.url)}" ${ext}>${esc(c.credits.text)}</a>` : ""
    }</p>
  </div>
</footer>
<a class="wa-float" href="${waLink(c)}" ${ext} aria-label="Conversar pelo WhatsApp">${icon("whatsapp")}</a>`;
};

const jsonLd = (c) => {
  if (c.demo) return "";
  const k = c.contact;
  const data = {
    "@context": "https://schema.org",
    "@type": c.site.schemaType || "LegalService",
    name: c.brand.name,
    url: c.site.url,
    image: c.site.url + c.site.ogImage,
    telephone: k.phone,
    email: k.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: k.address.street,
      addressLocality: k.address.city,
      addressRegion: k.address.state,
      postalCode: k.address.zip,
      addressCountry: "BR",
    },
    sameAs: [k.instagram, k.linkedin].filter(Boolean),
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
};

const headTags = (c, assets, title) => `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="${esc(c.brand.colors.primaryDark)}">
<link rel="preload" href="${assets.fontDisplay}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${assets.fontSans}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${assets.theme}">
<link rel="stylesheet" href="${assets.css}">`;

// ---------- página ----------
export function renderPage(c, assets) {
  const year = new Date().getFullYear();
  return `<!doctype html>
<html lang="${esc(c.site.lang)}">
<head>
${headTags(c, assets, c.site.title)}
<meta name="description" content="${esc(c.site.description)}">
${c.demo ? '<meta name="robots" content="noindex, nofollow">' : `<link rel="canonical" href="${esc(c.site.url)}/">`}
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${esc(c.site.title)}">
<meta property="og:description" content="${esc(c.site.description)}">
<meta property="og:url" content="${esc(c.site.url)}/">
<meta property="og:image" content="${esc(c.site.url + c.site.ogImage)}">
<meta name="twitter:card" content="summary_large_image">
<script src="${assets.js}" defer></script>
${jsonLd(c)}
</head>
<body>
<a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
${demoBar(c)}
${header(c)}
<main id="conteudo">
${hero(c)}
${values(c)}
${about(c)}
${areas(c)}
${team(c)}
${steps(c)}
${faq(c)}
${cta(c)}
${contact(c)}
</main>
${footer(c, year)}
</body>
</html>
`;
}

export function render404(c, assets) {
  return `<!doctype html>
<html lang="${esc(c.site.lang)}">
<head>
${headTags(c, assets, `Página não encontrada | ${c.brand.name}`)}
<meta name="robots" content="noindex">
</head>
<body class="page-404">
<main class="container notfound">
  ${logo(c, "logo-footer")}
  <h1>Página não encontrada</h1>
  <p>O endereço pode ter mudado. Volte para o início ou fale com o escritório pelo WhatsApp.</p>
  <div class="notfound-actions">
    <a class="btn btn-gold" href="/">Voltar ao início</a>
    <a class="btn btn-ghost" href="${waLink(c)}" ${ext}>${icon("whatsapp")} WhatsApp</a>
  </div>
</main>
</body>
</html>
`;
}
