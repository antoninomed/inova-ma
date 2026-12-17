import sharp from "sharp";
import { mkdir, readFile, writeFile } from "node:fs/promises";

// Somente marcas oficiais existentes: extração/corte, transparência e
// reamostragem do canal alfa. Não há redesenho nem geração de detalhes.
const directory = "public/brand/refined";
await mkdir(directory, { recursive: true });
const strip = JSON.parse(await readFile("src/content/brand-assets.json", "utf8"));
const documents = JSON.parse(await readFile("src/content/document-brand-assets.json", "utf8"));
const education = JSON.parse(await readFile("src/content/education-brand-assets.json", "utf8"));
const stations = JSON.parse(await readFile("src/content/station-brand-assets.json", "utf8"));
const originals = { ...strip, ...documents, ...education, ...stations };
const sources = {
  parque: "public/images/parque/marca-ptra.png",
  social: "public/brand/official/social-documento.png",
  estacoes: "public/brand/official/estacoes-pdf.png",
  educacao: "public/brand/official/educacao-catalogo.png",
};
const assets = {};
const provenance = [];

async function exportMask(key, source, extract) {
  let pipeline = sharp(source).ensureAlpha();
  if (extract) pipeline = pipeline.extract(extract);
  const cropped = await pipeline.png().toBuffer();
  const input = await sharp(cropped).trim({ threshold: 2 }).png().toBuffer();
  const { width, height } = await sharp(input).metadata();
  // O tamanho de saída melhora a interpolação em telas densas; não representa
  // resolução adicional do original. As dimensões originais ficam no registro.
  const targetWidth = Math.max(width, Math.min(1200, width * 4));
  const mask = await sharp(input).extractChannel("alpha")
    .resize({ width: targetWidth, kernel: "lanczos3" })
    .sharpen({ sigma: 0.5, m1: 0.3, m2: 0.6 }).raw()
    .toBuffer({ resolveWithObject: true });
  const result = await sharp({ create: { width: mask.info.width, height: mask.info.height, channels: 3, background: "#fff" } })
    .joinChannel(mask.data, { raw: { width: mask.info.width, height: mask.info.height, channels: 1 } })
    .png({ compressionLevel: 9 }).toFile(`${directory}/${key}.png`);
  assets[key] = { ...originals[key], src: `/brand/refined/${key}.png`, width: result.width, height: result.height };
  provenance.push({ key, source, extract, originalWidth: width, originalHeight: height, outputWidth: result.width, outputHeight: result.height });
}

for (const key of ["inova", "parque", "social", "estacoes", "trilhas", "educacao", "ia", "universidades", "startups", "ecossistema", "pism", "locomotiva", "educacaoCatalogo", "inovaGalera", "maratoninhaMaker"]) {
  await exportMask(key, sources[key] ?? `public${originals[key].src}`);
}

await exportMask("socialIcon", sources.social, { left: 0, top: 0, width: 400, height: 546 });
await exportMask("educacaoIcon", sources.educacao, { left: 0, top: 0, width: 93, height: 144 });
for (const key of ["iaIcon", "universidadesIcon", "startupsIcon"]) await exportMask(key, `public${originals[key].src}`);

const faviconAlpha = await sharp(`${directory}/inova.png`).resize({ width: 160 }).extractChannel("alpha").raw().toBuffer({ resolveWithObject: true });
const favicon = await sharp({ create: { width: faviconAlpha.info.width, height: faviconAlpha.info.height, channels: 3, background: "#23231f" } })
  .joinChannel(faviconAlpha.data, { raw: { width: faviconAlpha.info.width, height: faviconAlpha.info.height, channels: 1 } }).png().toBuffer();
await sharp({ create: { width: 192, height: 192, channels: 4, background: "#0000" } })
  .composite([{ input: favicon, gravity: "centre" }]).png().toFile(`${directory}/favicon.png`);

await writeFile("src/content/refined-brand-assets.json", JSON.stringify(assets, null, 2) + "\n");
await writeFile(`${directory}/provenance.json`, JSON.stringify(provenance, null, 2) + "\n");
console.log(`Prepared ${Object.keys(assets).length} transparent official marks.`);
