import data from "./datasecti.json";
const stats = data.axes.universidades;
const number = new Intl.NumberFormat("pt-BR");
// Balanço do eixo: DATASECTI. As edições históricas
// dos programas mantêm seus próprios recortes e não são somadas ao balanço.
export const universities = {
  sourceUrl: "/documents/catalogo-secti-eixo-universidades-2023-2026-atualizado.pdf",
  period: "2023–2026",
  metadataDescription: `${stats.actions} ações e ${number.format(stats.directImpacts)} participações nas iniciativas do Eixo Universidades. Conheça Centelha, Luminus e as conexões entre pesquisa e empreendedorismo.`,
  about: "O Eixo Universidades conecta estudantes, pesquisadores e empreendedores para desenvolver soluções para problemas locais. Ideathons, mentorias e empresas juniores aproximam o conhecimento acadêmico do mercado e das comunidades maranhenses.",
  totals: { actions: stats.actions, participants: stats.directImpacts, municipalities: stats.municipalities },
  annual: stats.annual,
  connections: [
    { id: "junior", title: "Empresas juniores em rede", description: "O EJS-MA articula as empresas juniores do Maranhão e fortalece a conexão entre a experiência universitária e o empreendedorismo." },
    { id: "internship", title: "Conexão entre formação e trabalho", description: "Em junho de 2024, foi assinado o acordo de estágio UFMA/IFMA, ampliando as articulações do eixo com as instituições de ensino." },
    { id: "conference", title: "Ciência construída em conjunto", value: "305", label: "participantes na Conferência de CT&I", description: "A conferência de fevereiro de 2024 reuniu 13 instituições para discutir os caminhos da ciência, tecnologia e inovação no estado." },
    { id: "snct", title: "Negócios que ganham visibilidade", value: "3 mil+", label: "pessoas alcançadas na SNCT 2024", description: "As startups acompanhadas pelo eixo apresentaram suas soluções a um público de pelo menos 3 mil pessoas na Semana Nacional de Ciência e Tecnologia de 2024." },
  ],
} as const;

export const universityProgramMarks = {
  centelha: { src: "/brand/university-programs/centelha-symbol.png", width: 267, height: 333 },
  luminus: { src: "/brand/university-programs/luminus.png", width: 310, height: 294 },
} as const;

// Destaques dos programas. Fontes: páginas Centelha, Centelha 2 e Luminus do Inova Maranhão
// e catálogo do eixo (Centelha 3 e acompanhamento do Centelha 2). Recortes próprios: não somar ao DATASECTI.
type ProgramFact = { value: string; label: string };
type ProgramStep = { title: string; detail: string };
export type UniversityProgram = {
  id: string;
  name: string;
  mark: "centelha" | "luminus";
  status: "running" | "done";
  statusLabel: string;
  period: string;
  category: string;
  summary: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  imageCaption: string;
  steps?: readonly ProgramStep[];
  groups: readonly { title: string; facts: readonly ProgramFact[] }[];
};

export const universityPrograms: readonly UniversityProgram[] = [
  {
    id: "centelha-3",
    name: "Centelha 3",
    mark: "centelha",
    status: "running",
    statusLabel: "Em execução",
    period: "2026",
    category: "Empreendedorismo inovador",
    summary: "A terceira edição está em andamento, com ideias de todas as mesorregiões do Maranhão.",
    title: "A edição que chegou a todo o estado",
    description: "Em 2026, o Centelha 3 ampliou a mobilização para todas as mesorregiões do Maranhão, com divulgação presencial, capacitação e seleção de propostas inovadoras. O programa segue em execução.",
    image: "/images/acoes/universidades/lancamento-centelha-iii-1WX2XObM.webp",
    alt: "Participantes no lançamento do Centelha III no Maranhão",
    imageCaption: "Lançamento do Centelha 3",
    steps: [
      { title: "Divulgação", detail: "74 municípios · 9 roteiros" },
      { title: "Fase 1", detail: "200 ideias aprovadas" },
      { title: "Capacitação", detail: "200 equipes capacitadas" },
      { title: "Seleção", detail: "47 propostas selecionadas" },
    ],
    groups: [
      { title: "Mobilização", facts: [{ value: "74", label: "municípios alcançados na divulgação" }, { value: "9", label: "roteiros de divulgação" }, { value: "5 de 5", label: "mesorregiões com ideias" }] },
      { title: "Seleção", facts: [{ value: "200", label: "ideias aprovadas na Fase 1" }, { value: "30", label: "municípios com ideias aprovadas" }, { value: "47", label: "propostas selecionadas com maior potencial" }] },
    ],
  },
  {
    id: "centelha-2",
    name: "Centelha 2",
    mark: "centelha",
    status: "done",
    statusLabel: "Concluído",
    period: "2023–2025",
    category: "Acompanhamento de negócios",
    summary: "Da mobilização às mentorias, apoio para desenvolver empreendimentos inovadores.",
    title: "Da ideia ao mercado, com acompanhamento de perto",
    description: "A segunda edição do Centelha no Maranhão mobilizou empreendedores e instituições de todo o estado. Depois da seleção, o eixo acompanhou os negócios com mentorias até o pitch para investidores, em junho de 2025.",
    image: "/images/universidades/centelha2-bacabal.webp",
    alt: "Participantes acompanham uma apresentação do Centelha 2 no IFMA em Bacabal",
    imageCaption: "Divulgação do Centelha 2 · IFMA Bacabal",
    groups: [
      { title: "Mobilização", facts: [{ value: "1.241", label: "empreendedores cadastrados" }, { value: "437", label: "ideias submetidas" }, { value: "252", label: "ideias iniciadas" }] },
      { title: "Alcance", facts: [{ value: "45+", label: "instituições" }, { value: "32+", label: "cidades atingidas" }, { value: "5 de 5", label: "mesorregiões com ideias" }] },
      { title: "Acompanhamento", facts: [{ value: "39", label: "negócios inovadores acompanhados" }, { value: "11", label: "mentores entre março e julho de 2024" }, { value: "20 h+", label: "de mentorias" }] },
    ],
  },
  {
    id: "centelha-1",
    name: "Centelha 1",
    mark: "centelha",
    status: "done",
    statusLabel: "Concluído",
    period: "1ª edição",
    category: "Empreendedorismo inovador",
    summary: "Capacitação e fomento para transformar conhecimento em novos negócios.",
    title: "Pesquisa que encontra caminho para empreender",
    description: "O Centelha estimula a criação de empreendimentos inovadores e dissemina a cultura empreendedora no Maranhão. O Eixo Universidades apoia pesquisadores a superar a barreira do mercado e levar descobertas à sociedade por meio de negócios de base científica.",
    image: "/images/ecossistema/centelha-capacitacao.webp",
    alt: "Participantes em uma capacitação da primeira edição do Programa Centelha no Maranhão",
    imageCaption: "Capacitação do Centelha 1",
    groups: [
      { title: "Resultados", facts: [{ value: "693", label: "empreendedores capacitados" }, { value: "240", label: "ideias submetidas" }, { value: "28", label: "startups contratadas" }] },
      { title: "Fomento", facts: [{ value: "R$ 52.850", label: "por projeto contratado" }] },
    ],
  },
  {
    id: "luminus",
    name: "Luminus",
    mark: "luminus",
    status: "done",
    statusLabel: "1ª edição concluída",
    period: "UEMASUL",
    category: "Cultura de inovação",
    summary: "Formação de pessoas e novas lideranças para inovar nas universidades.",
    title: "Pessoas preparadas para inovar nas universidades",
    description: "O Luminus estimula a inovação nas instituições de ensino superior do Maranhão. A formação usa a sala de aula invertida em modelo híbrido: o conteúdo é estudado antes, e os encontros online e presenciais são dedicados à prática, ao projeto final e à produção técnica.",
    image: "/images/ecossistema/luminus-encontro-1.webp",
    alt: "Participantes do Projeto Luminus reunidos na UEMASUL",
    imageCaption: "Encontro do Luminus · UEMASUL",
    steps: [
      { title: "Módulo 1", detail: "Mapeamento de atores e ecossistemas de inovação" },
      { title: "Módulo 2", detail: "Agenda de sensibilização e ferramentas de inovação" },
      { title: "Módulo 3", detail: "Cultura de inovação e Ideathon de Oportunidades" },
      { title: "Módulo 4", detail: "Desenvolvimento de projetos de inovação" },
    ],
    groups: [
      { title: "1ª edição", facts: [{ value: "705", label: "participantes online e presenciais" }, { value: "61", label: "estudantes sensibilizados para inovação" }, { value: "15", label: "palestrantes do ecossistema" }] },
      { title: "Formação", facts: [{ value: "351 min", label: "de conteúdo síncrono e assíncrono" }, { value: "30", label: "novas lideranças em inovação na UEMA e na UEMASUL" }] },
    ],
  },
];
