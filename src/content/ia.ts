import data from "./datasecti.json";
const stats = data.axes["inteligencia-artificial"];
// Números de ações e alcance: DATASECTI. Projetos digitais: catálogo SECTI.
// Os 207 docentes são um recorte de 2026, sem soma ao total de 866 pessoas.
export const artificialIntelligence = {
  sourceUrl: "/documents/catalogo-secti-eixo-ia-2023-2026.pdf",
  period: "2025–2026",
  metadataDescription: `${stats.actions} ações, ${stats.directImpacts} participações e ${stats.municipalities} municípios alcançados pelo Eixo IA. Conheça formações e soluções digitais.`,
  about: "O Eixo Inteligência Artificial aproxima estudantes, professores e servidores do uso da IA em suas atividades. Além da formação, desenvolve sistemas que apoiam os serviços públicos e a gestão de ambientes de inovação no Maranhão.",
  totals: { people: stats.directImpacts, municipalities: stats.municipalities, teachers: 207, systems: 2 },
  annual: stats.annual,
  systems: [
    {
      id: "locomotiva",
      title: "Gestão da Locomotiva Hub",
      category: "Coworking e espaços de inovação",
      description: "Sistema em produção para a gestão do coworking, com login gov.br, check-in pelo aplicativo e reserva de salas.",
      features: ["Login gov.br", "Check-in pelo app", "Reserva de salas"],
    },
    {
      id: "dashboard",
      title: "Dashboard da SECTI",
      category: "Dados para a gestão pública",
      description: "Um painel que reúne as ações da SECTI-MA em um só lugar e apoia decisões baseadas em evidências.",
      features: ["Ações da SECTI", "Visão integrada", "Decisões com evidências"],
    },
  ],
  teacherTraining: {
    year: "2026",
    region: "Região Tocantina",
    workshopDate: "Agosto de 2026",
    cities: ["Açailândia", "Porto Franco", "Campestre do Maranhão"],
  },
  hackathon: { year: "2026", applicants: 87, solutions: 13 },
  territory: [
    { city: "São João dos Patos", activity: "Ideathon do Eixo IA" },
    { city: "Cururupu", activity: "Programação do Eixo IA" },
    { city: "Santa Rita", activity: "Programação do Eixo IA" },
  ],
} as const;
