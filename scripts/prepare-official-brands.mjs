import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";

// Recortes da faixa oficial enviada pelo usuário. Não há geração, vetorização
// ou redesenho: apenas recorte e remoção do fundo azul uniforme.
const directory = "public/brand/official";
const source = `${directory}/source-marks.png`;
const { data, info } = await sharp(source)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const background = [data[0], data[1], data[2]];
const whiteDelta = background.map((value) => 255 - value);
const denominator = whiteDelta.reduce((sum, value) => sum + value * value, 0);
const transparent = Buffer.alloc(info.width * info.height * 4);
for (let offset = 0; offset < data.length; offset += 4) {
  // Recupera a cobertura do branco original, incluindo a suavização das bordas.
  const alpha = Math.max(
    0,
    Math.min(
      1,
      background.reduce(
        (sum, value, channel) =>
          sum + (data[offset + channel] - value) * whiteDelta[channel],
        0,
      ) / denominator,
    ),
  );
  transparent[offset] = transparent[offset + 1] = transparent[offset + 2] = 255;
  transparent[offset + 3] = Math.round(alpha * 255);
}

const crops = [
  ["inova", "Inova Maranhão", 20, 196],
  ["parque", "Parque Tecnológico Renato Archer", 209, 338],
  ["social", "Eixo Inova Social", 347, 501],
  ["estacoes", "Estação Tech", 503, 674],
  ["trilhas", "Trilhas Inova Maranhão", 679, 798],
  ["educacao", "Eixo Educação", 803, 939],
  [
    "pism",
    "PISM — Programa de Incubação de Startups Inova Maranhão",
    942,
    1055,
  ],
  ["ia", "Eixo IA", 1062, 1235],
  ["universidades", "Eixo Universidades", 1241, 1398],
  ["ecossistema", "Eixo Ecossistema", 1400, 1503],
  ["startups", "Eixo Startup", 1509, 1693],
  ["socialIcon", "Ícone do eixo Inova Social", 347, 390],
  ["educacaoIcon", "Ícone do eixo Educação", 803, 846],
  ["iaIcon", "Ícone do eixo IA", 1062, 1099],
  ["universidadesIcon", "Ícone do eixo Universidades", 1241, 1297],
  ["startupsIcon", "Ícone do eixo Startup", 1509, 1548],
];

await mkdir(directory, { recursive: true });
const assets = {};
for (const [key, alt, left, right] of crops) {
  const filename = key.replace(/Icon$/, "-icon") + ".png";
  const cropped = await sharp(transparent, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .extract({ left, top: 0, width: right - left, height: info.height })
    .png()
    .toBuffer();
  const result = await sharp(cropped)
    .trim({ threshold: 1 })
    .png()
    .toFile(`${directory}/${filename}`);
  assets[key] = {
    src: `/brand/official/${filename}`,
    width: result.width,
    height: result.height,
    alt,
  };
}
// Aplicação da assinatura completa no favicon, com margem de proteção.
const faviconMark = await sharp(`${directory}/inova.png`)
  .resize({ width: 156, height: 90, fit: "inside" })
  .toBuffer();
const faviconSize = await sharp(faviconMark).metadata();
await sharp({
  create: {
    width: 192,
    height: 192,
    channels: 4,
    background: {
      r: background[0],
      g: background[1],
      b: background[2],
      alpha: 1,
    },
  },
})
  .composite([
    {
      input: faviconMark,
      left: Math.floor((192 - faviconSize.width) / 2),
      top: Math.floor((192 - faviconSize.height) / 2),
    },
  ])
  .png()
  .toFile(`${directory}/favicon.png`);
await writeFile(
  "src/content/brand-assets.json",
  JSON.stringify(assets, null, 2) + "\n",
);
await writeFile(
  `${directory}/provenance.json`,
  JSON.stringify(
    {
      source: "Faixa de marcas oficiais fornecida pelo usuário em 16/12/2026",
      sourceFile: "source-marks.png",
      background,
      operations: [
        "recorte",
        "remoção determinística do fundo uniforme",
        "preservação das proporções e bordas originais",
      ],
      assets,
    },
    null,
    2,
  ) + "\n",
);
console.log(JSON.stringify(assets, null, 2));
