// No Windows, o Next exporta "__next.snct/__PAGE__.txt", mas o navegador pede
// "__next.snct.__PAGE__.txt". Copia os arquivos para o nome esperado após o build.
import { copyFile, readdir } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("out");
const entries = await readdir(root, { recursive: true, withFileTypes: true });
let copied = 0;
for (const entry of entries) {
  if (!entry.isFile() || !entry.name.endsWith(".txt")) continue;
  const parts = path.relative(root, path.join(entry.parentPath, entry.name)).split(path.sep);
  const start = parts.findIndex((part) => part.startsWith("__next."));
  if (start === -1 || start === parts.length - 1) continue;
  await copyFile(path.join(root, ...parts), path.join(root, ...parts.slice(0, start), parts.slice(start).join(".")));
  copied += 1;
}
if (copied) console.log(`Arquivos de pré-carregamento corrigidos: ${copied}`);
