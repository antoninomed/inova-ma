import data from "./datasecti.json";
const stats = data.axes.universidades;
const number = new Intl.NumberFormat("pt-BR");
// Balanço do eixo: DATASECTI. As edições históricas
// dos programas mantêm seus próprios recortes e não são somadas ao balanço.
export const universities = {
  sourceUrl: "/documents/catalogo-secti-eixo-universidades-2023-2026.pdf",
  period: "2023–2026",
  metadataDescription: `${stats.actions} ações e ${number.format(stats.directImpacts)} participações nas iniciativas do Eixo Universidades. Conheça Centelha, Luminus e as conexões entre pesquisa e empreendedorismo.`,
  about: "O Eixo Universidades conecta estudantes, pesquisadores e empreendedores para desenvolver soluções para problemas locais. Ideathons, mentorias e empresas juniores aproximam o conhecimento acadêmico do mercado e das comunidades maranhenses.",
  totals: { actions: stats.actions, participants: stats.directImpacts, municipalities: stats.municipalities },
  centelhaRegional: { municipalities: data.projects.centelhaUniversities.municipalities, approvedPhaseOne: 200, mesoregions: 5 },
  luminusLeaders: 30,
  annual: stats.annual,
  mentoringCities: ["Bacabal", "Bacabeira", "Balsas"],
  connections: [
    { id: "junior", title: "Empresas juniores em rede", description: "O EJS-MA articula as empresas juniores do Maranhão e fortalece a conexão entre a experiência universitária e o empreendedorismo." },
    { id: "internship", title: "Conexão entre formação e trabalho", description: "Em junho de 2024, foi assinado o acordo de estágio UFMA/IFMA, ampliando as articulações do eixo com as instituições de ensino." },
  ],
} as const;

export const universityPrograms = [
  {
    id: "centelha-1",
    name: "Centelha 1",
    scope: "Resultados da primeira edição",
    title: "Pesquisa que encontra caminho para empreender",
    description: "O Centelha incentiva a criação de negócios inovadores de base científica. No Maranhão, a primeira edição combinou formação, mentorias e orientação jurídica para apoiar pesquisadores e empreendedores.",
    metrics: [
      { value: "693", label: "Empreendedores capacitados" },
      { value: "240", label: "Ideias submetidas" },
      { value: "28", label: "Startups contratadas" },
    ],
    featureTitle: "Fomento por projeto na primeira edição",
    featureValue: "R$ 52.850",
    featureDescription: "Apoio financeiro previsto no edital, junto à orientação para estruturar negócios de base científica.",
    image: "/images/ecossistema/centelha-capacitacao.webp",
    alt: "Participantes em uma capacitação da primeira edição do Programa Centelha no Maranhão",
    imageCaption: "Capacitação do Centelha 1",
    href: "https://www.inova.ma.gov.br/centelha",
  },
  {
    id: "centelha-2",
    name: "Centelha 2",
    scope: "Segunda edição · Primeiros resultados",
    title: "Mais ideias e conexões para novos negócios",
    description: "A segunda edição mobilizou empreendedores e instituições no Maranhão para apresentar propostas de inovação. Os primeiros resultados mostram o envolvimento de participantes na construção de novos empreendimentos.",
    metrics: [
      { value: "1.241", label: "Empreendedores cadastrados" },
      { value: "437", label: "Ideias submetidas" },
      { value: "252", label: "Ideias iniciadas" },
    ],
    featureTitle: "Apoio ao desenvolvimento das ideias",
    featureValue: "Formação e mentoria",
    featureDescription: "Trilha de conteúdos do Eixo Universidades para orientar os participantes da segunda edição.",
    image: "/images/universidades/centelha2-bacabal.webp",
    alt: "Participantes acompanham uma apresentação do Centelha 2 no IFMA em Bacabal",
    imageCaption: "Divulgação do Centelha 2 · IFMA Bacabal",
    href: "https://www.inova.ma.gov.br/centelha-2",
  },
  {
    id: "luminus",
    name: "Luminus",
    scope: "Primeira edição na UEMASUL",
    title: "Pessoas preparadas para inovar nas universidades",
    description: "O Luminus promove a inovação nas instituições de ensino superior. A formação combina estudo prévio, encontros online e presenciais e desenvolvimento de projetos, conectando aprendizagem e prática.",
    metrics: [
      { value: "705", label: "Participantes online e presenciais" },
      { value: "61", label: "Estudantes sensibilizados para inovação" },
      { value: "15", label: "Palestrantes do ecossistema" },
    ],
    featureTitle: "Formação na UEMA e na UEMASUL",
    featureValue: "30 novas lideranças",
    featureDescription: "O Luminus também reúne a formação de novas lideranças em inovação e a primeira Jornada da UEMASUL.",
    image: "/images/ecossistema/luminus-encontro-1.webp",
    alt: "Participantes do Projeto Luminus reunidos na UEMASUL",
    imageCaption: "Encontro do Luminus · UEMASUL",
    href: "https://www.inova.ma.gov.br/luminus",
  },
] as const;

export const luminusPath = [
  { title: "Conhecer o ecossistema", description: "Mapeamento de atores e conexões que apoiam a inovação." },
  { title: "Explorar ferramentas", description: "Sensibilização, metodologias ágeis e práticas de organização do trabalho." },
  { title: "Criar oportunidades", description: "Cultura de inovação e ideathon para desenvolver ideias em equipe." },
  { title: "Estruturar projetos", description: "Elaboração de propostas e produção técnica para aplicar o aprendizado." },
] as const;
