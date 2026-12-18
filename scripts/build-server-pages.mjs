// Gera server/pages.mjs com o HTML de out/ compactado, para o servidor do Wix.
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { gzipSync } from "node:zlib";

const root = path.resolve("out");
const { appId } = JSON.parse(await readFile("wix.config.json", "utf8"));
// O Wix CLI insere este script nos arquivos estáticos; aqui ele precisa ser incluído no build.
const siteScript = `<script id="wix-site-script" src="https://manage.wix.com/_api/headless-business-setup/v1/headless-business/site-script.js" data-client-id="${appId}" async></script>`;

const pages = {};
for (const file of (await readdir(root, { recursive: true })).sort()) {
  if (path.basename(file) !== "index.html" || file.startsWith("_")) continue;
  const route = `/${path.dirname(file).replaceAll(path.sep, "/")}`.replace(/^\/\.$/, "/");
  const html = await readFile(path.join(root, file), "utf8");
  if (!html.includes("</head>")) throw new Error(`HTML sem </head>: ${file}`);
  pages[route] = gzipSync(html.replace("</head>", () => `${siteScript}</head>`), { level: 9 }).toString("base64");
}
if (!pages["/"] || !pages["/404"]) throw new Error("O build não gerou a página inicial ou a página 404.");

const source = `export const pages = ${JSON.stringify(pages)};\n`;
await writeFile("server/pages.mjs", source);
console.log(`Páginas do servidor: ${Object.keys(pages).length} (${Math.round(source.length / 1024)} KB)`);
