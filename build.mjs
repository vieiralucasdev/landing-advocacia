// Gera o site estático em /dist a partir do site.config.mjs.
// Sem dependências: só precisa do Node.js 18+.
//   node build.mjs
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, "src");
const dist = join(root, "dist");

// Importa sempre a versão mais recente (útil no modo dev).
const fresh = (p) => import(pathToFileURL(join(root, p)).href + "?t=" + Date.now());

const hash = (s) => createHash("sha256").update(s).digest("hex").slice(0, 10);

function hexToRgb(hex) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

function themeCss(c) {
  const k = c.brand.colors;
  return `/* Gerado automaticamente pelo build.mjs a partir do site.config.mjs. Não edite. */
@font-face{font-family:"Manrope";font-style:normal;font-weight:400 700;font-display:swap;src:url(/assets/fonts/manrope-latin.woff2) format("woff2")}
@font-face{font-family:"Fraunces";font-style:normal;font-weight:300 600;font-display:swap;src:url(/assets/fonts/fraunces-latin.woff2) format("woff2")}
@font-face{font-family:"Fraunces";font-style:italic;font-weight:300 500;font-display:swap;src:url(/assets/fonts/fraunces-italic-latin.woff2) format("woff2")}
:root{
  --primary:${k.primary};--primary-rgb:${hexToRgb(k.primary)};
  --primary-dark:${k.primaryDark};
  --accent:${k.accent};--accent-rgb:${hexToRgb(k.accent)};
  --accent-ink:${k.accentInk};
  --accent-light:${k.accentLight};
  --silver:${k.silver};
  --light:${k.light};
  --ink:${k.ink};--muted:${k.muted};
}
`;
}

function faviconSvg(c) {
  const k = c.brand.colors;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${k.primaryDark}"/><text x="32" y="43" text-anchor="middle" font-family="Georgia,serif" font-size="30" letter-spacing="-1" fill="${k.accentLight}">${(c.brand.monogram || "A").replace(/[<&]/g, "")}</text></svg>
`;
}

// Cabeçalhos de segurança e cache para o Cloudflare Pages.
const headersFile = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
  Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; font-src 'self'; frame-src https://www.google.com https://maps.google.com; base-uri 'self'; form-action 'self'; frame-ancestors 'self'

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/favicon.svg
  Cache-Control: public, max-age=86400
`;

export async function build() {
  const t0 = Date.now();
  const { default: c } = await fresh("site.config.mjs");
  const { renderPage, render404 } = await fresh("src/template.mjs");

  await rm(dist, { recursive: true, force: true });
  await mkdir(dist, { recursive: true });
  await cp(join(src, "assets"), join(dist, "assets"), { recursive: true });

  const theme = themeCss(c);
  await writeFile(join(dist, "assets/css/theme.css"), theme);
  const css = await readFile(join(src, "assets/css/style.css"), "utf8");
  const js = await readFile(join(src, "assets/js/main.js"), "utf8");

  // ?v=hash garante que o navegador baixe a versão nova após cada alteração.
  const assets = {
    theme: `/assets/css/theme.css?v=${hash(theme)}`,
    css: `/assets/css/style.css?v=${hash(css)}`,
    js: `/assets/js/main.js?v=${hash(js)}`,
    fontSans: "/assets/fonts/manrope-latin.woff2",
    fontDisplay: "/assets/fonts/fraunces-latin.woff2",
  };

  const today = new Date().toISOString().slice(0, 10);
  await Promise.all([
    writeFile(join(dist, "index.html"), renderPage(c, assets)),
    writeFile(join(dist, "404.html"), render404(c, assets)),
    writeFile(join(dist, "favicon.svg"), faviconSvg(c)),
    writeFile(join(dist, "_headers"), headersFile),
    writeFile(
      join(dist, "robots.txt"),
      c.demo
        ? "# Site demonstrativo: não indexar\nUser-agent: *\nDisallow: /\n"
        : `User-agent: *\nAllow: /\n\nSitemap: ${c.site.url}/sitemap.xml\n`
    ),
    writeFile(
      join(dist, "sitemap.xml"),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${c.site.url}/</loc><lastmod>${today}</lastmod></url>\n</urlset>\n`
    ),
  ]);

  console.log(`✔ Site gerado em dist/ (${Date.now() - t0} ms)${c.demo ? "  [modo demonstrativo]" : ""}`);
}

// Executa quando chamado diretamente: node build.mjs
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  build().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
