import { estacoesTech } from "./estacoes";
import { locomotivaHub } from "./locomotiva";
import { innovationEnvironments } from "./site";

// Textos das páginas de cada ambiente, no formato horizontal da página /ambientes-de-inovacao.
const image = (id: (typeof innovationEnvironments)[number]["id"]) => innovationEnvironments.find(item => item.id === id)!.image;

export const environmentFeatures = [
  {
    id: "locomotiva-hub",
    label: "LOCOMOTIVA HUB",
    title: "Um espaço gratuito para aprender, criar e empreender",
    description: `${locomotivaHub.about[1]} Entre 2023 e 2026, alcançou 16.200 pessoas em mais de 630 ações.`,
    href: "/locomotiva-hub",
    cta: "Conheça a Locomotiva Hub",
    image: { ...image("locomotiva-hub"), caption: "Locomotiva Hub · Inova Maranhão" },
  },
  {
    id: "casarao-tech",
    label: "CASARÃO TECH",
    title: "Ideias que encontram espaço para crescer",
    description: "Inaugurado em 2018, o Casarão Tech Renato Archer conecta empreendedores, startups e talentos no Centro Histórico de São Luís. Sua estrutura reúne laboratórios maker e kids, coworking e espaços para reuniões, formação e incubação de empresas.",
    href: "/casarao-tech",
    cta: "Conheça o Casarão Tech",
    image: { ...image("casarao-tech"), caption: "Casarão Tech Renato Archer · Acervo SECTI" },
  },
  {
    id: "estacoes-tech",
    label: "ESTAÇÕES TECH",
    title: "Tecnologia e oportunidades mais perto das comunidades",
    description: `Uma rede de espaços que aproxima a população maranhense do acesso à tecnologia, da formação e da criação de novas soluções. São ${estacoesTech.totals.stations} estações implantadas em ${estacoesTech.totals.municipalities} municípios do Maranhão.`,
    href: "/estacoes-tech",
    cta: "Conheça as Estações Tech",
    image: { ...image("estacoes-tech"), caption: "Estação Tech de São Benedito do Rio Preto · Prefeitura municipal" },
  },
] as const;
