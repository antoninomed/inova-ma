// Catálogo Institucional SECTI-MA 2023–2026, seção 06 (Eixo Social).
// Totais e séries do eixo continuam vindo do DATASECTI (datasecti.json).
export const social = {
  hero: {
    src: "/images/social/caravana-trancas-santa-rita.webp",
    alt: "Facilitadora conduz roda de conversa sobre tranças, identidade e empreendedorismo feminino com estudantes em Santa Rita",
    caption: "Caravana Maranhão Quilombola · Santa Rita",
  },
  fronts: [
    { id: "estacoes", value: "93", unit: "Estações Tech", title: "Estações Tech", description: "Unidades em 83 municípios, com 4.377 pessoas capacitadas.", href: "#estacao-tech-social" },
    { id: "trilha", value: "5.322", unit: "impactados", title: "Trilha de Desenvolvimento Territorial", description: "53 ações na Baixada Maranhense." },
    { id: "caravana", value: "785", unit: "impactados", title: "Caravana Quilombola e Melhor Idade Digital", description: "37 ações, com 10 turmas de idosos.", href: "#caravana-quilombola" },
    { id: "mulheres", value: "1.093", unit: "impactados", title: "Mulheres que Transformam e Marias da Tech", description: "35 ações em empreendedorismo e tecnologia da informação." },
  ],
  inclusion: [
    {
      id: "melhor-idade",
      label: "Melhor Idade Digital",
      title: "Inclusão digital de idosos",
      description: "Capacitação para o uso de computadores, smartphones e outras tecnologias. A iniciativa amplia a autonomia, a comunicação, o acesso a serviços e a participação ativa na sociedade.",
      facts: ["10 turmas de idosos"],
      image: { src: "/images/social/melhor-idade-uniti.webp", alt: "Turma de idosos reunida com a equipe em frente à Universidade Integrada da Terceira Idade (UNITI)", position: "center 40%" },
    },
    {
      id: "caravana",
      label: "Caravana Maranhão Quilombola",
      title: "Estações Tech nos quilombos",
      description: "A Caravana leva a programação das Estações Tech a comunidades quilombolas, com conteúdo adaptado a cada território, sem simplificar: no quilombo Boqueirão dos Vieiras, em Codó, a oficina foi de inteligência artificial.",
      facts: ["4 edições em 2026", "9 quilombos", "Cururupu · Santa Rita · Codó · Caxias"],
      image: { src: "/images/social/caravana-certificados.webp", alt: "Crianças de comunidade quilombola exibem certificados sentadas em cadeiras ao ar livre", position: "center 45%" },
    },
  ],
  workshops: {
    intro: "Nas Estações Tech, a formação vai além do uso do computador: são conteúdos que raramente chegam a quem mora longe de um centro de pesquisa.",
    context: "Num estado que abriga o Centro de Lançamento de Alcântara, levar foguete e satélite a uma Estação Tech é aproximar o programa espacial brasileiro de quem vive ao lado dele.",
    partner: { name: "DARTI Lab", description: "Laboratório de Análise de Dados e Inteligência Artificial", logo: "/brand/social/dartilab.png", width: 381, height: 124 },
    items: [
      { id: "foguetes", title: "Lançamento de foguetes", description: "Participantes constroem e lançam modelos e veem na prática a física que explica a trajetória.", image: { src: "/images/social/oficina-foguetes.webp", alt: "Estudante recorta garrafa PET para montar um foguete durante oficina", position: "center 35%" } },
      { id: "nanossatelites", title: "Programação de nanossatélites", description: "Satélites de pequeno porte, os mesmos usados hoje em monitoramento ambiental e comunicação.", image: { src: "/images/social/oficina-nanossatelites.webp", alt: "Turma com notebooks acompanha apresentação em oficina de programação de nanossatélites", position: "center" } },
      { id: "ia", title: "Inteligência artificial", description: "Ferramentas generativas: o que fazem bem, onde falham e como aplicá-las no estudo e no trabalho.", image: { src: "/images/social/oficina-ia-turma.webp", alt: "Turma da oficina de inteligência artificial posa com certificados em frente a casarão histórico", position: "center 60%" } },
    ],
  },
  // Zonas de destaque (padrão Trilhas/PISIM): Estações Tech e Caravana Maranhão Quilombola.
  zones: {
    stations: {
      index: "Frente 01",
      tagline: "Inclusão digital",
      fullName: "Rede de inclusão digital do Maranhão",
      switchText: "Unidades que levam computador, formação e oficinas para perto de quem mora longe.",
    },
    caravan: {
      index: "Frente 02",
      tagline: "Comunidades quilombolas",
      name: "Caravana Quilombola",
      fullName: "Caravana Maranhão Quilombola",
      switchText: "A programação das Estações Tech adaptada a cada quilombo visitado.",
      metrics: [
        { value: "4", label: "edições em 2026" },
        { value: "9", label: "quilombos" },
        { value: "4", label: "municípios: Cururupu, Santa Rita, Codó e Caxias" },
      ],
      gallery: [
        { src: "/images/social/caravana-equipe.webp", alt: "Equipe da SECTI em frente ao banner da Caravana Maranhão Quilombola" },
        { src: "/images/social/caravana-ideathon-santa-rita.webp", alt: "Facilitadores conduzem ideathon com estudantes em sala de aula de Santa Rita" },
        { src: "/images/acoes/social/oficina-ii-caravana-quilombola-10ObXyQ1.webp", alt: "Participantes de diferentes idades reunidos em atividade ao ar livre da Caravana no Quilombo Cereminha" },
      ],
    },
  },
  stations: {
    actions: 130,
    participants: 3357,
    municipalities: 29,
    topics: [
      { label: "Robótica", value: 52 },
      { label: "Letramento digital e informática básica", value: 28 },
    ],
    // Ações da SECTI dentro das unidades, por ano (2023 não informado no catálogo).
    annual: [
      { year: "2024", value: 53 },
      { year: "2025", value: 38 },
      { year: "2026", value: 29 },
    ],
    image: { src: "/images/social/estacao-tech-impressao-3d.webp", alt: "Estudantes e educadora reunidos em sala maker de Estação Tech com impressoras 3D" },
  },
} as const;
