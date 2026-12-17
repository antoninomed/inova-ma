import { officialBrands } from "./brands";
import { education } from "./educacao";
import { artificialIntelligence } from "./ia";
import { universities } from "./universidades";
import datasecti from "./datasecti.json";
import { getActionPhotos } from "./action-photos";
const dataNumber = new Intl.NumberFormat("pt-BR");
const tocantina = datasecti.regions.imperatriz;
const educationTrainingPhoto = getActionPhotos("educacao").find(photo => photo.actionTitle === "Oficina de Robótica Básica em LEGO para professores")!;

// Conteúdo editorial provisório. Validar com a equipe do Inova Maranhão.
export const site = {
  name: "Inova Maranhão",
  description:
    "Acompanhe os resultados do Inova Maranhão e explore suas ações por eixo e município.",
  logo: officialBrands.inova.src,
  institutionalLogo: "/brand/secti-governo.webp",
  ecosystemLogo: officialBrands.ecossistema.src,
  aboutProgram: {
    label: "SOBRE O PROGRAMA",
    title: "O que é o Inova Maranhão?",
    subtitle: "Uma rede que conecta pessoas, conhecimento e oportunidades em todo o Maranhão.",
    description: [
      "O Inova Maranhão é um programa do Governo do Maranhão, desenvolvido por meio da Secretaria de Estado da Ciência, Tecnologia e Inovação (SECTI), que articula educação, pesquisa, inclusão digital e empreendedorismo. Sua atuação aproxima escolas, universidades, comunidades, empresas e instituições públicas para ampliar o acesso à tecnologia e estimular soluções para os desafios do estado.",
      "Essa conexão acontece em diferentes momentos: no primeiro contato de um estudante com a robótica, na formação de um professor, no desenvolvimento de uma ideia de negócio e na aplicação de uma pesquisa. Com sete eixos de atuação, o programa reúne iniciativas que vão da aprendizagem nas escolas à inovação nos serviços públicos, da inclusão digital ao fortalecimento de novos negócios.",
    ],
    photos: [
      getActionPhotos("educacao")[1],
      getActionPhotos("startups")[0],
      getActionPhotos("social")[1],
      getActionPhotos("regiao-tocantina")[0],
    ],
  },
  socialLinks: {
    instagram: "https://www.instagram.com/popular/inova-maranh%C3%A3o/",
    youtube: "https://www.youtube.com/channel/UCr_n2KPPqE0meSX7pCPlDzw",
    linkedin: "https://br.linkedin.com/company/inovamaranhao",
  },
};

export const navigation = [
  { label: "Início", href: "/#inicio" },
  { label: "Eixos", href: "/#eixos" },
  { label: "Parque Tecnológico", href: "/parque-tecnologico" },
  { label: "Locomotiva HUB", href: "/locomotiva-hub" },
  { label: "Estação Tech", href: "/estacoes-tech" },
  { label: "SNCT", href: "/snct" },
  { label: "Equipe", href: "/equipe" },
];

export const innovationEnvironments = [
  {
    id: "locomotiva-hub",
    title: "Locomotiva HUB",
    brand: officialBrands.locomotiva,
    brandTone: "white",
    description:
      "16.200 pessoas alcançadas e mais de 630 ações entre 2023 e 2026.",
    href: "/locomotiva-hub",
    image: {
      src: "/images/environments/locomotiva-hub.jpg",
      alt: "Ambiente de coworking da Locomotiva HUB, com mesas e iluminação azul",
      position: "50% center",
      source: "https://www.inova.ma.gov.br/locomotivahub",
    },
  },
  {
    id: "parque-tecnologico",
    title: "Parque Tecnológico",
    brand: officialBrands.parque,
    description:
      "Pesquisa e empreendedorismo conectados ao desenvolvimento do Maranhão.",
    href: "/parque-tecnologico",
    image: {
      src: "/images/environments/parque-tecnologico.jpg",
      alt: "Pesquisador utilizando microscópio em laboratório, em foto publicada pela FAPEMA",
      position: "40% center",
      source:
        "https://www.fapema.br/maranhao-conquista-r-14-milhoes-em-edital-da-finep-para-estruturar-parque-tecnologico-renato-archer/",
    },
  },
  {
    id: "estacoes-tech",
    title: "Estações Tech",
    brand: officialBrands.estacoes,
    description: "93 estações implantadas em 83 municípios do Maranhão.",
    href: "/estacoes-tech",
    image: {
      src: "/images/environments/estacoes-tech.jpg",
      alt: "Fachada da Estação Tech de São Benedito do Rio Preto durante a inauguração",
      position: "54% center",
      source:
        "https://www.saobeneditodoriopreto.ma.gov.br/noticias/governo-do-estado-entrega-estacao-tech-em-sao-benedito-do-rio-preto",
    },
  },
] as const;

// Foto real e dados do Trilhas 2026 fornecidos pela equipe.
// Os demais slides apresentam resultados e fotografias dos documentos da SECTI.
const trilhasHighlight = {
  brand: officialBrands.trilhas,
  label: "Trilhas 2026: a maior edição da nossa história",
  title: ["Trilhas 2026:", "a maior edição", "da nossa história"],
  description:
    "Um marco para a tecnologia no Maranhão! Em 2026, o Trilhas reuniu 1.200 alunos de 127 municípios em sua maior edição. São 8 trilhas de formação para desenvolver talentos e abrir caminhos para o futuro.",
  action: { label: "Conheça nossas ações", href: "#eixos" },
  image: {
    src: "/images/hero/trilhas-2026.png",
    alt: "Alunos reunidos em um auditório durante uma atividade do Programa Trilhas 2026, com apresentação no palco",
  },
} as const;

export const heroSlides = [
  {
    id: "programa",
    ...trilhasHighlight,
  },
  {
    id: "formacao",
    brand: officialBrands.estacoesDocumento,
    brandTone: "white",
    label: "Estação Tech: balanço de dezembro de 2026",
    title: ["Tecnologia perto de você:", "93 estações", "pelo Maranhão"],
    description: "83 municípios alcançados e 4.377 pessoas capacitadas. As Estações Tech aproximam as comunidades da inclusão digital, da formação e de novas possibilidades de criação.",
    action: { label: "Explore a rede", href: "/estacoes-tech/#resultados-estacoes" },
    image: { src: "/images/estacoes/goncalves-dias-fachada.webp", alt: "Fachada da Estação Tech de Gonçalves Dias, no Maranhão" },
  },
  {
    id: "inovacao",
    brand: officialBrands.educacaoCatalogo,
    brandTone: "white",
    label: "Eixo Educação: resultados de 2023 a 2026",
    title: ["Educação que transforma:", `${dataNumber.format(education.totals.people)} participações`, "nas ações do eixo"],
    description:
      "212 ações em 16 municípios entre 2023 e 2026. Robótica, jogos, impressão 3D e formação de educadores levam a tecnologia às escolas públicas e às comunidades do Maranhão.",
    action: {
      label: "Conheça os resultados",
      href: "/eixos/educacao/#resultados-educacao",
    },
    image: {
      src: educationTrainingPhoto.src,
      alt: educationTrainingPhoto.alt,
    },
  },
  {
    id: "conexoes",
    brand: officialBrands.locomotiva,
    brandTone: "white",
    label: "Locomotiva Hub: resultados de 2023 a 2026",
    title: ["Locomotiva Hub:", "16.200 pessoas", "alcançadas"],
    description:
      "Mais de 630 ações entre 2023 e 2026. Oficinas, visitas técnicas e imersões conectam pessoas à tecnologia e ao empreendedorismo no Parque Tecnológico Renato Archer.",
    action: {
      label: "Conheça os resultados",
      href: "/locomotiva-hub/#impacto",
    },
    image: {
      src: "/images/locomotiva/imersao-secti.webp",
      alt: "Participantes de uma imersão na Locomotiva Hub, reunidos com notebooks em uma mesa de coworking",
    },
  },
] as const;

export type AxisPhoto = {
  src: string;
  alt: string;
  caption: string;
  illustrative: boolean;
};



export type Axis = {
  id: string;
  title: string;
  summary: string;
  icon: string;
  detail: string;
  description: readonly string[];
  themes: readonly string[];
  locations: readonly {
    city: string;
    activity: string;
    // Coordenadas no viewBox 390 × 470 do mapa territorial.
    position: readonly [number, number];
  }[];
  photos: readonly AxisPhoto[];
};

// Posições aproximadas no mapa; atividades e números de cada eixo usam o DATASECTI.
const axisCities = {
  saoLuis: { city: "São Luís", position: [240.3, 88.6] },
  imperatriz: { city: "Imperatriz", position: [92.2, 227.8] },
  caxias: { city: "Caxias", position: [284.0, 197.0] },
  timon: { city: "Timon", position: [308.6, 207.8] },
  bacabal: { city: "Bacabal", position: [218.0, 167.2] },
  pinheiro: { city: "Pinheiro", position: [204.1, 88.2] },
  codo: { city: "Codó", position: [259.4, 178.4] },
  chapadinha: { city: "Chapadinha", position: [284.0, 144.9] },
  balsas: { city: "Balsas", position: [159.5, 321.8] },
  acailandia: { city: "Açailândia", position: [91.7, 201.2] },
} as const;

// Estrutura de navegação proposta, sujeita à validação oficial.
export const axes: readonly Axis[] = [
  {
    id: "educacao",
    title: "Educação",
    summary: `${dataNumber.format(education.totals.people)} participações em ${education.totals.municipalities} municípios.`,
    icon: "education",
    detail:
      "212 ações entre 2023 e 2026 aproximam estudantes e educadores da robótica, programação, impressão 3D e proteção das criações.",
    description: [
      education.about[0],
      `Entre 2023 e 2026, o eixo registrou ${education.totals.actions} ações e ${dataNumber.format(education.totals.people)} participações em ${education.totals.municipalities} municípios. Robótica, jogos, impressão 3D, Inova, Galera! e Maratoninha Maker aproximam estudantes e educadores da tecnologia.`,
    ],
    themes: ["Aprendizagem", "Competências", "Formação"],
    locations: [
      {
        ...axisCities.saoLuis,
        activity: "148 ações do Eixo Educação · 2023–2026",
      },
      {
        ...axisCities.imperatriz,
        activity: "12 ações do Eixo Educação · 2023–2026",
      },
    ],
    photos: [
      {
        src: "/images/educacao/maratoninha-acervo.webp",
        alt: "Participantes da Maratoninha Maker em uma atividade com notebook",
        caption: "Maratoninha Maker · Acervo SECTI",
        illustrative: false,
      },
      {
        src: "/images/educacao/inova-galera.webp",
        alt: "Estudantes e equipe reunidos durante o Inova, Galera!",
        caption: "Inova, Galera! · Catálogo SECTI",
        illustrative: false,
      },
      { ...educationTrainingPhoto, illustrative: false },
    ],
  },
  {
    id: "inteligencia-artificial",
    title: "Inteligência Artificial",
    summary: `${dataNumber.format(artificialIntelligence.totals.people)} participações em ${artificialIntelligence.totals.municipalities} municípios.`,
    icon: "ai",
    detail:
      "Formação para estudantes, professores e servidores, sistemas para a gestão pública e soluções para os desafios da saúde.",
    description: [
      artificialIntelligence.about,
      `Desde 2025, o eixo reúne ${datasecti.axes["inteligencia-artificial"].actions} ações e ${dataNumber.format(artificialIntelligence.totals.people)} participações em ${artificialIntelligence.totals.municipalities} municípios. Em 2026, as oficinas para docentes na Região Tocantina somaram 207 participações. DATASECTI e a gestão da Locomotiva Hub ampliam o uso da tecnologia nos serviços públicos.`,
    ],
    themes: ["Formação em IA", "Gestão pública", "Soluções digitais"],
    locations: [
      {
        ...axisCities.acailandia,
        activity: "Oficinas de IA para docentes · Agosto de 2026",
      },
    ],
    photos: [
      { ...getActionPhotos("inteligencia-artificial")[0], illustrative: false },
      { src: "/images/locomotiva/imersao-secti.webp", alt: "Participantes do Eixo IA em uma imersão com notebooks na Locomotiva Hub", caption: "Imersão do Eixo IA", illustrative: false },
    ],
  },
  {
    id: "universidades",
    title: "Universidades",
    summary: `${universities.totals.actions} ações e ${dataNumber.format(universities.totals.participants)} participações entre 2023 e 2026.`,
    icon: "university",
    detail:
      "Centelha, Luminus e mentorias conectam pesquisa, formação e empreendedorismo no Maranhão.",
    description: [
      universities.about,
      `Entre 2023 e 2026, o eixo registrou ${universities.totals.actions} ações e ${dataNumber.format(universities.totals.participants)} participações, com presença em ${universities.totals.municipalities} municípios maranhenses. Centelha, Luminus e mentorias aproximam pesquisa, formação e empreendedorismo.`,
    ],
    themes: ["Pesquisa", "Empreendedorismo", "Formação"],
    locations: [
      {
        ...axisCities.bacabal,
        activity: "Mentorias de gestão de projetos e validação de produtos",
      },
      { ...axisCities.balsas, activity: "Mentorias de gestão de projetos e validação de produtos" },
    ],
    photos: [
      { src: "/images/ecossistema/luminus-encontro-1.webp", alt: "Participantes do Projeto Luminus na UEMASUL", caption: "Luminus · UEMASUL", illustrative: false },
      { src: "/images/universidades/centelha2-bacabal.webp", alt: "Divulgação do Centelha 2 no IFMA Bacabal", caption: "Centelha 2 · IFMA Bacabal", illustrative: false },
    ],
  },
  {
    id: "social",
    title: "Social",
    summary: `${datasecti.axes.social.actions} ações e ${dataNumber.format(datasecti.axes.social.directImpacts)} participações.`,
    icon: "social",
    detail:
      "Participação das comunidades na construção de soluções para inclusão e qualidade de vida.",
    description: [
      "O Eixo Social aproxima comunidades da tecnologia por meio de oficinas, cursos, capacitações, encontros e ações na rede Estação Tech. Inclusão digital e participação social orientam a atuação na capital e no interior.",
      `Entre 2023 e 2026, o eixo reúne ${datasecti.axes.social.actions} ações e ${dataNumber.format(datasecti.axes.social.directImpacts)} participações, com registros em ${datasecti.axes.social.municipalities} municípios maranhenses.`,
    ],
    themes: ["Comunidades", "Inclusão", "Qualidade de vida"],
    locations: [
      {
        ...axisCities.saoLuis,
        activity: "117 ações do Eixo Social · 2023–2026",
      },
      { ...axisCities.imperatriz, activity: "4 ações do Eixo Social · 2023–2026" },
      { ...axisCities.balsas, activity: "Ação do Eixo Social · 2023–2026" },
    ],
    photos: [
      { src: "/images/estacoes/formacao-estudantes.webp", alt: "Turma em formação na Estação Tech", caption: "Formação na rede Estação Tech", illustrative: false },
      { src: "/images/estacoes/aula-informatica.webp", alt: "Estudantes em aula de informática", caption: "Aprendizagem e inclusão digital", illustrative: false },
    ],
  },
  {
    id: "startups",
    title: "Startups",
    summary: `${datasecti.axes.startups.actions} ações e ${dataNumber.format(datasecti.axes.startups.directImpacts)} participações.`,
    icon: "startup",
    detail:
      "Cultura empreendedora e conexões que ajudam ideias e novos negócios a crescer no Maranhão.",
    description: [
      "O eixo Startups incentiva negócios inovadores no Maranhão, reunindo formação, conexões e oportunidades de financiamento. O foco é apoiar empreendedores na compreensão dos problemas de seus clientes, na validação de ideias e no desenvolvimento de produtos e serviços com potencial de crescimento.",
      `Oficinas, aulas, minicursos e mobilização de programas somam ${datasecti.axes.startups.actions} ações e ${dataNumber.format(datasecti.axes.startups.directImpacts)} participações entre 2023 e 2026, com alcance presencial e remoto em ${datasecti.axes.startups.municipalities} municípios maranhenses.`,
    ],
    themes: ["Empreendedorismo", "Novos negócios", "Conexões"],
    locations: [
      {
        ...axisCities.saoLuis,
        activity: "148 ações do Eixo Startups · 2023–2026",
      },
      { ...axisCities.balsas, activity: "34 ações presenciais ou remotas · 2023–2026" },
      {
        ...axisCities.acailandia,
        activity: "35 ações presenciais ou remotas · 2023–2026",
      },
    ],
    photos: [
      { src: "/images/ecossistema/centelha-mentoria.webp", alt: "Participantes de uma mentoria coletiva do Centelha 1", caption: "Centelha 1 · Mentoria coletiva", illustrative: false },
      { src: "/images/ecossistema/centelha-capacitacao.webp", alt: "Capacitação de participantes do Centelha 1", caption: "Centelha 1 · Capacitação", illustrative: false },
    ],
  },
  {
    id: "ecossistema",
    title: "Ecossistema",
    summary: "355 agentes mapeados pelo MAPI.",
    icon: "university",
    detail: "Mentorias, encontros e conexões que fortalecem a rede de inovação do Maranhão.",
    description: [
      "Conheça o mapeamento da rede de inovação do Maranhão: 118 startups, 46 mentores e 25 empreendedores digitais, além de comunidades e espaços de conexão. Explore os perfis, a distribuição regional e os caminhos para participar.",
      `${datasecti.axes.ecossistema.actions} ações e ${dataNumber.format(datasecti.axes.ecossistema.directImpacts)} participações entre 2023 e 2026, em ${datasecti.axes.ecossistema.municipalities} municípios do Maranhão.`,
    ],
    themes: ["Mapeamento", "Mentorias", "Rede de inovação"],
    locations: [
      { ...axisCities.saoLuis, activity: "42 ações do Eixo Ecossistema · 2023–2026" },
      { ...axisCities.imperatriz, activity: "6 ações do Eixo Ecossistema · 2023–2026" },
      { ...axisCities.balsas, activity: "2 ações do Eixo Ecossistema · 2023–2026" },
    ],
    photos: [
      { src: "/images/locomotiva/formacao-secti.webp", alt: "Encontro de formação na Locomotiva Hub", caption: "Encontro na Locomotiva Hub", illustrative: false },
      { src: "/images/locomotiva/coworking-secti.webp", alt: "Ambiente de coworking da Locomotiva Hub", caption: "Espaços de conexão da rede", illustrative: false },
    ],
  },
  {
    id: "regiao-tocantina",
    title: "Região Tocantina",
    summary: `${tocantina.actions} ações e ${dataNumber.format(tocantina.directImpacts)} participações em ${tocantina.municipalities} municípios maranhenses.`,
    icon: "region",
    detail: "Formação, inclusão digital e conexões para fortalecer a inovação em Imperatriz e na Região Tocantina.",
    description: [
      "O Eixo Região Tocantina conecta estudantes, educadores, empreendedores e instituições. Oficinas de inteligência artificial, robótica e ferramentas digitais, imersões e encontros de governança aproximam a tecnologia das necessidades da região.",
      `Em ${tocantina.period}, foram ${tocantina.actions} ações e ${dataNumber.format(tocantina.directImpacts)} participações, com presença em Imperatriz, Açailândia, Porto Franco, Campestre do Maranhão, Davinópolis e Estreito, em parceria com os eixos Educação, Inteligência Artificial, Ecossistema e Startups.`,
    ],
    themes: ["Formação tecnológica", "Inclusão digital", "Conexões regionais"],
    locations: [
      { ...axisCities.imperatriz, activity: `${tocantina.cities.find(city => city.name === "Imperatriz")!.actions} ações em Imperatriz · ${tocantina.period}` },
      { ...axisCities.acailandia, activity: `Oficinas de IA para docentes · ${tocantina.period}` },
    ],
    photos: [],
  },
];
