import type { GalleryCollection } from "./gallery-types";

export const casaraoTech = {
  name: "Casarão Tech Renato Archer",
  sources: {
    secti: "https://secti.ma.gov.br/programas-ou-campanhas/casarao-tech-renato-archer",
    fsadu: "https://fsadu.org.br/noticias/acontece-na-fsadu/casarao-tech-aceleracao-de-projetos-digitais/",
    onu: "https://sdgs.un.org/partnerships/casarao-tech-renato-archer-public-innovation-hub-connected-sdg-3-4-and-17",
  },
  description: "Hub público de inovação que conecta empreendedores, startups e talentos no Centro Histórico de São Luís.",
  cover: { src: "/images/casarao-tech/identidade.webp", alt: "Painéis institucionais do Casarão Tech Renato Archer em seu interior" },
  about: [
    "Inaugurado em 19 de janeiro de 2018, o Casarão Tech é o primeiro hub público de inovação do Maranhão. Parte do Inova Maranhão, conecta empreendedores, empresas e talentos no Centro Histórico de São Luís.",
    "Seu nome homenageia o maranhense Renato Archer, primeiro ministro da Ciência e Tecnologia do Brasil.",
  ],
  spaces: [
    { id: "maker", category: "Criar e experimentar", title: "Laboratório maker", image: "/images/casarao-tech/laboratorio-maker.webp", alt: "Laboratório maker do Casarão Tech com bancadas, impressoras 3D e parede com a frase Build the future", description: "Laboratórios maker e kids aproximam a criação de protótipos e o aprendizado de novas tecnologias." },
    { id: "coworking", category: "Trabalhar e conectar", title: "Coworking e salas", image: "/images/casarao-tech/coworking.webp", alt: "Sala de coworking com mesas compartilhadas e cadeiras azuis no Casarão Tech", description: "Coworking, auditório e salas de reunião e treinamento oferecem espaços para colaboração e troca de conhecimento." },
    { id: "impressao-3d", category: "Prototipar", title: "Impressão 3D", image: "/images/casarao-tech/impressoras-3d.webp", alt: "Impressoras 3D dispostas sobre a bancada do laboratório maker", description: "Impressoras 3D transformam ideias em peças e protótipos para testar soluções na prática." },
    { id: "corte-laser", category: "Fabricação digital", title: "Corte a laser", image: "/images/casarao-tech/corte-laser.webp", alt: "Máquina de corte a laser no laboratório maker do Casarão Tech", description: "Equipamento de corte e gravação a laser para produzir peças, protótipos e projetos em diferentes materiais." },
  ],
};

export const casaraoGallery: GalleryCollection = {
  title: "Por dentro do Casarão Tech",
  description: "Espaços e equipamentos em registros publicados pela SECTI e pela Fundação Sousândrade.",
  photos: [
    { src: "/images/casarao-tech/coworking.webp", alt: "Sala de coworking com mesas compartilhadas e cadeiras azuis no Casarão Tech", caption: "Espaço de coworking", sourceLabel: "Fundação Sousândrade · Acervo de 2018", sourceUrl: casaraoTech.sources.fsadu },
    { src: "/images/casarao-tech/corte-laser.webp", alt: "Máquina de corte a laser no laboratório maker do Casarão Tech", caption: "Equipamento de corte a laser", sourceLabel: "SECTI · Acervo Casarão Tech", sourceUrl: casaraoTech.sources.secti },
    { src: "/images/casarao-tech/impressoras-3d.webp", alt: "Impressoras 3D dispostas sobre a bancada do laboratório maker", caption: "Impressão 3D e experimentação", sourceLabel: "SECTI · Acervo Casarão Tech", sourceUrl: casaraoTech.sources.secti },
    { ...casaraoTech.cover, caption: "Identidade e história do Casarão", sourceLabel: "SECTI · Acervo Casarão Tech", sourceUrl: casaraoTech.sources.secti },
  ],
};
