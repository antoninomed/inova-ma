// Servidor publicado com o site no Wix. O nome entry.mjs é exigido pela plataforma.
// A hospedagem estática do Wix só entrega arquivos pelo caminho exato: "/snct"
// não encontra "snct/index.html". Essas rotas chegam aqui e recebem a página,
// que vem de pages.mjs, gerado a cada build por scripts/build-server-pages.mjs.
import { pages } from "./pages.mjs";

const cache = new Map();

async function unpack(encoded) {
  const bytes = Uint8Array.from(atob(encoded), (char) => char.charCodeAt(0));
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
  return new Response(stream).text();
}

function getPage(route) {
  if (!cache.has(route)) cache.set(route, unpack(pages[route]));
  return cache.get(route);
}

const server = {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Método não permitido", { status: 405, headers: { Allow: "GET, HEAD" } });
    }
    const route = new URL(request.url).pathname.replace(/\/+$/, "") || "/";
    const found = Object.hasOwn(pages, route) && route !== "/404";
    const html = await getPage(found ? route : "/404");
    return new Response(request.method === "HEAD" ? null : html, {
      status: found ? 200 : 404,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=0, must-revalidate",
      },
    });
  },
};

export default server;
