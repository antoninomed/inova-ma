import { readFile, writeFile, mkdir } from "node:fs/promises";

const geo = JSON.parse(
  await readFile(
    new URL("../src/data/maranhao.geo.json", import.meta.url),
    "utf8",
  ),
);
const geometries =
  geo.type === "FeatureCollection"
    ? geo.features.map((feature) => feature.geometry)
    : geo.type === "Feature"
      ? [geo.geometry]
      : [geo];
const rings = geometries.flatMap((geometry) =>
  geometry.type === "MultiPolygon"
    ? geometry.coordinates.flat()
    : geometry.coordinates,
);
const project = ([longitude, latitude]) => [
  (longitude * Math.PI) / 180,
  -Math.log(Math.tan(Math.PI / 4 + (latitude * Math.PI) / 360)),
];
const projected = rings.map((ring) => ring.map(project));
const points = projected.flat();
const minX = Math.min(...points.map((point) => point[0]));
const minY = Math.min(...points.map((point) => point[1]));
const maxX = Math.max(...points.map((point) => point[0]));
const maxY = Math.max(...points.map((point) => point[1]));
const scale = Math.min(350 / (maxX - minX), 430 / (maxY - minY));
const offsetX = (390 - (maxX - minX) * scale) / 2;
const offsetY = (470 - (maxY - minY) * scale) / 2;
const path = projected
  .map(
    (ring) =>
      ring
        .map(
          ([x, y], i) =>
            `${i ? "L" : "M"}${((x - minX) * scale + offsetX).toFixed(2)},${((y - minY) * scale + offsetY).toFixed(2)}`,
        )
        .join("") + "Z",
  )
  .join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 470" fill="none"><title>Maranhão — malha territorial IBGE, UF 21</title><desc>Contorno geográfico derivado da API de Malhas v3 do IBGE. Projeção Mercator. Sem indicadores de cobertura.</desc><defs><pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".75" fill="#93a7bd" fill-opacity=".42"/></pattern></defs><path d="${path}" fill="#20394f" stroke="#a9bbca" stroke-width="1" fill-rule="evenodd"/><path d="${path}" fill="url(#dots)" fill-rule="evenodd"/></svg>`;
await mkdir(new URL("../public/images/", import.meta.url), { recursive: true });
await writeFile(new URL("../public/images/maranhao.svg", import.meta.url), svg);
console.log(
  `Contorno gerado a partir de ${points.length} coordenadas do IBGE.`,
);
