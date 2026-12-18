// Newsletter do Ecossistema Maranhense: edições publicadas pelo Eixo Ecossistema desde agosto de 2025.
// Os PDFs ficam no Google Drive da SECTI; as fotos são as capas de cada edição.

export type NewsletterEdition = {
  year: "2026" | "2025";
  date: string;
  title: string;
  topics: string;
  url: string;
  image: { src: string; alt: string };
};

export const newsletter = {
  signupUrl: "https://mapeamento.inova.ma.gov.br/criar-conta",
  hero: {
    src: "/images/newsletter/papo-tech-snct-2025.webp",
    alt: "Três mulheres conversam na gravação do podcast Papo Tech",
    caption: "Gravação do Papo Tech na SNCT 2025",
  },
  current: {
    date: "20 de abril de 2026",
    title: "Hackathon da Transparência",
    headline: "Inovação aberta para transformar",
    url: "https://drive.google.com/file/d/1OCWsPlq29PnnbUXY8yuget40JaaIvYwN/view",
    cover: { src: "/images/newsletter/capa-2026-04-20.webp", width: 662, height: 936, alt: "Capa da edição de 20 de abril de 2026 da Newsletter do Ecossistema Maranhense, com o tema Hackathon da Transparência" },
    highlights: [
      { title: "Hackathon da Transparência", description: "A maratona que leva soluções inovadoras ao Portal da Transparência." },
      { title: "Centelha 3 Maranhão", description: "200 equipes iniciam a jornada de capacitação." },
      { title: "Caravana Maranhão Quilombola", description: "Tecnologia e inovação chegam às comunidades." },
      { title: "Editais e eventos", description: "Prêmio Fapema, estágio no MPT-MA e Prêmio Sebrae Startups." },
    ],
  },
  editions: [
    { year: "2026", date: "31 mar 2026", title: "Demoday PISIM: 67 startups apresentam soluções", topics: "South Summit Brazil · Ações da Fapema para 2026 · 20 anos do Imesc", url: "https://drive.google.com/file/d/190JiO2_ws1mzGXkte9FNzjNxE3FteHUj/view", image: { src: "/images/newsletter/demoday-pisim.webp", alt: "Plateia acompanha apresentação do time do projeto no Demoday PISIM" } },
    { year: "2026", date: "27 fev 2026", title: "Duas novas Estações Tech no Maranhão", topics: "Parceria SECTI e Fapema · Missão ao Porto Maravalley · Deep techs", url: "https://drive.google.com/file/d/1fRyV9SEX2yNL9RrBsJ1IA_awUWeJOuEg/view", image: { src: "/images/newsletter/estacao-tech-fachada.webp", alt: "Fachada de uma Estação Tech" } },
    { year: "2026", date: "06 fev 2026", title: "I Seminário de Gestores das Estações Tech", topics: "Resultado do Centelha III · Startups de Imperatriz · Global Game Jam", url: "https://drive.google.com/file/d/1KbYqinqHaA5OkHmzz_D69NXi_e4KhJPA/view", image: { src: "/images/newsletter/seminario-gestores-estacoes.webp", alt: "Plateia do seminário de gestores das Estações Tech" } },
    { year: "2026", date: "16 jan 2026", title: "O impacto do Inova Maranhão em 2025", topics: "Cronograma do Centelha · Parceria SECTI e Imesc · Hackathon do Mercado", url: "https://drive.google.com/file/d/1JtoRKpyoZqGrOQKdBD3IHAatSRfkYGh2/view", image: { src: "/images/newsletter/reuniao-resultados-2025.webp", alt: "Reunião de apresentação de resultados do Inova Maranhão" } },
    { year: "2025", date: "19 dez 2025", title: "Retrospectiva: 2025 em cortes", topics: "O ano da SECTI · Mensagens das lideranças · Planos para 2026", url: "https://drive.google.com/file/d/19Lmy1LZ-VwfuuzDqztor8bgiFjK2BrfC/view", image: { src: "/images/newsletter/time-eixo-ecossistema-snct.webp", alt: "Time do Eixo Ecossistema no estande da Semana Nacional de Ciência e Tecnologia" } },
    { year: "2025", date: "05 dez 2025", title: "SECTI é finalista no Prêmio SoLuises", topics: "Dados do Mapeamento no ar · AutoClipper premiada · Estação Tech Santa Rita", url: "https://drive.google.com/file/d/1qq3edOtvtZV3LCiXXErYPRlAB6gEAutL/view", image: { src: "/images/newsletter/encontro-governanca-8.webp", alt: "Participantes do 8º Encontro da Governança do ecossistema" } },
    { year: "2025", date: "24 nov 2025", title: "Onde as ideias acontecem: ideathons pelo estado", topics: "Balsas e Imperatriz · Investimento em C&T · Oficina de IA", url: "https://drive.google.com/file/d/1pRhXD1CKVkMyq9sZ2YiTeI-oQ__bID91/view", image: { src: "/images/newsletter/ideathon.webp", alt: "Jovens reunidos em torno de uma mesa durante um ideathon" } },
    { year: "2025", date: "07 nov 2025", title: "Especial Semana Nacional de Ciência e Tecnologia", topics: "Papo Tech ao vivo · Mapeamento 2025 · Ideathon Imperatriz", url: "https://drive.google.com/file/d/11tdFUdQxewtKrrX-ub_qOnexXZ7vsVct/view", image: { src: "/images/newsletter/snct-oficina.webp", alt: "Estudantes em uma oficina na Semana Nacional de Ciência e Tecnologia" } },
    { year: "2025", date: "10 out 2025", title: "A caminho da SNCT 2025", topics: "Lançamento do Centelha · Estação Tech Matinha · Expo Indústria", url: "https://drive.google.com/file/d/19F81XsXmLUyc5CpJSp5VC8PFuVfO4wMk/view", image: { src: "/images/newsletter/estacao-tech-matinha.webp", alt: "Inauguração da Estação Tech de Matinha" } },
    { year: "2025", date: "26 set 2025", title: "Por dentro do Eixo Ecossistema", topics: "Resultado final do PISIM · Encontro de governança · Estação Tech Parnarama", url: "https://drive.google.com/file/d/1iV2tmswB3Qz40GRAHL_FiV7XCOxpKVsD/view", image: { src: "/images/newsletter/encontro-governanca-5.webp", alt: "Participantes do 5º encontro de governança" } },
    { year: "2025", date: "12 set 2025", title: "Governança do ecossistema de São Luís", topics: "SECTI na Expoema · Mobiliza SLZ · Time de líderes", url: "https://drive.google.com/file/d/1_inemoiCLM05eP3LgwbRRM5cTArfkqe4/view", image: { src: "/images/newsletter/governanca-fabrica-inovacao.webp", alt: "Grupo de governança do ecossistema de São Luís reunido na Fábrica de Inovação" } },
    { year: "2025", date: "29 ago 2025", title: "Agosto Lilás e o Marias da Tech", topics: "Faz Teu Nome · Pitches do PISIM · Estação Tech Tamancão", url: "https://drive.google.com/file/d/176KC5gdalbLzilqyPYudIRPmsaLFAQAZ/view", image: { src: "/images/newsletter/marias-da-tech-anapurus.webp", alt: "Turma com certificados em Anapurus" } },
  ] satisfies NewsletterEdition[] as NewsletterEdition[],
};
