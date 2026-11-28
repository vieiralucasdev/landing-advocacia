// Servidor local para ver o site enquanto edita.
//   node dev.mjs   →   http://localhost:4324
// Reconstrói o site automaticamente quando você salva um arquivo.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { watch } from "node:fs";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "./build.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, "dist");
const PORT = Number(process.env.PORT) || 4324;

const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png",
  ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".ico": "image/x-icon",
};

await build();

let timer;
const rebuild = () => {
  clearTimeout(timer);
  timer = setTimeout(() => build().catch((e) => console.error("✘ Erro no build:", e.message)), 120);
};
watch(join(root, "src"), { recursive: true }, rebuild);
watch(join(root, "site.config.mjs"), rebuild);

createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (path.endsWith("/")) path += "index.html";
    const file = normalize(join(dist, path));
    if (!file.startsWith(dist)) throw new Error("fora de dist");
    await stat(file);
    res.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end(await readFile(join(dist, "404.html")).catch(() => "404"));
  }
}).listen(PORT, () => console.log(`→ Abra http://localhost:${PORT}  (Ctrl+C para parar)`));
