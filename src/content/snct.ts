import type { GalleryCollection, GalleryPhoto } from "./gallery-types";

// Fontes: catálogo SECTI, notícias oficiais (verification/snct/source-notes.md)
// e relatórios institucionais da SECTI das edições de 2024 (21ª) e 2025 (22ª).
// 2024: relatório indica 14–18/10 no planejamento; a programação final ocorreu de 15 a 17/10.

export type SnctFact = { value: string; label: string };
export type SnctSpace = { icon: "startups" | "robotics" | "games" | "stations" | "podcast"; title: string; value: string; label: string };
export type SnctStory = { title: string; description: string; image: string; alt: string };
export type SnctPhoto = { src: string; alt: string; caption: string; position?: string };

export type SnctEdition = {
  year: string;
  edition: string;
  theme: string;
  title: string;
  date: string;
  city: string;
  venue: string;
  status: string;
  description: string;
  stats: readonly SnctFact[];
  program?: { title: string; facts: readonly SnctFact[] };
  spaces?: { title: string; items: readonly SnctSpace[] };
  funding?: { total: string; description: string; items: readonly SnctFact[] };
  stories?: readonly SnctStory[];
  photos: readonly SnctPhoto[];
};

const photos2024: readonly SnctPhoto[] = [
  { src: "/images/snct/2024-portico.webp", alt: "Equipe da SECTI reunida sob o pórtico da 21ª Semana Nacional de Ciência e Tecnologia, no Desterro", caption: "Equipe SECTI no pórtico da 21ª SNCT" },
  { src: "/images/snct/2024-caravanas.webp", alt: "Grupo numeroso de estudantes uniformizados chegando ao Centro Histórico para a SNCT", caption: "Caravanas escolares no Centro Histórico" },
  { src: "/images/snct/2024-estande-secti.webp", alt: "Estudantes e equipe reunidos no estande da SECTI na SNCT 2024", caption: "Estande da SECTI" },
  { src: "/images/snct/2024-estacao-tech.webp", alt: "Estudantes em notebooks durante atividade no estande da Estação Tech", caption: "Estande da Estação Tech" },
  { src: "/images/snct/2024-mostras.webp", alt: "Estudantes visitam pôsteres e experimentos na mostra científica ao ar livre", caption: "Mostras científicas" },
  { src: "/images/snct/2024-parceiros.webp", alt: "Estudantes no estande do Instituto Federal na SNCT 2024", caption: "Estandes das instituições parceiras" },
  { src: "/images/snct/2024-papo-tech.webp", alt: "Gravação do podcast Papo Tech durante a SNCT 2024", caption: "Podcast Papo Tech" },
  { src: "/images/snct/2024-premiacao.webp", alt: "Estudante recebe certificado e troféu na premiação científica da SNCT 2024", caption: "Premiação científica" },
  { src: "/images/snct/2024-roda-conversa.webp", alt: "Convidados conversam em roda no palco da SNCT 2024", caption: "Lançamentos e rodas de conversa" },
  { src: "/images/snct/2024-cultura.webp", alt: "Artista se apresenta com saia rodada no palco da SNCT 2024", caption: "Atrações culturais" },
  { src: "/images/snct/2024-monitores.webp", alt: "Monitores da SNCT 2024 reunidos diante do letreiro do evento", caption: "Monitores da SNCT 2024" },
];

const photos2025: readonly SnctPhoto[] = [
  { src: "/images/snct/2025-escolas.webp", alt: "Estudantes de escola pública reunidos diante do painel da 22ª Semana Nacional de Ciência e Tecnologia", caption: "Escolas no painel da 22ª SNCT" },
  { src: "/images/snct/2025-robotica.webp", alt: "Estudantes montam e programam robôs com kit LEGO na Arena de Robótica", caption: "Arena de Robótica" },
  { src: "/images/snct/2025-mostra.webp", alt: "Visitantes percorrem os corredores da mostra científica no Centro de Convenções da UFMA", caption: "Mostra científica", position: "center 40%" },
  { src: "/images/snct/2025-remar.webp", alt: "Estudantes apresentam o projeto REMAR de reflorestamento de manguezais", caption: "REMAR: reflorestamento de manguezais" },
  { src: "/images/snct/2025-vida-marinha.webp", alt: "Equipe escolar posa ao lado de escultura de tubarão em estande sobre vida marinha", caption: "Vida marinha na mostra" },
  { src: "/images/snct/2025-poster.webp", alt: "Estudantes apresentam pôster científico a visitantes", caption: "Pôsteres científicos" },
  { src: "/images/snct/2025-robos.webp", alt: "Robôs LEGO em competição no piso da Arena de Robótica", caption: "Competição de robôs" },
  { src: "/images/snct/2025-estacao-tech.webp", alt: "Participantes em oficina de Tecnologia Social da Memória na sala das Estações Tech", caption: "Estações Tech: Tecnologia Social da Memória" },
  { src: "/images/snct/2025-oficina-ia.webp", alt: "Estudantes em notebooks durante oficina de engenharia de prompt", caption: "Oficina de engenharia de prompt" },
  { src: "/images/snct/2025-arena-jogos.webp", alt: "Estudantes jogam na Arena de Jogos da SNCT 2025", caption: "Arena de Jogos", position: "center 35%" },
  { src: "/images/snct/2025-papo-tech.webp", alt: "Entrevista do podcast Papo Tech em cenário com tema marinho", caption: "Podcast Papo Tech" },
  { src: "/images/snct/2025-cultura.webp", alt: "Grupo cultural com trajes típicos se apresenta no palco da SNCT 2025", caption: "Atrações culturais" },
  { src: "/images/snct/2025-mudas.webp", alt: "Estudantes seguram mudas de plantas em projeto de sustentabilidade na mostra", caption: "Sustentabilidade nas escolas" },
  { src: "/images/snct/2025-logistica.webp", alt: "Ônibus enfileirados para levar estudantes da rede pública à SNCT", caption: "Logística escolar", position: "center 60%" },
  { src: "/images/snct/mostra-ufma-2025.webp", alt: "Visitantes conhecem pesquisas e projetos no estande da UFMA durante a SNCT 2025", caption: "Mostra de pesquisas da UFMA" },
];

const photos2023: readonly SnctPhoto[] = [
  { src: "/images/startups/hackathon-snct-2023.webp", alt: "Equipe vencedora do Hackathon SNCT 2023 reunida no palco com o troféu de 1º lugar", caption: "Equipe vencedora do Hackathon SNCT 2023" },
];

export const snctEditions: readonly SnctEdition[] = [
  {
    year: "2023",
    edition: "20ª edição",
    theme: "Ciências básicas",
    title: "Ciências básicas para o desenvolvimento sustentável",
    date: "16 a 20 de outubro",
    city: "Imperatriz",
    venue: "Centro de Convenções de Imperatriz",
    status: "Realizada",
    description: "A SNCT saiu da capital e levou a ciência para o interior do estado. Estandes, palestras e apresentações mostraram avanços da pesquisa e da inovação no Maranhão, aproximando matemática e ciências naturais dos desafios do desenvolvimento sustentável.",
    stats: [
      { value: "10 mil", label: "pessoas ao longo da semana" },
      { value: "2 mil", label: "visitantes por dia, em média" },
      { value: "5", label: "dias de programação" },
    ],
    photos: photos2023,
  },
  {
    year: "2024",
    edition: "21ª edição",
    theme: "Biomas do Brasil",
    title: "Biomas do Brasil: diversidade, saberes e tecnologias sociais",
    date: "15 a 17 de outubro",
    city: "São Luís",
    venue: "Convento das Mercês · Desterro",
    status: "Realizada",
    description: "No Centro Histórico, a ciência dialogou com os saberes de quilombolas, indígenas e ribeirinhos sobre a Amazônia, o Cerrado e a Caatinga maranhenses. O site de inscrições foi criado pela própria equipe do Inova Maranhão, e a edição superou o número de atividades inscritas dos anos anteriores.",
    stats: [
      { value: "3 mil+", label: "visitantes em três dias" },
      { value: "400+", label: "trabalhos científicos selecionados" },
      { value: "42", label: "cidades participantes" },
      { value: "44", label: "caravanas de escolas públicas e privadas" },
    ],
    program: { title: "Da inscrição ao evento", facts: [
      { value: "701", label: "atividades submetidas" },
      { value: "1.056", label: "inscrições" },
      { value: "65+", label: "avaliadores" },
      { value: "24 h+", label: "de programação" },
      { value: "10", label: "parceiros institucionais" },
    ] },
    photos: photos2024,
  },
  {
    year: "2025",
    edition: "22ª edição",
    theme: "Planeta Água",
    title: "Planeta Água: cultura oceânica para enfrentar as mudanças climáticas no meu território",
    date: "21 a 24 de outubro",
    city: "São Luís",
    venue: "Centro de Convenções da UFMA",
    status: "Realizada",
    description: "Pela primeira vez sediada na UFMA, a edição relacionou oceanos, clima e território. Em quatro dias, mostras, arenas de robótica e jogos, startups, podcast e oficinas das Estações Tech receberam estudantes de todo o estado.",
    stats: [
      { value: "1.851", label: "pessoas levadas pela logística escolar" },
      { value: "210+", label: "mostras científicas" },
      { value: "358+", label: "pôsteres submetidos" },
      { value: "25", label: "startups expositoras" },
    ],
    program: { title: "Programação científica", facts: [
      { value: "153", label: "avaliadores inscritos" },
      { value: "10", label: "oficinas" },
      { value: "9", label: "cursos" },
      { value: "7", label: "conferências" },
      { value: "6", label: "mesas-redondas" },
      { value: "9", label: "atividades culturais" },
      { value: "4", label: "lançamentos de livros" },
      { value: "23", label: "instituições parceiras" },
    ] },
    spaces: { title: "Arenas e espaços", items: [
      { icon: "startups", title: "Área das Startups", value: "1.500", label: "visitantes em 25 estandes" },
      { icon: "stations", title: "Estações Tech", value: "458+", label: "participantes em 30 atividades" },
      { icon: "games", title: "Arena de Jogos", value: "251", label: "participantes" },
      { icon: "robotics", title: "Arena de Robótica", value: "166", label: "participantes em 6 oficinas LEGO" },
      { icon: "podcast", title: "Podcast Papo Tech", value: "18", label: "convidados" },
    ] },
    funding: { total: "R$ 10,5 milhões", description: "anunciados pela FAPEMA na abertura, em três editais", items: [
      { value: "R$ 7 mi", label: "inovação tecnológica" },
      { value: "R$ 2 mi", label: "infraestrutura de pesquisa" },
      { value: "R$ 1,5 mi", label: "preservação de acervos culturais" },
    ] },
    stories: [
      { title: "Meninas na Ciência", description: "Lançado na SNCT 2025, o projeto da UFMA incentiva meninas a se reconhecerem como futuras pesquisadoras.", image: "/images/snct/meninas-ciencia-2025.webp", alt: "Entrega simbólica de jaleco a uma participante do projeto Meninas na Ciência" },
      { title: "Bioenerg_ER", description: "Startup expositora que reaproveita resíduos de pequenas propriedades rurais para gerar energia.", image: "/images/snct/bioenerg-2025.webp", alt: "Pesquisadoras apresentam o projeto Bioenerg_ER em estande da SNCT 2025" },
    ],
    photos: photos2025,
  },
];

export const snct = {
  activities: [
    { id: "maker", title: "Oficinas e cultura maker", description: "Robótica, impressão 3D e informática aproximam o público da criação e da experimentação." },
    { id: "research", title: "Mostras científicas", description: "Escolas e instituições de pesquisa apresentam projetos e conversam com a comunidade sobre suas descobertas." },
    { id: "dialogue", title: "Encontros e debates", description: "Palestras e atividades de divulgação científica conectam conhecimento, território e desafios do cotidiano." },
    { id: "school", title: "Protagonismo estudantil", description: "Estudantes compartilham experimentos e encontram novos caminhos de aprendizagem nas ciências e na tecnologia." },
  ],
} as const;

const report = "Relatório SECTI";
const archive = "https://www.inova.ma.gov.br/snctmaranhao2026";
const withYear = (list: readonly SnctPhoto[], year: string): GalleryPhoto[] => list.map((photo) => ({ ...photo, caption: `${photo.caption} · ${year}`, sourceLabel: report, sourceUrl: archive }));

export const snctGallery: GalleryCollection = {
  title: "A ciência acontece com as pessoas",
  description: "Estudantes, pesquisadores e comunidade nas edições da SNCT no Maranhão.",
  photos: [
    ...withYear(photos2025.slice(0, 6), "2025"),
    ...withYear(photos2024.slice(0, 6), "2024"),
    ...withYear(photos2025.slice(6), "2025"),
    ...withYear(photos2024.slice(6), "2024"),
    { src: "/images/snct/meninas-ciencia-2025.webp", alt: "Entrega simbólica de jaleco durante o lançamento de Meninas na Ciência", caption: "Meninas na Ciência · 2025", sourceLabel: "Dcom UFMA", sourceUrl: archive },
    { src: "/images/snct/bioenerg-2025.webp", alt: "Pesquisadoras da Bioenerg_ER apresentam projeto de energia sustentável", caption: "Bioenerg_ER · 2025", sourceLabel: "Dcom UFMA", sourceUrl: archive },
    { src: "/images/snct/mostra-escolar-2024.webp", alt: "Estudantes e equipe reunidos na 21ª SNCT, com certificado de projeto escolar", caption: "Protagonismo nas escolas · 2024", sourceLabel: "Catálogo SECTI", sourceUrl: archive },
    { src: "/images/snct/pesquisa-2024.webp", alt: "Participantes reunidos no estande de divulgação de pesquisas durante a SNCT 2024", caption: "Pesquisa e troca de experiências · 2024", sourceLabel: "AGEUFMA", sourceUrl: archive },
    { src: "/images/snct/experimentos-2024.webp", alt: "Equipe apresenta experimentos e materiais de laboratório em estande da SNCT 2024", caption: "Experimentos e descobertas · 2024", sourceLabel: "AGEUFMA", sourceUrl: archive },
    { src: "/images/snct/encontro-formacao.webp", alt: "Participantes acompanham uma apresentação em um espaço de formação da SNCT", caption: "Encontros de formação na SNCT", sourceLabel: "Inova Maranhão", sourceUrl: archive },
    { src: "/images/snct/ciencia-cultura.webp", alt: "Apresentação musical com voz e violão durante atividade da SNCT", caption: "Ciência e cultura em encontro", sourceLabel: "Inova Maranhão", sourceUrl: archive },
    { src: "/images/snct/estudantes.webp", alt: "Três estudantes reunidas em uma atividade da SNCT", caption: "Novas gerações na ciência", sourceLabel: "Inova Maranhão", sourceUrl: archive },
  ],
};
