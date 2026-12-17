import type { GalleryCollection } from "./gallery-types";

// Catálogo fornecido + notícias oficiais. Conferência e diferenças entre
// programação anunciada e realização em verification/snct/source-notes.md.
export const snct = {
  totals2025: { partners: 23, days: 4, fundingMillions: 10.5, calls: 3 },
  editions: [
    {
      year: "2023",
      edition: "20ª edição",
      title: "Ciências básicas para o desenvolvimento sustentável",
      date: "16 a 20 de outubro",
      city: "Imperatriz",
      venue: "Centro de Convenções de Imperatriz",
      description: "Matemática, física, química e biologia se aproximaram dos desafios do desenvolvimento sustentável. Escolas, universidades e pesquisadores compartilharam projetos e experiências com o público da Região Tocantina.",
      themes: ["Ciências básicas", "Sustentabilidade", "Projetos estudantis"],
      status: "Realizada",
    },
    {
      year: "2024",
      edition: "21ª edição",
      title: "Biomas do Brasil: diversidade, saberes e tecnologias sociais",
      date: "15 a 17 de outubro",
      city: "São Luís",
      venue: "Convento das Mercês · Desterro",
      description: "Os biomas brasileiros e os saberes locais orientaram exposições, oficinas e debates no Centro Histórico. Projetos ambientais e de diferentes áreas da pesquisa aproximaram a ciência da sociedade.",
      themes: ["Biodiversidade", "Saberes locais", "Tecnologias sociais"],
      status: "Realizada",
    },
    {
      year: "2025",
      edition: "22ª edição",
      title: "Planeta Água",
      date: "21 a 24 de outubro",
      city: "São Luís",
      venue: "Centro de Convenções da UFMA",
      description: "A cultura oceânica e as mudanças climáticas conectaram oficinas, mostras e projetos das escolas. Pela primeira vez, a UFMA sediou a edição estadual, com experiências em robótica, impressão 3D, pesquisa e inovação.",
      themes: ["Cultura oceânica", "Mudanças climáticas", "Formação científica"],
      status: "Realizada",
    },
  ],
  activities: [
    { id: "maker", title: "Oficinas e cultura maker", description: "Robótica, impressão 3D e informática aproximam o público da criação e da experimentação." },
    { id: "research", title: "Mostras científicas", description: "Escolas e instituições de pesquisa apresentam projetos e conversam com a comunidade sobre suas descobertas." },
    { id: "dialogue", title: "Encontros e debates", description: "Palestras e atividades de divulgação científica conectam conhecimento, território e desafios do cotidiano." },
    { id: "school", title: "Protagonismo estudantil", description: "Estudantes compartilham experimentos e encontram novos caminhos de aprendizagem nas ciências e na tecnologia." },
  ],
  funding: [
    { value: "R$ 7 milhões", title: "Inovação tecnológica", description: "Projetos tecnológicos inovadores." },
    { value: "R$ 2 milhões", title: "Estrutura para pesquisar", description: "Infraestrutura de pesquisa." },
    { value: "R$ 1,5 milhão", title: "Memória e cultura", description: "Preservação de acervos culturais." },
  ],
  highlights: [
    { title: "Meninas na Ciência", description: "Lançado na SNCT 2025, o projeto da UFMA incentiva meninas a se reconhecerem como futuras pesquisadoras nas ciências exatas e tecnológicas.", image: "/images/snct/meninas-ciencia-2025.webp", alt: "Entrega simbólica de jaleco a uma participante do projeto Meninas na Ciência na SNCT 2025" },
    { title: "Pesquisa que vira solução", description: "A startup Bioenerg_ER apresentou uma tecnologia que reaproveita resíduos de pequenas propriedades rurais para gerar energia e apoiar o desenvolvimento sustentável.", image: "/images/snct/bioenerg-2025.webp", alt: "Pesquisadoras apresentam o projeto Bioenerg_ER em estande da SNCT 2025" },
  ],
} as const;

const ufma2025 = "https://portalpadrao.ufma.br/site/noticias/ufma-sedia-pela-primeira-vez-a-semana-nacional-de-ciencia-e-tecnologia-e-apresenta-producao-cientifica-da-universidade";
const ufma2024 = "https://portalpadrao.ufma.br/ageufma/noticias/noticias-gerais/ufma-encerra-participacao-na-21a-semana-nacional-de-ciencia-e-tecnologia-com-chave-de-ouro";
const archive = "https://www.inova.ma.gov.br/snctmaranhao2026";

export const snctGallery: GalleryCollection = {
  title: "A ciência acontece com as pessoas",
  description: "Projetos, encontros e experiências nas edições da SNCT no Maranhão.",
  photos: [
    { src: "/images/snct/mostra-ufma-2025.webp", alt: "Visitantes conhecem pesquisas e projetos no estande da UFMA durante a SNCT 2025", caption: "Mostra de pesquisas · São Luís, 2025", sourceLabel: "Ingrid Trindade / Dcom UFMA", sourceUrl: ufma2025 },
    { src: "/images/snct/meninas-ciencia-2025.webp", alt: "Entrega simbólica de jaleco durante o lançamento de Meninas na Ciência", caption: "Meninas na Ciência · 2025", sourceLabel: "Sarah Dantas / Dcom UFMA", sourceUrl: ufma2025 },
    { src: "/images/snct/bioenerg-2025.webp", alt: "Pesquisadoras da Bioenerg_ER apresentam projeto de energia sustentável", caption: "Bioenerg_ER: inovação e sustentabilidade · 2025", sourceLabel: "Ingrid Trindade / Dcom UFMA", sourceUrl: ufma2025 },
    { src: "/images/snct/mostra-escolar-2024.webp", alt: "Estudantes e equipe reunidos na 21ª SNCT, com certificado de projeto escolar", caption: "Protagonismo nas escolas · 2024", sourceLabel: "Catálogo SECTI", sourceUrl: "/documents/catalogo-secti-snct-2023-2026.pdf#page=1" },
    { src: "/images/snct/pesquisa-2024.webp", alt: "Participantes reunidos no estande de divulgação de pesquisas durante a SNCT 2024", caption: "Pesquisa e troca de experiências · 2024", sourceLabel: "AGEUFMA", sourceUrl: ufma2024 },
    { src: "/images/snct/experimentos-2024.webp", alt: "Equipe apresenta experimentos e materiais de laboratório em estande da SNCT 2024", caption: "Experimentos e descobertas · 2024", sourceLabel: "AGEUFMA", sourceUrl: ufma2024 },
    { src: "/images/snct/encontro-formacao.webp", alt: "Participantes acompanham uma apresentação em um espaço de formação da SNCT", caption: "Encontros de formação na SNCT", sourceLabel: "Inova Maranhão", sourceUrl: archive },
    { src: "/images/snct/ciencia-cultura.webp", alt: "Apresentação musical com voz e violão durante atividade da SNCT", caption: "Ciência e cultura em encontro", sourceLabel: "Inova Maranhão", sourceUrl: archive },
    { src: "/images/snct/estudantes.webp", alt: "Três estudantes reunidas em uma atividade da SNCT", caption: "Novas gerações na ciência", sourceLabel: "Inova Maranhão", sourceUrl: archive },
  ],
};
