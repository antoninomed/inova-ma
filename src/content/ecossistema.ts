export const ecosystemSources = {
  about: "https://www.inova.ma.gov.br/c%C3%B3pia-ecossistema",
  mapping: "https://mapeamento.inova.ma.gov.br/",
  communities: "https://www.inova.ma.gov.br/comunidades",
};

// As ações em Imperatriz (MECA, Café com Inovação) ficam no Eixo Região Tocantina.
export const ecosystemHeroPhoto = {
  src: "/images/locomotiva/formacao-secti.webp",
  alt: "Pessoas acompanhando uma apresentação em um encontro de formação na Locomotiva Hub",
  caption: "Encontro de formação na Locomotiva Hub",
  position: "50% 50%",
};

// Plataforma de mapeamento do ecossistema. Captura da página inicial em 17/12/2026.
export const ecosystemMapping = {
  title: "Todo o ecossistema de inovação em um só lugar",
  description: "O Mapeamento do Ecossistema é a plataforma da SECTI que reúne pessoas, instituições e iniciativas de inovação do Maranhão. Nela, você conhece quem faz parte da rede, encontra parceiros para colaborar e ajuda a fortalecer as oportunidades e o desenvolvimento dos municípios.",
  features: [
    { title: "Atores do ecossistema", description: "Comunidades, instituições e iniciativas de todo o estado." },
    { title: "Eventos", description: "Agenda de encontros e oportunidades da rede." },
    { title: "Parque Tecnológico", description: "Informações do Parque Tecnológico Renato Archer." },
    { title: "Propriedade intelectual", description: "Orientações para proteger ideias e criações." },
  ],
  image: { src: "/images/ecossistema/mapeamento-ecossistema.webp", width: 1600, height: 1000, alt: "Página inicial da plataforma Mapeamento do Ecossistema, com a mensagem Conexão, identidade, colaboração e futuro para o Maranhão" },
  url: "https://mapeamento.inova.ma.gov.br/",
  domain: "mapeamento.inova.ma.gov.br",
};

// Comunidades e logos do ecossistema. Arquivos originais preservados.
export const ecosystemConnections = [
  { name: "Amagames", logo: "/brand/communities/amagames.png", dark: false, href: "https://www.instagram.com/amagamesbr/" },
  { name: "Baites", logo: "/brand/communities/baites.jpg", dark: false, href: "https://www.instagram.com/baites_ufma/" },
  { name: "Cocais Valley", logo: "/brand/communities/cocais-valley.jpg", dark: false, href: "https://www.instagram.com/cocaisvalley/" },
  { name: "Geração de Marte", logo: "/brand/communities/geracao-de-marte.png", dark: true, href: "https://www.instagram.com/_geracaodemarte/" },
  { name: "Global Shapers São Luís", logo: "/brand/communities/global-shapers.jpg", dark: false, href: "https://www.instagram.com/globalshaperssaoluis/" },
  { name: "SoLuíses", logo: "/brand/communities/soluises.png", dark: false, href: "https://www.instagram.com/soluises.ma/" },
] as const;

export const ecosystemPrograms = [
  { title: "Comunidades em conexão", tag: "Conhecer", description: "Encontre as comunidades e acompanhe seus canais para conhecer iniciativas e oportunidades de colaboração.", href: "#conexoes-ecossistema", action: "Explore as comunidades" },
  { title: "Programa CONECTA", tag: "Aproximar", description: "Conexões e trocas de experiências para apoiar iniciativas e fortalecer a colaboração no Maranhão.", href: "https://www.inova.ma.gov.br/programa-conecta", action: "Conheça o programa" },
  { title: "Ciência e gestão em diálogo", tag: "Conversar", description: "Papo de Cientista aproxima a pesquisa das pessoas. Gov Talks abre espaço para debater inovação na gestão pública.", href: ecosystemSources.about, action: "Veja as iniciativas do eixo" },
];

// Papo Tech e Inova Talks: um único destaque de conversas do ecossistema (ecosystem-talks.tsx).
// Papo Tech: gravações ao vivo nas SNCT 2024 e 2025 (relatórios SECTI; 18 convidados em 2025).
// Inova Talks: edições e fotos em www.inova.ma.gov.br/inova-talks.
export const ecosystemTalks = {
  papoTech: {
    id: "papo-tech",
    tagline: "Podcast",
    logo: { src: "/brand/ecossistema/papo-tech.svg", width: 384, height: 124 },
    photo: { src: "/images/snct/2025-papo-tech.webp", alt: "Entrevista do Papo Tech em estúdio montado na SNCT 2025, em cenário com tema marinho", caption: "Papo Tech ao vivo na SNCT 2025" },
    metrics: [
      { value: "18", label: "convidados na SNCT 2025" },
      { value: "4", label: "dias de gravação ao vivo em 2025" },
      { value: "2", label: "edições da SNCT com estúdio (2024 e 2025)" },
    ],
    topics: ["Inovação", "Tecnologia", "Empreendedorismo", "Pesquisa", "Desenvolvimento regional"],
    gallery: [
      { src: "/images/ecossistema/papo-tech/snct-2025-entrevista.webp", alt: "Dois convidados conversam no estúdio do Papo Tech na SNCT 2025", caption: "SNCT 2025" },
      { src: "/images/ecossistema/papo-tech/snct-2025-convidadas.webp", alt: "Entrevistador conversa com convidado no estúdio do Papo Tech", caption: "SNCT 2025" },
      { src: "/images/newsletter/papo-tech-snct-2025.webp", alt: "Gravação do Papo Tech com três participantes na SNCT 2025", caption: "SNCT 2025" },
      { src: "/images/snct/2024-papo-tech.webp", alt: "Gravação do Papo Tech na SNCT 2024", caption: "SNCT 2024" },
    ],
  },
  inovaTalks: {
    id: "inova-talks",
    tagline: "Encontros",
    logo: { src: "/brand/ecossistema/inova-talks.svg", width: 300, height: 240 },
    url: "https://www.inova.ma.gov.br/inova-talks",
    metrics: [{ value: "8", label: "edições realizadas" }],
    formats: ["Talks", "Minicursos", "Pitches", "Atração cultural"],
    goals: [
      "Aproximar a comunidade acadêmica da sociedade",
      "Fortalecer a tríplice hélice do ecossistema maranhense",
      "Tornar a pesquisa e seus resultados mais acessíveis",
    ],
    gallery: [
      { src: "/images/ecossistema/inova-talks/edicao-5.webp", alt: "Participantes reunidos para foto diante da projeção do Inova Talks", caption: "5ª edição · Acordes da Tradição" },
      { src: "/images/ecossistema/inova-talks/edicao-4-agrobalsas.webp", alt: "Público acompanha uma conversa no estande do Inova Maranhão na AgroBalsas", caption: "4ª edição · AgroBalsas" },
      { src: "/images/ecossistema/inova-talks/edicao-8-neon.webp", alt: "Palestrante fala ao público em frente ao painel do Inova Maranhão", caption: "8ª edição · NEON" },
    ],
  },
} as const;
