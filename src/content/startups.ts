import data from "./datasecti.json";
import type { GalleryPhoto } from "./gallery-types";
const stats = data.axes.startups;
const number = new Intl.NumberFormat("pt-BR");
// Balanço do eixo (ações, participações e municípios): DATASECTI, como nos demais eixos.
// Trilhas e PISIM: catálogo SECTI do Eixo Startups. Valores de 2026 do PISIM são previsão.
const sourceUrl = "/documents/catalogo-secti-eixo-startups-2023-2026.pdf";

export const startups = {
  sourceUrl,
  period: "2023–2026",
  metadataDescription: `${stats.actions} ações, ${number.format(stats.directImpacts)} participações e 146 startups beneficiadas. Conheça o Trilhas Inova, o PISIM e os resultados do Eixo Startups.`,
  about: "Quem quer empreender encontra apoio para testar ideias, conhecer o mercado e estruturar um negócio por meio da incubação e da aceleração. Quem quer fazer parte desse mercado profissional encontra qualificação.",
  totals: {
    actions: stats.actions,
    participants: stats.directImpacts,
    municipalities: stats.municipalities,
    startups: 146,
    employability: "69,7%",
  },
  hero: {
    src: "/images/startups/trilhas-hackathon-2025.webp",
    alt: "Participantes do Trilhas Hackathon 2025 reunidos diante do painel do evento",
    caption: "Trilhas Hackathon 2025",
    position: "50% 40%",
  },
};

export const trilhas = {
  edition: "3ª edição · 2026",
  title: "Formar para a nova economia",
  description: "O Programa Trilhas Inova oferta qualificação de base tecnológica para jovens maranhenses, com uma visão inovadora e empreendedora, atendendo à demanda de mão de obra local, nacional e internacional. Fomenta a empregabilidade e, por consequência, promove justiça social.",
  editionsNote: "Três edições desde 2023.",
  image: {
    src: "/images/startups/trilhas-encontro.webp",
    alt: "Turma do Programa Trilhas Inova reunida em um auditório, com equipe de camisetas laranja e azuis à frente",
    caption: "Encontro do Programa Trilhas Inova",
  },
  edition2026: [
    { value: "1.200", label: "Novas vagas para qualificar jovens" },
    { value: "480 mil", label: "Horas de formação" },
    { value: "127", label: "Municípios diretamente alcançados" },
    { value: "8", label: "Áreas de formação" },
  ],
  employability: {
    value: "69,7%",
    description: "dos jovens certificados entre 2023 e 2025 estão empregados ou empreendendo.",
    note: "É a medida que importa num programa de qualificação: não quantos concluíram, mas quantos chegaram ao trabalho.",
  },
  areas: [
    "Desenvolvimento Back-end",
    "Desenvolvimento Front-end",
    "Desenvolvimento de Jogos",
    "Ciência de Dados",
    "UX/UI Design",
    "Desenvolvimento Mobile",
    "Automação com IA",
    "Social Media e Marketing",
  ],
  scholarships: [
    { period: "2021–2022", value: 0.2, label: "R$ 200 mil" },
    { period: "2023–2024", value: 1, label: "R$ 1 milhão" },
    { period: "2024–2025", value: 1, label: "R$ 1 milhão" },
    { period: "2026", value: 2.4, label: "R$ 2,4 milhões" },
  ],
  municipalities: [
    "Açailândia", "Alcântara", "Alto Alegre do Maranhão", "Alto Alegre do Pindaré", "Amapá do Maranhão", "Anajatuba", "Anapurus", "Apicum-Açu", "Arame", "Arari", "Axixá", "Bacabal", "Bacabeira", "Bacuri", "Balsas", "Barão de Grajaú", "Barra do Corda", "Barreirinhas", "Bela Vista do Maranhão", "Bom Jardim", "Bom Lugar", "Brejo", "Buriti", "Buriti Bravo", "Buriticupu", "Buritirana", "Cajapió", "Cândido Mendes", "Carolina", "Carutapera", "Caxias", "Cedral",
    "Chapadinha", "Cidelândia", "Codó", "Coelho Neto", "Colinas", "Conceição do Lago-Açu", "Coroatá", "Cururupu", "Davinópolis", "Fortuna", "Gonçalves Dias", "Governador Archer", "Governador Edison Lobão", "Governador Luiz Rocha", "Governador Newton Bello", "Governador Nunes Freire", "Graça Aranha", "Grajaú", "Guimarães", "Humberto de Campos", "Icatu", "Imperatriz", "Itapecuru Mirim", "Itinga do Maranhão", "João Lisboa", "Lago da Pedra", "Lago do Junco", "Lajeado Novo", "Lima Campos", "Luís Domingues", "Matinha", "Matões",
    "Milagres do Maranhão", "Miranda do Norte", "Mirinzal", "Monção", "Morros", "Nina Rodrigues", "Nova Olinda do Maranhão", "Olho d'Água das Cunhas", "Olinda Nova do Maranhão", "Paço do Lumiar", "Palmeirândia", "Paraibano", "Passagem Franca", "Paulo Ramos", "Pedreiras", "Penalva", "Peri Mirim", "Peritoró", "Pindaré-Mirim", "Pinheiro", "Pio XII", "Porto Franco", "Porto Rico do Maranhão", "Presidente Dutra", "Presidente Juscelino", "Presidente Médici", "Presidente Sarney", "Presidente Vargas", "Ribamar Fiquene", "Rosário", "Sambaíba", "Santa Helena",
    "Santa Inês", "Santa Luzia", "Santa Luzia do Paruá", "Santa Rita", "Santana do Maranhão", "Santo Antônio dos Lopes", "São Benedito do Rio Preto", "São Bento", "São Bernardo", "São Domingos do Maranhão", "São Francisco do Brejão", "São João Batista", "São João dos Patos", "São José de Ribamar", "São Luís", "São Luís Gonzaga do Maranhão", "São Mateus do Maranhão", "São Vicente Ferrer", "Senador La Rocque", "Sítio Novo", "Timbiras", "Timon", "Tuntum", "Turilândia", "Tutóia", "Urbano Santos", "Vargem Grande", "Viana", "Vitória do Mearim", "Vitorino Freire", "Zé Doca",
  ],
};

export const pisim = {
  name: "PISIM",
  fullName: "Programa de Incubação de Startups Inova Maranhão",
  title: "Incubar para gerar negócios",
  description: "O PISIM estimula a inovação e fomenta a cultura do empreendedorismo inovador, apoiando o surgimento e o desenvolvimento de startups de base tecnológica que, ao aperfeiçoarem modelos de negócio e processos, geram valor agregado e impulsionam o desenvolvimento socioeconômico do Maranhão.",
  motto: "Acelerando ideias, o Maranhão avança.",
  image: {
    src: "/images/startups/pisim-certificacao.webp",
    alt: "Empreendedores das startups incubadas pelo PISIM reunidos com placas de reconhecimento do programa",
    caption: "Reconhecimento das startups incubadas pelo PISIM",
  },
  summary: [
    { value: "6", label: "Ciclos de incubação desde 2015" },
    { value: "146", label: "Startups beneficiadas" },
    { value: "R$ 8,7 mi", label: "Investidos de 2015 a 2026, com a previsão de 2026" },
  ],
  cycles: [
    { year: "2015", incubated: 15, participants: 57, investment: 0.85 },
    { year: "2017", incubated: 14, participants: 67, investment: 0.85 },
    { year: "2019", incubated: 24, participants: 59, investment: 1.5 },
    { year: "2022", incubated: 26, participants: 68, investment: 1 },
    { year: "2025", incubated: 22, participants: 60, investment: 1.5 },
    { year: "2026", incubated: 30, participants: null, investment: 3, forecast: true },
  ],
  cycle2026: {
    investment: "R$ 3 mi",
    startups: 30,
    modalities: [
      { title: "Modalidade Ideação", value: "R$ 37.500,00", description: "Para equipes que estão transformando uma ideia validada em produto mínimo." },
      { title: "Modalidade Operação", value: "R$ 70.000,00", description: "Para startups já constituídas, com produto no mercado e faturamento inicial." },
    ],
  },
};

export const startupsGalleryPhotos: readonly GalleryPhoto[] = [
  { src: "/images/startups/trilhas-hackathon-2025.webp", alt: "Participantes do Trilhas Hackathon 2025 reunidos diante do painel do evento", caption: "Trilhas Hackathon 2025", sourceLabel: "Catálogo SECTI", sourceUrl: `${sourceUrl}#page=8` },
  { src: "/images/startups/trilhas-encontro.webp", alt: "Turma do Programa Trilhas Inova reunida em um auditório", caption: "Encontro do Programa Trilhas Inova", sourceLabel: "Catálogo SECTI", sourceUrl: `${sourceUrl}#page=9` },
  { src: "/images/startups/pisim-certificacao.webp", alt: "Empreendedores das startups incubadas pelo PISIM com placas de reconhecimento do programa", caption: "PISIM: reconhecimento das startups incubadas", sourceLabel: "Catálogo SECTI", sourceUrl: `${sourceUrl}#page=16` },
  { src: "/images/startups/hackathon-snct-2023.webp", alt: "Equipe vencedora do Hackathon SNCT 2023 reunida no palco com o troféu de 1º lugar", caption: "Hackathon SNCT 2023: desafios da escola pública do futuro", sourceLabel: "Catálogo SECTI", sourceUrl: `${sourceUrl}#page=7` },
];
