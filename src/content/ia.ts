import data from "./datasecti.json";
const stats = data.axes["inteligencia-artificial"];
// Números de ações e alcance: DATASECTI. Projetos digitais: catálogo SECTI.
export const artificialIntelligence = {
  heroPhoto: { src: "/images/locomotiva/imersao-secti.webp", alt: "Participantes com notebooks durante uma imersão do Eixo IA na Locomotiva Hub", caption: "Imersão do Eixo IA na Locomotiva Hub", position: "50% 50%" },
  sourceUrl: "/documents/catalogo-secti-eixo-ia-2023-2026.pdf",
  period: "2025–2026",
  metadataDescription: `${stats.actions} ações, ${stats.directImpacts} participações e ${stats.municipalities} municípios alcançados pelo Eixo IA. Conheça formações e soluções digitais.`,
  about: "O Eixo Inteligência Artificial aproxima estudantes, professores e servidores do uso da IA em suas atividades. Além da formação, desenvolve sistemas que apoiam os serviços públicos e a gestão de ambientes de inovação no Maranhão.",
  totals: { people: stats.directImpacts, municipalities: stats.municipalities, systems: 2 },
  annual: stats.annual,
  systems: [
    {
      id: "locomotiva",
      title: "Gestão da Locomotiva Hub",
      category: "Coworking e espaços de inovação",
      description: "Sistema em produção para a gestão do coworking, com login gov.br, check-in pelo aplicativo e reserva de salas.",
      steps: [
        "Login gov.br",
        "Check-in pelo app",
        "Reserva de salas",
      ],
    },
    {
      id: "dashboard",
      title: "Dashboard da SECTI",
      category: "Dados para a gestão pública",
      description: "Um painel que reúne as ações da SECTI-MA em um só lugar e apoia decisões baseadas em evidências.",
      steps: [
        "Ações da SECTI",
        "Visão integrada",
        "Decisões com evidências",
      ],
    },
  ],
  // Destaques: planilha DATASECTI do eixo (verification/datasecti/sources/Planilha sem título - IA.csv).
  // As oficinas para docentes em Açailândia, Porto Franco e Campestre (207 pessoas) ficam no eixo Região Tocantina.
  // Fora delas: 5 ações com professores (201) e 12 com estudantes (443).
  highlight: {
    id: "formacao-ia",
    index: "Destaque",
    tagline: "Formação em IA",
    name: "IA na prática",
    fullName: "Oficinas, palestras, torneios e ideathons para professores e estudantes",
    title: "Do primeiro prompt à sala de aula",
    description: "Professores conhecem as ferramentas de inteligência artificial, suas potencialidades e seus limites éticos na educação. Estudantes aprendem conceitos de IA, engenharia de prompt e automação, e colocam o conhecimento em prática em oficinas, torneios e ideathons.",
    photo: { src: "/images/snct/2025-oficina-ia.webp", alt: "Estudantes em notebooks durante oficina de engenharia de prompt na SNCT 2025", caption: "Engenharia de prompt na SNCT 2025" },
    metrics: [
      { value: "443", label: "estudantes participantes" },
      { value: "201", label: "professores participantes" },
      { value: "17", label: "oficinas, palestras e desafios" },
      { value: "6", label: "municípios alcançados" },
    ],
    groups: [
      { title: "Com professores", actions: [
        { title: "IA e STEAM aplicada à educação profissional", kind: "Palestra", place: "Palácio Henrique de La Rocque, São Luís", date: "ago. 2025", people: "150" },
        { title: "Oficina de IA para docentes", kind: "Oficina", place: "IEMA Tamancão, São Luís", date: "out. 2025", people: "22" },
        { title: "Oficina de IA para docentes", kind: "Oficina", place: "Escola Municipal Leda Tajra, Paço do Lumiar", date: "nov. 2025", people: "13" },
      ] },
      { title: "Com estudantes", actions: [
        { title: "Profissional do Futuro", kind: "Palestra", place: "Centro Educa Mais, Santa Rita", date: "nov. 2025", people: "200" },
        { title: "Ideathon do Eixo IA", kind: "Ideathon", place: "IFMA, São João dos Patos", date: "set. 2026", people: "67" },
        { title: "Torneio de IA Generativa: O Melhor Prompt", kind: "Torneio", place: "SNCT 2025, São Luís", date: "out. 2025", people: "10" },
      ] },
    ],
    cities: ["São Luís", "Paço do Lumiar", "Santa Rita", "São João dos Patos", "Cururupu", "Santa Luzia"],
  },
} as const;
