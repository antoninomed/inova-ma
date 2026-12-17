import { readFile, writeFile } from "node:fs/promises";

// As duas respostas originais do IBGE ficam no acervo de verificação.
// Não há consulta externa quando a página é visitada.
const readJson = async (file) => JSON.parse(await readFile(new URL(file, import.meta.url), "utf8"));
const boundaries = await readJson("../verification/estacoes/map/boundaries.json");
const names = await readJson("../verification/estacoes/map/municipalities.json");
const network = await readJson("../src/content/station-municipalities.json");
const normalize = (name) => name.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z]/g, "");
const municipalities = new Map(names.map((city) => [String(city.id), city.nome]));
const cycles = new Map();
// O documento usa o nome anterior deste município; o código IBGE é o mesmo.
const historicalCodes = { "Governador Edison Lobão": "2104552" };
const sourceNames = new Map();
for (const [cycle, cities] of Object.entries(network)) {
  for (const city of cities) {
    const match = names.find((candidate) => normalize(candidate.nome) === normalize(city));
    const id = match ? String(match.id) : historicalCodes[city];
    if (!id || !municipalities.has(id)) throw new Error(`Nome não encontrado no IBGE: ${city}`);
    if (cycles.has(id)) throw new Error(`Município repetido: ${city}`);
    cycles.set(id, cycle);
    sourceNames.set(id, city);
  }
}
if (network.federal.length !== 10 || network.state.length !== 73 || cycles.size !== 83) throw new Error("A lista deve conter 10 + 73 municípios distintos.");

const project = ([longitude, latitude]) => [longitude * Math.PI / 180, -Math.log(Math.tan(Math.PI / 4 + latitude * Math.PI / 360))];
const polygons = (geometry) => geometry.type === "MultiPolygon" ? geometry.coordinates : [geometry.coordinates];
const points = boundaries.features.flatMap((feature) => polygons(feature.geometry).flat(2).map(project));
const minX = Math.min(...points.map(([x]) => x));
const maxX = Math.max(...points.map(([x]) => x));
const minY = Math.min(...points.map(([, y]) => y));
const maxY = Math.max(...points.map(([, y]) => y));
const scale = Math.min(440 / (maxX - minX), 560 / (maxY - minY));
const offsetX = (520 - (maxX - minX) * scale) / 2;
const offsetY = (620 - (maxY - minY) * scale) / 2;
const position = (coordinate) => {
  const [x, y] = project(coordinate);
  return [Number(((x - minX) * scale + offsetX).toFixed(2)), Number(((y - minY) * scale + offsetY).toFixed(2))];
};
const map = boundaries.features.map((feature) => {
  const id = feature.properties.codarea;
  const name = municipalities.get(id);
  if (!name) throw new Error(`Código não encontrado: ${id}`);
  const rings = polygons(feature.geometry).flat();
  const projected = rings.map((ring) => ring.map(position));
  const all = projected.flat();
  const xValues = all.map(([x]) => x);
  const yValues = all.map(([, y]) => y);
  const left = Math.min(...xValues), right = Math.max(...xValues);
  const top = Math.min(...yValues), bottom = Math.max(...yValues);
  return { id, name, aliases: sourceNames.has(id) && sourceNames.get(id) !== name ? [sourceNames.get(id)] : [], cycle: cycles.get(id) ?? null,
    center: [Number(((left + right) / 2).toFixed(2)), Number(((top + bottom) / 2).toFixed(2))],
    path: projected.map((ring) => ring.map(([x, y], index) => `${index ? "L" : "M"}${x},${y}`).join("") + "Z").join("") };
}).sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
if (map.filter((city) => city.cycle).length !== 83) throw new Error("Falha no cruzamento dos municípios com a malha.");
await writeFile(new URL("../src/data/station-map.json", import.meta.url), `${JSON.stringify(map)}\n`);
console.log(`Mapa gerado: ${map.length} municípios, ${map.filter((city) => city.cycle === "federal").length} federais e ${map.filter((city) => city.cycle === "state").length} estaduais.`);
