// Fonte: AÇÕES SECTI - Dez 2026.pdf, slides 1–4.
// Os períodos e os marcos abaixo mantêm a organização do slide 4.
export const parqueTecnologico = {
  sourceUrl: "/documents/acoes-secti-dez-2026.pdf",
  periods: [
    {
      year: "2022",
      title: "O início de uma nova trajetória",
      events: [
        "PTRA criado pelo decreto 37.958, de 18 de outubro de 2022.",
        "R$ 1 Mi. investidos em 26 novas Startups",
        "100 pessoas qualificadas em TI (Trilhas)",
      ],
    },
    {
      year: "2023",
      title: "Novos espaços, mais conexões",
      events: [
        "Inauguração da Agência MARANDU",
        "Inauguração EQT Lab (Centro de P&D da Equatorial)",
        "Inauguração do Casarão SESI",
        "500 pessoas qualificadas em TI (Trilhas)",
      ],
    },
    {
      year: "2024",
      title: "Qualificação e novos caminhos",
      events: [
        "500 pessoas qualificadas em TI (Trilhas)",
        "Submissão do PTRA ao edital Finep",
      ],
    },
    {
      year: "2025",
      title: "Fomento e reconhecimento",
      events: [
        "R$ 1.5 Mi. investidos em 22 novas Startups",
        "Aprovação do PTRA no edital Finep",
      ],
    },
    {
      year: "2026.1",
      title: "Parceria firmada, novas perspectivas",
      events: [
        "Convênio do PTRA e Finep - assinado.",
        "Recebimento da 1ª parcela do convênio",
        "1.200 pessoas selecionadas no Programa Trilhas",
        "R$ 3 Mi serão investidos em 30 novas Startups",
      ],
    },
    {
      year: "2026.2",
      title: "Execução do Convênio FINEP",
      events: [
        "Realização do curso de Gestão de Ambientes de Inovação - ANPROTEC.",
        "Contratação da consultoria da Governança",
        "Início do projeto executivo de reforma do Locomotiva Hub.",
      ],
    },
  ],
  funding: {
    total: "R$ 14.994.206,21",
    finep: "R$ 13.494.206,81",
    state: "R$ 1.499.999,40",
    finepShare: 90,
  },
  priorities: [
    {
      title: "Infraestrutura",
      description:
        "Requalificação urbana e revitalização do Centro Histórico, ativação do Casarão Tech, Locomotiva Hub e Polo Tecnológico.",
    },
    {
      title: "Governança",
      description: "Estruturação da gestão público-privada.",
    },
    {
      title: "Empreendedorismo",
      description:
        "Fomento à inovação aberta, suporte a startups e qualificação de mão de obra de alto nível.",
    },
  ],
  goals: [
    {
      value: "05",
      title: "Grandes empresas",
      description:
        "Atração de empresas âncoras com foco em TI, Biotecnologia e Aeroespacial.",
    },
    {
      value: "2.500",
      title: "Novos profissionais",
      description:
        "Inserção de profissionais no mercado de tecnologia da informação e comunicação (TIC).",
    },
    {
      value: "450",
      title: "Startups",
      description:
        "Incubação e aceleração para fortalecer o ambiente de negócios.",
    },
    {
      value: "15",
      title: "Casarões históricos",
      description: "Restaurados e em uso tecnológico no Centro Histórico.",
    },
  ],
  partners: [
    "EQT Lab",
    "SESI",
    "UFMA",
    "UEMA",
    "Locomotiva Hub",
    "Agência MARANDU",
    "IFMA",
    "Casarão Tech",
  ],
} as const;

// Composição e endereços do Parque Tecnológico Renato Archer.
export const parkEnvironments = [
  {
    id: "locomotiva-hub",
    name: "Locomotiva Hub",
    description: "Coworking, formação e encontros para conectar pessoas à tecnologia e ao empreendedorismo.",
    href: "/locomotiva-hub",
    address: "Parque 15 de Novembro, 253 · Centro",
    image: "/images/environments/locomotiva-hub.jpg",
    alt: "Ambiente de coworking da Locomotiva Hub",
  },
  {
    id: "casarao-tech",
    name: "Casarão Tech Renato Archer",
    description: "Hub público de inovação com laboratórios maker e kids, coworking e apoio a empreendedores.",
    href: "/casarao-tech",
    address: "Rua da Estrela · Centro",
    image: "/images/casarao-tech/identidade.webp",
    alt: "Painéis institucionais no interior do Casarão Tech Renato Archer",
  },
] as const;

export const parkResidents = [
  { name: "Agência Marandu", logo: "/brand/park-residents/marandu.png", address: "Largo do Carmo, 432 · Centro" },
  { name: "Escola de Governo do Maranhão", logo: "/brand/park-residents/egma.png", address: "Rua da Estrela, 540 · Centro" },
  { name: "Instituto de Estudos Sociais e Terapias Integrativas", logo: "/brand/park-residents/iesti.png", address: "Rua da Palma, 322 · Centro" },
  { name: "EQT Lab", logo: "/brand/park-residents/eqt-lab.png", address: "Rua do Giz, 139 · Centro" },
  { name: "Casarão SESI", logo: "/brand/park-residents/casarao-sesi.png", address: "Praça João Lisboa, 328 · Centro" },
] as const;
