// Fontes: páginas oficiais do Inova Maranhão, consultadas em 17/12/2026.
// Os totais e percentuais são recortes publicados pelo MAPI, sem extrapolações.
export const ecosystemSources = {
  about: "https://www.inova.ma.gov.br/c%C3%B3pia-ecossistema",
  mapping: "https://www.inova.ma.gov.br/mapeamentoecossistemasecti",
  register: "https://www.inova.ma.gov.br/mapeamento",
  startups: "https://www.inova.ma.gov.br/cadastresuastartups",
  communities: "https://www.inova.ma.gov.br/comunidades",
  mentors: "https://www.inova.ma.gov.br/mentores",
  mentorDirectory: "https://www.inova.ma.gov.br/mentoresmapeados",
};

export const ecosystemMetrics = [
  { value: 355, label: "Agentes mapeados", detail: "Pessoas e organizações na rede" },
  { value: 118, label: "Startups", detail: "Empreendedorismo e novas soluções" },
  { value: 46, label: "Mentores", detail: "Conhecimento que se compartilha" },
  { value: 25, label: "Empreendedores digitais", detail: "Negócios com presença digital" },
];

export const ecosystemProfiles = [
  { id: "startups", label: "Startups", title: "Ideias que viram novos negócios", description: "Descubra o perfil das startups no levantamento e encontre o caminho para incluir a sua.", value: "118", unit: "startups mapeadas", href: ecosystemSources.startups, action: "Cadastre sua startup", highlights: [
    { value: "74%", label: "possuem CNPJ" },
    { value: "55,88%", label: "têm menos de 1 ano" },
    { value: "38,24%", label: "estão em validação" },
  ] },
  { id: "comunidades", label: "Comunidades", title: "Gente que faz a rede acontecer", description: "Encontre grupos, acompanhe suas iniciativas e aproxime sua comunidade de novas conexões.", value: null, unit: "Comunidades em conexão", href: ecosystemSources.communities, action: "Cadastre sua comunidade", highlights: [] },
  { id: "mentores", label: "Mentores", title: "Experiência para ir mais longe", description: "Acesse a rede de mentores ou compartilhe sua experiência com quem está começando.", value: "46", unit: "mentores mapeados", href: ecosystemSources.mentors, action: "Quero ser mentor", highlights: [] },
  { id: "espacos", label: "Espaços de conexão", title: "Lugares para encontrar o próximo passo", description: "Conheça ambientes apresentados pelo MAPI e encontre oportunidades de troca, aprendizado e colaboração.", value: null, unit: "Ambientes de inovação", href: ecosystemSources.register, action: "Cadastre seu espaço", highlights: [] },
  { id: "digitais", label: "Empreendedores digitais", title: "Talentos que empreendem no digital", description: "Dê visibilidade ao seu negócio e faça parte das conexões do ecossistema.", value: "25", unit: "empreendedores mapeados", href: ecosystemSources.register, action: "Cadastre seu negócio", highlights: [] },
] as const;

export type EcosystemProfileId = typeof ecosystemProfiles[number]["id"];

export const startupRegions = [
  { id: "norte", name: "Norte", value: 64.71, longitude: -44.8, latitude: -2.7 },
  { id: "leste", name: "Leste", value: 13.24, longitude: -43.2, latitude: -5.1 },
  { id: "sul", name: "Sul", value: 8.82, longitude: -46, latitude: -8.2 },
  { id: "tocantina", name: "Região Tocantina", value: 8.82, longitude: -47.3, latitude: -5.8 },
  { id: "centro", name: "Centro", value: 4.41, longitude: -45.1, latitude: -5.1 },
] as const;

export const ecosystemConnections = [
  { name: "SoLuises", type: "comunidades", href: "https://www.instagram.com/soluises.ma/", action: "Conheça a comunidade" },
  { name: "ServiceNow", type: "comunidades", href: "https://www.instagram.com/servicenow_community.ma/", action: "Conheça a comunidade" },
  { name: "Cocais Valley", type: "comunidades", href: "https://www.instagram.com/cocaisvalley/", action: "Conheça a comunidade" },
  { name: "Amagames", type: "comunidades", href: "https://www.instagram.com/amagamesbr/", action: "Conheça a comunidade" },
  { name: "Global Shapers SLZ", type: "comunidades", href: "https://www.instagram.com/globalshaperssaoluis/", action: "Conheça a comunidade" },
  { name: "Baites", type: "comunidades", href: "https://www.instagram.com/baites_ufma/", action: "Conheça a comunidade" },
  { name: "Geração de Marte", type: "comunidades", href: "https://www.instagram.com/_geracaodemarte/", action: "Conheça a comunidade" },
  { name: "Locomotiva Hub", type: "espacos", href: "/locomotiva-hub/", action: "Explore o espaço" },
  { name: "Casarão Tech", type: "espacos", href: ecosystemSources.mapping, action: "Veja no MAPI" },
  { name: "Agência Marandu", type: "espacos", href: ecosystemSources.mapping, action: "Veja no MAPI" },
  { name: "Casarão SESI", type: "espacos", href: ecosystemSources.mapping, action: "Veja no MAPI" },
  { name: "EGMA", type: "espacos", href: ecosystemSources.mapping, action: "Veja no MAPI" },
  { name: "IESTI", type: "espacos", href: ecosystemSources.mapping, action: "Veja no MAPI" },
  { name: "EqtLab", type: "espacos", href: ecosystemSources.mapping, action: "Veja no MAPI" },
] as const;

export const ecosystemPrograms = [
  { title: "Mapeamento do Ecossistema", tag: "Conhecer", description: "O levantamento revela perfis e necessidades de quem inova, ajudando a orientar conexões e iniciativas no estado.", href: "#mapeamento-ecossistema", action: "Explore o mapeamento" },
  { title: "Programa CONECTA", tag: "Aproximar", description: "Mentores e comunidades se encontram para apoiar o desenvolvimento de iniciativas empreendedoras no Maranhão.", href: "https://www.inova.ma.gov.br/programa-conecta", action: "Conheça o programa" },
  { title: "Inova Talks", tag: "Compartilhar", description: "Encontros aproximam universidade, setor público, mercado e sociedade para conversar sobre temas da atualidade.", href: "https://www.inova.ma.gov.br/inova-talks", action: "Conheça os encontros" },
  { title: "Ciência e gestão em diálogo", tag: "Conversar", description: "Papo de Cientista aproxima a pesquisa das pessoas. Gov Talks abre espaço para debater inovação na gestão pública.", href: ecosystemSources.about, action: "Veja as iniciativas do eixo" },
];
