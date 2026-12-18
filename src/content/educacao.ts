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
    "O Eixo Educação atua sobre a desigualdade de acesso à tecnologia, ao empreendedorismo e à inovação, priorizando escolas públicas e comunidades periféricas do Maranhão.",
    "A opção é pela itinerância: a atividade vai até o território, sem exigir deslocamento de quem participa.",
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
  // Zonas de destaque dos dois programas com marca própria (padrão Trilhas/PISIM).
  programZones: {
    maratoninha: {
      index: "Programa 01",
      tagline: "Robótica e programação",
      fullName: "Cultura maker nas escolas públicas do Maranhão",
      switchText: "Robótica e programação para estudantes da rede pública, em três níveis.",
      title: "Robótica que cabe na sala de aula",
      photo: { src: "/images/educacao/maratoninha-oficina.webp", alt: "Estudantes montando um circuito e acompanhando um projeto no computador durante atividade da Maratoninha Maker", caption: "Montagem e teste de protótipos" },
      gallery: [
        { src: "/images/educacao/maratoninha-circuitos.webp", alt: "Estudantes montam circuitos eletrônicos na Maratoninha Maker" },
        { src: "/images/educacao/maratoninha-turma.webp", alt: "Estudantes e equipe da Maratoninha Maker reunidos em torno de uma mesa" },
        { src: "/images/educacao/maratoninha-certificados.webp", alt: "Estudantes exibem certificados da Maratoninha Maker" },
        { src: "/images/educacao/maratoninha-encontro.webp", alt: "Encontro da Maratoninha Maker com estudantes" },
      ],
      // Ações uma a uma: registros da aba Educação do DATASECTI (soma = 92 participações).
      panel: {
        headline: { value: number.format(groups.maratoninha.directImpacts), label: "participações de professores nas oficinas" },
        facts: [
          { value: number.format(groups.maratoninha.actions), label: "oficinas" },
          { value: "3", label: "níveis na trilha" },
          { value: "2023", label: "ano das oficinas" },
        ],
        trackTitle: "Trilha de robótica",
        track: ["Robótica básica", "Robótica avançada", "Robótica maker"],
        timelineTitle: "As oficinas, uma a uma",
        actions: [
          { date: "2023-01-30", kind: "Oficina", title: "Robótica educacional · dia 1", place: "Casarão Tech · São Luís", audience: "Professores", people: 32 },
          { date: "2023-01-31", kind: "Oficina", title: "Robótica educacional · dia 2", place: "Casarão Tech · São Luís", audience: "Professores", people: 19 },
          { date: "2023-02-10", kind: "Oficina maker", title: "Robô Fofão", place: "Casarão Tech · São Luís", audience: "Professores", people: 16 },
          { date: "2023-07-07", kind: "Oficina maker", title: "Robô Roboi", place: "Locomotiva Hub · São Luís", audience: "Professores", people: 13 },
          { date: "2023-07-14", kind: "Oficina maker", title: "Robô Matraqueiro", place: "Locomotiva Hub · São Luís", audience: "Professores", people: 12 },
        ],
        note: "Fofão, Roboi e Matraqueiro: as oficinas maker levam nomes de personagens da cultura popular maranhense.",
      },
    },
    galera: {
      index: "Programa 02",
      tagline: "Empreendedorismo no ensino médio",
      fullName: "Da identificação de um problema à apresentação de uma ideia",
      switchText: "Equipes do ensino médio transformam problemas reais em ideias e protótipos.",
      title: "Do problema ao pitch",
      photo: { src: "/images/educacao/inova-galera.webp", alt: "Estudantes e equipe reunidos em uma escola, em fotografia do Inova, Galera! publicada no catálogo da SECTI", caption: "Inova, Galera! nas escolas" },
      // Ações uma a uma: registros da aba Educação do DATASECTI (soma = 273 participações).
      panel: {
        headline: { value: number.format(groups.inovaGalera.directImpacts), label: "participações de estudantes do ensino médio" },
        facts: [
          { value: number.format(groups.inovaGalera.actions), label: "hackathons e ideathons" },
          { value: number.format(groups.inovaGalera.municipalities), label: "municípios" },
          { value: "2024–2026", label: "período" },
        ],
        trackTitle: "Como as equipes trabalham",
        track: ["Problema", "Validação", "Solução", "Protótipo", "Pitch"],
        timelineTitle: "As edições, uma a uma",
        actions: [
          { date: "2024-10-08", kind: "Hackathon", title: "Hackathon Inova, Galera!", place: "CEM Professor Luiz Alves Ferreira · São Luís", audience: "Estudantes", people: 100 },
          { date: "2026-04-16", kind: "Hackathon", title: "Hackathon Inova, Galera!", place: "IEMA Pleno Santa Luzia · Santa Luzia", audience: "Estudantes", people: 100 },
          { date: "2026-09-01", kind: "Ideathon", title: "Ideathon Inova, Galera!", place: "Sala do Empreendedor · Estreito", audience: "Estudantes", people: 73 },
        ],
      },
    },
  },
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
        "O projeto democratiza a cultura maker e o ensino de robótica e programação nas escolas da rede pública do Maranhão.",
      levels: ["Robótica básica", "Robótica avançada", "Robótica maker"],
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
  // Catálogo SECTI 2023–2026: oficinas em destaque e o Ideathon Araioses.
  featuredWorkshops: [
    {
      id: "jogos-2d",
      title: "Desenvolvimento de jogos 2D",
      description:
        "Uma experiência prática para criar jogos 2D no Construct. A oficina estimula a criatividade e resulta em um projeto que os participantes podem continuar aprimorando.",
      steps: [
        { label: "Ideação", image: "/images/educacao/jogos-ideacao.webp", alt: "Estudantes em um laboratório de informática durante a etapa de ideação da oficina de jogos" },
        { label: "Storyboard", image: "/images/educacao/jogos-storyboard.webp", alt: "Estudante diante do computador com a tela do Construct aberta durante a etapa de storyboard" },
        { label: "Prototipação", image: "/images/educacao/jogos-prototipacao.webp", alt: "Criança testa o protótipo do jogo em um notebook na Locomotiva Hub" },
      ],
    },
    {
      id: "modelagem-impressao-3d",
      title: "Modelagem e impressão 3D",
      description:
        "Uma introdução à fabricação digital: os participantes criam modelos 3D em softwares intuitivos e acompanham o processo completo de impressão, vendo as ideias se transformarem em objetos reais.",
      steps: [
        { label: "Modelagem 3D", image: "/images/educacao/modelagem-3d.webp", alt: "Estudantes acompanham a modelagem de uma peça no notebook ao lado de uma impressora 3D" },
        { label: "Impressão 3D", image: "/images/educacao/impressao-3d.webp", alt: "Mão segura peças recém-impressas diante de uma impressora 3D" },
      ],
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
