import assets from "./brand-assets.json";
import documentAssets from "./document-brand-assets.json";
import educationAssets from "./education-brand-assets.json";
import stationAssets from "./station-brand-assets.json";
import refinedAssets from "./refined-brand-assets.json";

// Marcas oficiais da faixa e dos documentos fornecidos pelo usuário.
// Refinamento de transparência e aplicação: scripts/refine-brand-assets.mjs.
export const officialBrands = {
  ...assets,
  ...documentAssets,
  ...educationAssets,
  ...stationAssets,
  ...refinedAssets,
};
export type OfficialBrandAsset = typeof assets.inova;

const axisBrands: Record<
  string,
  { logo: OfficialBrandAsset; icon: OfficialBrandAsset }
> = {
  educacao: { logo: officialBrands.educacao, icon: officialBrands.educacaoIcon },
  "inteligencia-artificial": { logo: officialBrands.ia, icon: officialBrands.iaIcon },
  universidades: { logo: officialBrands.universidades, icon: officialBrands.universidadesIcon },
  social: { logo: officialBrands.social, icon: officialBrands.socialIcon },
  startups: { logo: officialBrands.startups, icon: officialBrands.startupsIcon },
  ecossistema: { logo: officialBrands.ecossistema, icon: officialBrands.ecossistema },
};

export function getAxisBrand(id: string) {
  return axisBrands[id] as (typeof axisBrands)[string] | undefined;
}
