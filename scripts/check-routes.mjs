// Confere o acesso direto a todas as páginas, os links internos e as âncoras.
// node scripts/check-routes.mjs                  testa out/ com as regras de hospedagem do Wix
// node scripts/check-routes.mjs https://site     testa um site publicado
// Opções: --static-only (sem o servidor), --serve (mantém no ar)
import { createServer } from "node:http";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import server from "../server/entry.mjs";

const args = process.argv.slice(2);
const remote = args.find((arg) => arg.startsWith("http"));
const root = path.resolve("out");
const types = { ".html": "text/html; charset=utf-8", ".js": "application/javascript", ".css": "text/css", ".txt": "text/plain; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".pdf": "application/pdf" };

const entries = await readdir(root, { recursive: true, withFileTypes: true });
const files = new Map(entries.filter((entry) => entry.isFile()).map((entry) => {
  const file = path.join(entry.parentPath, entry.name);
  return [`/${path.relative(root, file).replaceAll(path.sep, "/")}`, file];
}));

async function asset(pathname) {
  const file = files.get(decodeURIComponent(pathname));
  if (!file) return new Response("Wix 404", { status: 404 });
  return new Response(await readFile(file), { headers: { "Content-Type": types[path.extname(file)] ?? "application/octet-stream" } });
}

// Regras observadas no Wix: arquivo exato, 301 sem a barra final e, por último, o servidor.
async function wixHost(request) {
  const url = new URL(request.url);
  if (url.pathname === "/") return asset("/index.html");
  if (files.has(decodeURIComponent(url.pathname))) return asset(url.pathname);
  if (url.pathname.endsWith("/")) {
    url.pathname = url.pathname.slice(0, -1);
    return Response.redirect(url.href, 301);
  }
  if (args.includes("--static-only")) return new Response("Wix 404", { status: 404 });
  return server.fetch(request);
}

let base = remote?.replace(/\/$/, "");
let local;
if (!base) {
  local = createServer(async (req, res) => {
    const response = await wixHost(new Request(`http://${req.headers.host}${req.url}`, { method: req.method }));
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  });
  await new Promise((resolve) => local.listen(0, "127.0.0.1", resolve));
  base = `http://127.0.0.1:${local.address().port}`;
}

const pages = [...files.keys()]
  .filter((file) => file.endsWith("/index.html") && !/^\/(404|_not-found)\//.test(file))
  .map((file) => file.slice(0, -"/index.html".length) || "/");
const errors = [];
const cache = new Map();
function load(url) {
  if (!cache.has(url)) cache.set(url, fetch(base + url, { signal: AbortSignal.timeout(30000) }).then(async (response) => ({ status: response.status, html: response.headers.get("content-type")?.includes("text/html") ? await response.text() : "" })));
  return cache.get(url);
}
async function inParallel(items, task) {
  const queue = [...items];
  await Promise.all(Array.from({ length: 8 }, async () => { while (queue.length) await task(queue.shift()); }));
}

const links = new Map();
await inParallel(pages.flatMap((page) => (page === "/" ? [page] : [page, `${page}/`])), async (page) => {
  const { status, html } = await load(page);
  if (status !== 200) errors.push(`${status} acesso direto: ${page}`);
  const own = await readFile(files.get(`${page.replace(/\/$/, "")}/index.html`), "utf8");
  if (status === 200 && html.match(/<title>.*?<\/title>/)?.[0] !== own.match(/<title>.*?<\/title>/)?.[0]) errors.push(`conteúdo diferente do esperado: ${page}`);
  for (const [, href] of own.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
    if (/^(\/(?!\/)|#)/.test(href)) links.set(href.startsWith("#") ? page.replace(/\/$/, "") + (page === "/" ? "/" : "") + href : href, page);
  }
});
await inParallel(links, async ([href, page]) => {
  const [target, hash] = href.split("#");
  const { status, html } = await load(target || "/");
  if (status !== 200) errors.push(`${status} link ${href} em ${page}`);
  else if (hash && html && !html.includes(`id="${hash}"`)) errors.push(`âncora inexistente ${href} em ${page}`);
});
const missing = await load("/rota-que-nao-existe");
if (missing.status !== 404) errors.push(`rota inexistente respondeu ${missing.status}`);

console.log(`${pages.length} páginas e ${links.size} links internos em ${base}: ${errors.length} erro(s)`);
errors.sort().forEach((error) => console.log(`- ${error}`));
if (args.includes("--serve")) console.log("Servidor no ar. Ctrl+C para encerrar.");
else { local?.close(); local?.closeAllConnections(); }
process.exitCode = errors.length ? 1 : 0;
