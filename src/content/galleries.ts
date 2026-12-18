import type { GalleryCollection, GalleryPhoto } from "./gallery-types";
import { actionPhotos } from "./action-photos";
import { startupsGalleryPhotos } from "./startups";

const educationSource = "/documents/catalogo-secti-eixo-educacao-2023-2026.pdf";
const hubSource = "/documents/acoes-secti-locomotiva-dez-2026.pdf";
const stationsSource = "/documents/acoes-secti-estacoes-tech-dez-2026.pdf";
const hubWebsite = "https://www.inova.ma.gov.br/locomotivahub";
const centelhaSource = "https://www.inova.ma.gov.br/centelha";
const luminusSource = "https://www.inova.ma.gov.br/luminus";

const hubImmersion: GalleryPhoto = { src: "/images/locomotiva/imersao-secti.webp", alt: "Participantes com notebooks durante uma imersão na Locomotiva Hub, com identificação do Eixo IA em um dos computadores", caption: "Imersão do Eixo IA na Locomotiva Hub", sourceLabel: "Acervo SECTI", sourceUrl: `${hubSource}#page=3` };
const hubTraining: GalleryPhoto = { src: "/images/locomotiva/formacao-secti.webp", alt: "Pessoas acompanhando uma apresentação em um encontro de formação na Locomotiva Hub", caption: "Encontro de formação na Locomotiva Hub", sourceLabel: "Acervo SECTI", sourceUrl: `${hubSource}#page=2` };
const hubCoworking: GalleryPhoto = { src: "/images/locomotiva/coworking-secti.webp", alt: "Mesa de coworking com plantas e iluminação azul na Locomotiva Hub", caption: "Coworking da Locomotiva Hub", sourceLabel: "Acervo SECTI", sourceUrl: `${hubSource}#page=1` };
const stationFacade: GalleryPhoto = { src: "/images/estacoes/goncalves-dias-fachada.webp", alt: "Fachada da Estação Tech de Gonçalves Dias, com torre e pintura temática sobre tecnologia", caption: "Estação Tech de Gonçalves Dias", sourceLabel: "Acervo SECTI", sourceUrl: `${stationsSource}#page=1` };
const stationLab: GalleryPhoto = { src: "/images/estacoes/laboratorio-informatica.webp", alt: "Laboratório de informática com mesas, computadores e projetor", caption: "Laboratório de informática", sourceLabel: "Acervo SECTI", sourceUrl: `${stationsSource}#page=1` };
const stationMaker: GalleryPhoto = { src: "/images/estacoes/equipamento-maker.webp", alt: "Serra de bancada para atividades maker, apresentada na estrutura das Estações Tech", caption: "Equipamento para criação e prototipagem", sourceLabel: "Acervo SECTI", sourceUrl: `${stationsSource}#page=1` };
const bequimao: GalleryPhoto = { src: "/images/estacoes/bequimao.webp", alt: "Participantes reunidos no laboratório da Estação Tech de Bequimão em fotografia publicada pela SECTI", caption: "Registro da Estação Tech de Bequimão", sourceLabel: "SECTI · publicação de 07/01/2025", sourceUrl: "https://www.secti.ma.gov.br/noticias/inauguracao-de-nova-estacao-tech-em-bequimao-um-passo-importante-para-o-avanco-da-tecnologia-no-maranhao" };
const pindare: GalleryPhoto = { src: "/images/estacoes/pindare.webp", alt: "Fachada da Estação Tech de Pindaré-Mirim em fotografia publicada sobre a inauguração da unidade", caption: "Estação Tech de Pindaré-Mirim", sourceLabel: "SECTI · publicação de 30/07/2025", sourceUrl: "https://www.secti.ma.gov.br/noticias/pindare-mirim-recebe-estacao-tech-e-amplia-rede-de-inclusao-digital-no-maranhao" };
const passagem: GalleryPhoto = { src: "/images/estacoes/passagem-2.webp", alt: "Estudantes utilizando computadores na Estação Tech de Passagem Franca, em registro publicado pela prefeitura", caption: "Inclusão digital em Passagem Franca", sourceLabel: "Prefeitura de Passagem Franca", sourceUrl: "https://passagemfranca.ma.gov.br/noticias/desenvolvimento/estacao-tech-entra-em-funcionamento-e-leva-inovacao-para-os-alunos-de-passagem-franca" };

export const galleries: Record<string, GalleryCollection> = {
  ecossistema: {
    title: "Conexões e espaços da rede",
    description: "Encontros e ambientes para compartilhar conhecimento e aproximar pessoas da inovação.",
    photos: [
      { src: "/images/ecossistema/papotech-marandu-1.webp", alt: "Convidado sorri durante gravação do Papotech, com painel do Eixo Ecossistema e marca da Marandu ao fundo", caption: "Papotech: Eixo Ecossistema", sourceLabel: "Acervo SECTI", sourceUrl: "/eixos/ecossistema" },
      { src: "/images/ecossistema/papotech-marandu-2.webp", alt: "Dois participantes conversam no estúdio do Papotech, ao lado de painel com os parceiros UEMA e Marandu", caption: "Papotech com a Marandu, Agência UEMA de Inovação", sourceLabel: "Acervo SECTI", sourceUrl: "/eixos/ecossistema" },
      { src: "/images/ecossistema/encontro-arquibancada.webp", alt: "Facilitadora conversa com jovens sentados em uma arquibancada de madeira durante encontro do ecossistema", caption: "Encontro com a comunidade de inovação", sourceLabel: "Acervo SECTI", sourceUrl: "/eixos/ecossistema" },
      { src: "/images/ecossistema/oficina-ideacao.webp", alt: "Facilitadora apresenta atividade de ideação para uma sala cheia de participantes", caption: "Oficina de ideação", sourceLabel: "Acervo SECTI", sourceUrl: "/eixos/ecossistema" },
      hubTraining, hubCoworking,
      { src: "/images/locomotiva/espaco-multiuso.webp", alt: "Espaço multiuso da Locomotiva Hub", caption: "Espaço Multiuso da Locomotiva Hub", sourceLabel: "Inova Maranhão", sourceUrl: hubWebsite },
    ],
  },
  educacao: {
    title: "Educação em imagens",
    description: "Projetos, oficinas e formação que aproximam a tecnologia das escolas.",
    photos: [
      { src: "/images/educacao/inova-galera.webp", alt: "Estudantes e equipe reunidos em uma escola durante o Inova, Galera!", caption: "Inova, Galera!: projetos nas escolas", sourceLabel: "Catálogo SECTI", sourceUrl: `${educationSource}#page=3` },
      { src: "/images/educacao/maratoninha-oficina.webp", alt: "Estudantes montando circuitos e acompanhando um projeto no computador", caption: "Maratoninha Maker: criação de protótipos", sourceLabel: "Catálogo SECTI", sourceUrl: `${educationSource}#page=3` },
      { src: "/images/educacao/estudio-jogos-locomotiva.webp", alt: "Palestrante apresenta um estúdio de jogos maranhense na Locomotiva Hub", caption: "Estúdio de jogos maranhense na Locomotiva Hub", sourceLabel: "Catálogo SECTI 2023–2026", sourceUrl: `${educationSource}#page=1` },
      { src: "/images/educacao/maratoninha-certificados.webp", alt: "Estudantes de uma escola pública exibem certificados da Maratoninha Maker", caption: "Maratoninha Maker: turma certificada", sourceLabel: "Catálogo SECTI 2023–2026", sourceUrl: `${educationSource}#page=7` },
      { src: "/images/educacao/maratoninha-turma.webp", alt: "Estudantes e equipe da Maratoninha Maker reunidos em torno de uma mesa", caption: "Maratoninha Maker: encontro com estudantes", sourceLabel: "Catálogo SECTI 2023–2026", sourceUrl: `${educationSource}#page=7` },
      { src: "/images/educacao/maratoninha-encontro.webp", alt: "Participantes da Maratoninha Maker reunidos para foto em um espaço de inovação", caption: "Maratoninha Maker: turma reunida", sourceLabel: "Catálogo SECTI 2023–2026", sourceUrl: `${educationSource}#page=7` },
      { src: "/images/educacao/maratoninha-acervo.webp", alt: "Dois participantes acompanhando uma atividade da Maratoninha Maker no notebook", caption: "Maratoninha Maker: fotografia de arquivo", sourceLabel: "Acervo SECTI", sourceUrl: `${educationSource}#page=1` },
    ],
  },
  "inteligencia-artificial": {
    title: "Aprendizagem e tecnologia em imagens",
    description: "Imersão do Eixo IA, aprendizagem com tecnologia e espaços da Locomotiva Hub.",
    photos: [hubImmersion,
      hubTraining, hubCoworking],
  },
  universidades: {
    title: "Pesquisa e empreendedorismo em encontro",
    description: "Capacitações, mentorias e encontros do Centelha e do Luminus no Maranhão.",
    photos: [
      { src: "/images/ecossistema/luminus-encontro-1.webp", alt: "Participantes de um encontro do Projeto Luminus reunidos em uma instituição de ensino", caption: "Luminus UEMASUL: encontro de participantes", sourceLabel: "Inova Maranhão · Acervo Luminus", sourceUrl: luminusSource },
      { src: "/images/ecossistema/centelha-capacitacao.webp", alt: "Participantes em uma capacitação da primeira edição do Centelha no Maranhão", caption: "Centelha 1: capacitação", sourceLabel: "Inova Maranhão", sourceUrl: centelhaSource },
      { src: "/images/ecossistema/centelha-mentoria.webp", alt: "Empreendedores reunidos com notebooks em uma mentoria coletiva do Centelha 1", caption: "Centelha 1: mentoria coletiva", sourceLabel: "Inova Maranhão", sourceUrl: centelhaSource },
      { src: "/images/universidades/centelha2-bacabal.webp", alt: "Participantes em uma apresentação do Centelha 2 no IFMA em Bacabal", caption: "Centelha 2: divulgação no IFMA Bacabal", sourceLabel: "Inova Maranhão", sourceUrl: "https://www.inova.ma.gov.br/centelha-2" },
      { src: "/images/universidades/centelha2-undb.webp", alt: "Participantes em auditório da UNDB durante a divulgação do Centelha 2", caption: "Centelha 2: encontro na UNDB", sourceLabel: "Inova Maranhão", sourceUrl: "https://www.inova.ma.gov.br/centelha-2" },
      { src: "/images/universidades/centelha2-acailandia.webp", alt: "Apresentação do Centelha 2 na UEMASUL em Açailândia", caption: "Centelha 2: UEMASUL Açailândia", sourceLabel: "Inova Maranhão", sourceUrl: "https://www.inova.ma.gov.br/centelha-2" },
    ],
  },
  // Eixo Startups: apenas fotos do catálogo do eixo, sem as fotos de ações do DATASECTI.
  startups: {
    title: "Trilhas, PISIM e hackathons",
    description: "Formação, incubação e desafios de inovação que aproximam jovens e empreendedores do mercado.",
    photos: startupsGalleryPhotos,
  },
  social: {
    title: "Inclusão digital em imagens",
    description: "A rede Estação Tech aproxima as comunidades da tecnologia e do conhecimento.",
    photos: [
      ...[
        { src: "/images/social/caravana-equipe.webp", alt: "Equipe da SECTI em frente ao banner da Caravana Maranhão Quilombola", caption: "Caravana Maranhão Quilombola" },
        { src: "/images/social/caravana-ideathon-santa-rita.webp", alt: "Facilitadores conduzem ideathon com estudantes em sala de aula de Santa Rita", caption: "Ideathon da Caravana em Santa Rita" },
        { src: "/images/social/caravana-trancas-santa-rita.webp", alt: "Roda de conversa sobre tranças, identidade e empreendedorismo feminino com estudantes", caption: "Tranças, identidade e empreendedorismo feminino" },
        { src: "/images/social/melhor-idade-uniti.webp", alt: "Turma de idosos reunida com a equipe em frente à UNITI", caption: "Melhor Idade Digital" },
        { src: "/images/social/oficina-ia-turma.webp", alt: "Turma da oficina de inteligência artificial com certificados", caption: "Oficina de inteligência artificial" },
        { src: "/images/social/estacao-tech-impressao-3d.webp", alt: "Estudantes em sala maker de Estação Tech com impressoras 3D", caption: "Sala maker de uma Estação Tech" },
      ].map((photo) => ({ ...photo, sourceLabel: "Catálogo SECTI 2023–2026", sourceUrl: photo.src })),
      stationFacade, stationLab, bequimao, passagem,
    ],
  },
  "locomotiva-hub": {
    title: "Vivências e espaços da Locomotiva",
    description: "Formação, colaboração e estrutura para transformar ideias em projetos.",
    photos: [hubImmersion, hubTraining, hubCoworking,
      { src: "/images/locomotiva/espaco-multiuso.webp", alt: "Sala multiuso da Locomotiva Hub com assentos e área de convivência", caption: "Espaço Multiuso", sourceLabel: "Inova Maranhão", sourceUrl: hubWebsite },
      { src: "/images/locomotiva/mesa-circle.webp", alt: "Mesa circular de coworking na Locomotiva Hub", caption: "Mesa Circle", sourceLabel: "Inova Maranhão", sourceUrl: hubWebsite },
      { src: "/images/locomotiva/mesa-square.webp", alt: "Mesa quadrada de coworking na Locomotiva Hub", caption: "Mesa Square", sourceLabel: "Inova Maranhão", sourceUrl: hubWebsite },
      { src: "/images/locomotiva/impressao-3d.webp", alt: "Impressoras 3D na estrutura maker da Locomotiva Hub", caption: "Sala de impressão 3D", sourceLabel: "Inova Maranhão", sourceUrl: hubWebsite },
      { src: "/images/locomotiva/laboratorio-maker.webp", alt: "Bancada com ferramentas e equipamentos no laboratório maker da Locomotiva Hub", caption: "Laboratório Maker", sourceLabel: "Inova Maranhão", sourceUrl: hubWebsite },
    ],
  },
  "parque-tecnologico": {
    title: "Pesquisa e ambientes da rede",
    description: "Registros de pesquisa e de espaços da Locomotiva Hub, integrada ao Parque Tecnológico Renato Archer.",
    photos: [
      { src: "/images/environments/parque-tecnologico.jpg", alt: "Pesquisador utilizando um microscópio em laboratório, em fotografia publicada pela FAPEMA", caption: "Pesquisa científica em registro da FAPEMA", sourceLabel: "FAPEMA", sourceUrl: "https://www.fapema.br/maranhao-conquista-r-14-milhoes-em-edital-da-finep-para-estruturar-parque-tecnologico-renato-archer/" },
      hubCoworking,
      { src: "/images/locomotiva/laboratorio-maker.webp", alt: "Ferramentas e equipamentos da área maker da Locomotiva Hub", caption: "Locomotiva Hub: laboratório maker", sourceLabel: "Inova Maranhão", sourceUrl: hubWebsite },
    ],
  },
  "estacoes-tech": {
    title: "Estações Tech pelo Maranhão",
    description: "Conheça os espaços e as atividades das Estações Tech em diferentes municípios.",
    photos: [
      ...[
        { src: "/images/estacoes/oficina-circuitos.webp", alt: "Estudantes montando um circuito com LEDs e placa de prototipagem ao lado de um notebook", caption: "Aprendizagem prática com circuitos e programação" },
        { src: "/images/estacoes/aula-informatica.webp", alt: "Alunos utilizando computadores em uma aula na Estação Tech", caption: "Formação em tecnologia nas Estações Tech" },
        { src: "/images/estacoes/laboratorio-robotica.webp", alt: "Entrada do laboratório de robótica com robôs sobre uma mesa ao fundo", caption: "Laboratório de robótica" },
        { src: "/images/estacoes/fachada-acesso.webp", alt: "Fachada azul e branca de uma Estação Tech, com acesso à unidade e identificação do programa", caption: "Espaços que aproximam a tecnologia da comunidade" },
        { src: "/images/estacoes/laboratorio-mesas-circulares.webp", alt: "Laboratório de informática com computadores em mesas curvas e paredes verdes e azuis", caption: "Estrutura para inclusão digital e aprendizagem" },
        { src: "/images/estacoes/formacao-estudantes.webp", alt: "Turma de estudantes acompanhando uma instrutora no laboratório de informática da Estação Tech", caption: "Conhecimento e troca em sala de aula" },
        { src: "/images/estacoes/sala-informatica.webp", alt: "Sala de informática equipada com computadores em fileiras, projetor e climatização", caption: "Laboratório preparado para novas turmas" },
        { src: "/images/estacoes/espaco-informatica-maker.webp", alt: "Laboratório da Estação Tech com computadores, televisão e equipamentos de prototipagem", caption: "Informática e criação no mesmo espaço" },
        { src: "/images/estacoes/fachada-torre.webp", alt: "Fachada da Estação Tech com torre ilustrada, varanda e entrada com rampa", caption: "Tecnologia presente nos espaços da comunidade" },
      ].map((photo) => ({ ...photo, sourceLabel: "Acervo fornecido pela equipe", sourceUrl: photo.src })),
      stationFacade, stationLab, stationMaker, bequimao, pindare,
      { src: "/images/environments/estacoes-tech.jpg", alt: "Participantes na entrega da Estação Tech de São Benedito do Rio Preto", caption: "Entrega da unidade de São Benedito do Rio Preto", sourceLabel: "Prefeitura de São Benedito do Rio Preto", sourceUrl: "https://www.saobeneditodoriopreto.ma.gov.br/noticias/governo-do-estado-entrega-estacao-tech-em-sao-benedito-do-rio-preto" },
      passagem,
    ],
  },
};

const actionGalleryCopy: Record<string, { title: string; description: string }> = {
  educacao: { title: "Educação em imagens", description: "Programação, robótica, impressão 3D e formação de educadores nas ações do eixo." },
  universidades: { title: "Pesquisa, formação e empreendedorismo", description: "Imersões, mentorias e encontros do Luminus e do Centelha conectam pessoas e instituições." },
  social: { title: "Tecnologia junto às comunidades", description: "Inclusão digital, formação e participação nas Estações Tech e nas caravanas quilombolas." },
  "regiao-tocantina": { title: "Região Tocantina em imagens", description: "Formação, encontros e desafios de inovação em Imperatriz e na região." },
};

for (const [axisId, photos] of Object.entries(actionPhotos)) {
  const archived = galleries[axisId];
  const preserveArchive = ["educacao", "universidades", "social"].includes(axisId);
  galleries[axisId] = {
    ...actionGalleryCopy[axisId],
    photos: [...photos, ...(preserveArchive ? archived?.photos ?? [] : [])],
  };
}
