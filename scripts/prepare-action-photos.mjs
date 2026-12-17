import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = "verification/datasecti";
const review = JSON.parse(await fs.readFile(`${root}/photo-review-index.json`, "utf8"));
const sources = JSON.parse(await fs.readFile(`${root}/photo-links.json`, "utf8"));
const selected = JSON.parse(await fs.readFile(`${root}/photo-selection.json`, "utf8"));
const idFromUrl = url => url.match(/(?:folders\/|file\/d\/)([^/?&]+)/)?.[1];
const slug = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 65);
const assets = new Map();
const galleries = {};
const audit = [];
for (const [axisId, choices] of Object.entries(selected)) {
  galleries[axisId] = [];
  for (const choice of choices) {
    const candidate = review.find(item => item.index === choice.index);
    if (!candidate) throw new Error(`Candidate unavailable: ${choice.index}`);
    const source = sources.find(group => group.links.some(link => idFromUrl(link.url) === candidate.originId));
    const activity = source.links.find(link => idFromUrl(link.url) === candidate.originId && (!choice.sourceRow || link.row === choice.sourceRow));
    if (!activity) throw new Error(`Unmatched source for candidate ${choice.index}`);
    let asset = assets.get(candidate.id);
    if (!asset) {
      const src = `/images/acoes/${candidate.axis}/${slug(activity.title)}-${candidate.id.slice(0, 8)}.webp`;
      const output = path.join("public", src);
      await fs.mkdir(path.dirname(output), { recursive: true });
      const optimized = await sharp(candidate.input).rotate().resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true }).webp({ quality: 86, effort: 6 }).toFile(output);
      asset = { src, width: optimized.width, height: optimized.height, bytes: optimized.size };
      assets.set(candidate.id, asset);
    }
    const sourceRows = source.links.filter(link => idFromUrl(link.url) === candidate.originId).map(link => link.row);
    galleries[axisId].push({ src: asset.src, alt: choice.alt, caption: choice.caption, position: choice.position ?? "50% 50%", sourceLabel: "Acervo das ações do Inova Maranhão", sourceUrl: activity.url, sourceRow: activity.row, sourceRows, sourceAxis: candidate.axis, actionTitle: activity.title, width: asset.width, height: asset.height });
    audit.push({ axis: axisId, candidate: candidate.index, fileId: candidate.id, originalFilename: candidate.title, csv: source.csv, sourceRow: activity.row, sourceUrl: activity.url, ...asset });
  }
}
await fs.writeFile("src/content/action-photos.json", JSON.stringify(galleries, null, 2) + "\n");
await fs.writeFile(`${root}/selected-photo-audit.json`, JSON.stringify(audit, null, 2) + "\n");
console.log(JSON.stringify({ photos: assets.size, placements: audit.length, optimizedBytes: [...assets.values()].reduce((sum, item) => sum + item.bytes, 0), axes: Object.fromEntries(Object.entries(galleries).map(([axis, photos]) => [axis, photos.length])) }, null, 2));
