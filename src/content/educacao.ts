import data from "./datasecti.json";
const stats = data.axes.educacao;
const groups = data.educationGroups;
const number = new Intl.NumberFormat("pt-BR");
// Números: aba Educação do DATASECTI. Descrições e imagens: catálogo SECTI.
export const education = {
  period: "2023–2026",
  sourceUrl: "/documents/catalogo-secti-eixo-educacao-2023-2026.pdf",
  metadataDescription:
    `${stats.actions} ações, ${number.format(stats.directImpacts)} participações e ${stats.municipalities} municípios. Conheça os resultados, oficinas e projetos do Eixo Educação.`,
  about: [
    "O Eixo Educação amplia o acesso à tecnologia nas escolas públicas e em comunidades da periferia do Maranhão.",
    "Estudantes montam robôs, programam jogos e transformam modelos digitais em objetos impressos em 3D. A formação de educadores e a proteção das criações também fazem parte desse aprendizado.",
  ],
  totals: {
    people: stats.directImpacts,
    actions: stats.actions,
    municipalities: stats.municipalities,
    workshops: stats.types.find(item => item.label === "Oficina")!.value,
  },
  annual: stats.annual,
  actionBreakdown: stats.types.map(item => ({ ...item, unit: "ações" })),
  impactGroups: [
    {
      value: groups.robotics.directImpacts,
      unit: "participações",
      title: "Robótica e programação de protótipos",
      description:
        `${groups.robotics.actions} ações de robótica, Arduino e LEGO aproximam estudantes da criação de protótipos.`,
    },
    {
      value: groups.games3d.directImpacts,
      unit: "participações",
      title: "Jogos e impressão 3D",
      description:
        `${groups.games3d.actions} ações de criação de jogos, modelagem e impressão 3D.`,
    },
    {
      value: groups.inovaGalera.directImpacts,
      unit: "participações",
      title: "Inova, Galera!",
      description:
        `${groups.inovaGalera.actions} ações para identificar desafios e apresentar soluções em equipe.`,
    },
  ],
  projects: [
    {
      id: "inova-galera",
      title: "Inova, Galera!",
      category: "Empreendedorismo no ensino médio",
      brand: "inovaGalera",
      image: "/images/educacao/inova-galera.webp",
      alt: "Estudantes e equipe reunidos em uma escola, em fotografia do Inova, Galera! publicada no catálogo da SECTI",
      description:
        "No ensino médio, as equipes identificam um problema, verificam se ele afeta outras pessoas e propõem uma solução. Depois, criam um protótipo e apresentam a ideia em uma fala curta.",
      metrics: [
        { value: number.format(groups.inovaGalera.actions), label: "ações" },
        { value: number.format(groups.inovaGalera.directImpacts), label: "participações" },
      ],
      note: "Da identificação de um problema à apresentação de uma ideia.",
    },
    {
      id: "maratoninha-maker",
      title: "Maratoninha Maker",
      category: "Robótica e programação",
      brand: "maratoninhaMaker",
      image: "/images/educacao/maratoninha-oficina.webp",
      alt: "Estudantes montando um circuito e acompanhando um projeto no computador durante atividade da Maratoninha Maker",
      description:
        "Estudantes das escolas públicas aprendem robótica e programação ao montar e testar protótipos nas atividades da Maratoninha Maker.",
      metrics: [
        { value: number.format(groups.maratoninha.actions), label: "ações" },
        { value: number.format(groups.maratoninha.directImpacts), label: "participações" },
      ],
      note: "Montagem e teste de protótipos em atividades escolares.",
    },
    {
      id: "pi-nas-escolas",
      title: "PI nas Escolas",
      category: "Propriedade intelectual",
      brand: null,
      image: null,
      alt: "",
      description:
        "O programa apresenta a propriedade intelectual a partir de projetos escolares. Nas feiras de ciências, estudantes discutem como reconhecer a autoria e proteger as criações que desenvolveram.",
      metrics: [],
      note: "Reconhecimento de autoria e proteção das criações escolares.",
    },
  ],
  activityFilters: [
    { id: "all", label: "Todas" },
    { id: "robotics", label: "Robótica" },
    { id: "digital", label: "Criação digital" },
    { id: "learning", label: "Inclusão e formação" },
  ],
  activities: [
    {
      id: "robotica-basica",
      group: "robotics",
      title: "Robótica básica",
      description:
        "Com kits de montagem, a turma constrói robôs e testa os comandos que controlam seus movimentos.",
      icon: "robot",
    },
    {
      id: "robotica-avancada",
      group: "robotics",
      title: "Robótica avançada",
      description:
        "As equipes programam placas Arduino e usam sensores para que os protótipos respondam ao ambiente.",
      icon: "circuit",
    },
    {
      id: "design-canva",
      group: "digital",
      title: "Design e Canva",
      description:
        "Os participantes usam o Canva para combinar imagens e textos em peças gráficas e editar vídeos.",
      icon: "design",
    },
    {
      id: "informatica-basica",
      group: "learning",
      title: "Informática básica",
      description:
        "As oficinas de inclusão digital apresentam o uso do computador e de ferramentas para tarefas do dia a dia.",
      icon: "computer",
    },
    {
      id: "ia-educacao",
      group: "learning",
      title: "IA na educação",
      description:
        "Educadores exploram como a inteligência artificial generativa pode apoiar a preparação de atividades escolares.",
      icon: "ai",
    },
    {
      id: "jogos",
      group: "digital",
      title: "Desenvolvimento de jogos",
      description:
        "No Construct, estudantes criam jogos em 2D, testam as regras e aperfeiçoam o projeto a cada partida.",
      icon: "game",
    },
    {
      id: "programacao",
      group: "learning",
      title: "Introdução à programação",
      description:
        "Os participantes dividem uma tarefa em etapas e escrevem uma sequência de comandos para executá-la.",
      icon: "code",
    },
    {
      id: "impressao-3d",
      group: "digital",
      title: "Modelagem e impressão 3D",
      description:
        "A turma desenha um modelo digital e acompanha a impressão até que o objeto ganhe forma.",
      icon: "printer",
    },
  ],
  municipalities: stats.cities,
  schoolStory: [
    {
      date: "16 de abril de 2026",
      dateTime: "2026-04-16",
      title: "Desafio de criação em equipe",
      school: "IEMA Pleno Santa Luzia",
      description:
        "A escola recebeu o Inova, Galera! para um desafio de criação em equipe.",
    },
    {
      date: "17 de abril de 2026",
      dateTime: "2026-04-17",
      title: "Da montagem à robótica",
      school: "UEB Maria da Conceição Soares Silva",
      description:
        "No dia seguinte, estudantes participaram de uma oficina de robótica básica com peças LEGO.",
    },
  ],
} as const;
