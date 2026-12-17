import Image from "next/image";
import { ArrowDown, ArrowUpRight, Network, Plus } from "lucide-react";
import { ecosystemMetrics, ecosystemPrograms, ecosystemSources } from "@/content/ecossistema";
import data from "@/content/datasecti.json";
import { getActionPhotos } from "@/content/action-photos";
import { getAxisBrand } from "@/content/brands";
import { galleries } from "@/content/galleries";
import { AxisActivityBreakdown } from "./axis-activity-breakdown";
import { EcosystemConnections, EcosystemMapping } from "./ecosystem-mapping";
import { Footer } from "./footer";
import { Header } from "./header";
import { OfficialMark } from "./official-mark";
import { PhotoGallery } from "./photo-gallery";
import { SectionLabel } from "./ui";
import "@/styles/ecosystem.css";

const photo = getActionPhotos("ecossistema")[0];
const brand = getAxisBrand("ecossistema")!;
const stats = data.axes.ecossistema;

export function EcosystemPage() {
  return <><Header /><main id="conteudo" tabIndex={-1} className="eco-page">
    <section className="eco-hero" aria-labelledby="page-title"><div className="container eco-hero-grid">
      <div className="eco-hero-copy"><div className="eco-hero-top"><SectionLabel>EIXO ECOSSISTEMA · INOVA MARANHÃO</SectionLabel><OfficialMark asset={brand.icon} decorative className="eco-brand" /></div><h1 id="page-title"><span className="sr-only">Ecossistema: </span>A inovação acontece<br />quando a gente<br /><span>se conecta.</span></h1><p>Uma rede que aproxima pessoas, comunidades, negócios e instituições para fazer a inovação chegar mais longe no Maranhão.</p><div className="eco-hero-actions"><a className="button button-yellow" href="#mapeamento-ecossistema">Explore o mapeamento<ArrowDown size={18} aria-hidden="true" /></a><a className="text-link" href="#participe-ecossistema">Faça parte da rede<ArrowUpRight size={17} aria-hidden="true" /></a></div></div>
      <div className="eco-hero-visual"><figure><Image src={photo.src} alt={photo.alt} style={{ objectPosition: photo.position }} fill preload sizes="(max-width: 760px) calc(100vw - 40px), 600px" /><figcaption>{photo.caption}</figcaption></figure><div className="eco-hero-stamp"><Network size={24} aria-hidden="true" /><p><strong>Conexões que<br />movem o Maranhão</strong><span>Conhecer. Aproximar. Colaborar.</span></p></div></div>
    </div></section>

    <nav className="eco-section-nav" aria-label="Nesta página"><div className="container"><span>NESTA PÁGINA</span><a href="#mapeamento-ecossistema">Mapeamento</a><a href="#conexoes-ecossistema">Conexões</a><a href="#iniciativas-ecossistema">Iniciativas</a><a href="#resultados-ecossistema">Resultados</a><a href="#participe-ecossistema">Participe<Plus size={14} aria-hidden="true" /></a></div></nav>

    <section className="eco-mapping eco-section" id="mapeamento-ecossistema" aria-labelledby="eco-mapping-title"><div className="container">
      <div className="eco-section-heading"><div><SectionLabel>MAPI · MAPEAMENTO DO ECOSSISTEMA</SectionLabel><h2 id="eco-mapping-title">Conhecer a rede.<br /><span>Ampliar as possibilidades.</span></h2></div><p>Quem está construindo o futuro do Maranhão? Explore o panorama do ecossistema e descubra onde as conexões começam.</p></div>
      <dl className="eco-metrics">{ecosystemMetrics.map((item, index) => <div key={item.label} className={index === 0 ? "eco-metric-featured" : undefined}><dt>{item.label}</dt><dd>{item.value.toLocaleString("pt-BR")}</dd><span>{item.detail}</span></div>)}</dl>
      <div className="eco-source-line"><span>Panorama publicado pelo MAPI · Consulta em 17/12/2026</span><a href={ecosystemSources.mapping} target="_blank" rel="noopener noreferrer">Consulte a fonte<ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></a></div>
      <div className="eco-explorer-heading"><h3>Encontre seu lugar no ecossistema</h3><p>Escolha um perfil para conhecer os dados e participar.</p></div>
      <EcosystemMapping />
    </div></section>

    <section className="eco-connections eco-section" id="conexoes-ecossistema" aria-labelledby="eco-connections-title"><div className="container"><div className="eco-section-heading"><div><SectionLabel>PESSOAS, COMUNIDADES E LUGARES</SectionLabel><h2 id="eco-connections-title">Sua próxima conexão<br />pode estar aqui.</h2></div><p>Uma seleção de comunidades e espaços apresentados no MAPI. Busque pelo nome ou escolha o que deseja explorar.</p></div><EcosystemConnections /></div></section>

    <section className="eco-programs eco-section" id="iniciativas-ecossistema" aria-labelledby="eco-programs-title"><div className="container"><div className="eco-section-heading"><div><SectionLabel>COMO A REDE SE FORTALECE</SectionLabel><h2 id="eco-programs-title">Encontros que abrem caminhos.</h2></div><p>Dados, conversas e mentorias aproximam quem pesquisa, empreende e transforma o estado.</p></div><div className="eco-program-grid">{ecosystemPrograms.map((program, index) => <article key={program.title}><div className="eco-program-top"><span>{String(index + 1).padStart(2, "0")}</span><span className="small-label">{program.tag}</span></div><h3>{program.title}</h3><p>{program.description}</p><a className="text-link" href={program.href} target={program.href.startsWith("https:") ? "_blank" : undefined} rel={program.href.startsWith("https:") ? "noopener noreferrer" : undefined}>{program.action}<ArrowUpRight size={16} aria-hidden="true" />{program.href.startsWith("https:") && <span className="sr-only"> (abre em nova aba)</span>}</a></article>)}</div></div></section>

    <section className="data-axis-results eco-results" id="resultados-ecossistema" aria-labelledby="eco-results-title"><div className="container"><SectionLabel>RESULTADOS DO EIXO · {data.period}</SectionLabel><h2 id="eco-results-title">Conexões com impacto</h2><p>O balanço das ações do Eixo Ecossistema no período.</p><dl>{[{ label: "Ações realizadas", value: stats.actions }, { label: "Participações registradas", value: stats.directImpacts }, { label: "Municípios no Maranhão", value: stats.municipalities }].map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value.toLocaleString("pt-BR")}</dd></div>)}</dl></div></section>
    <AxisActivityBreakdown axisId="ecossistema" includeAnnual />

    <section className="eco-join" id="participe-ecossistema" aria-labelledby="eco-join-title"><div className="container eco-join-grid"><div><SectionLabel light>O PRÓXIMO PONTO DESSA REDE É VOCÊ</SectionLabel><h2 id="eco-join-title">Coloque sua iniciativa<br />no mapa.</h2><p>Conte o que você faz e ajude a ampliar as conexões do Maranhão. O formulário oficial reúne diferentes perfis do ecossistema.</p><a className="button button-yellow" href={ecosystemSources.register} target="_blank" rel="noopener noreferrer">Participar do mapeamento<ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></a></div><div className="eco-join-options"><a href={ecosystemSources.startups} target="_blank" rel="noopener noreferrer">Tenho uma startup<ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></a><a href={ecosystemSources.communities} target="_blank" rel="noopener noreferrer">Represento uma comunidade<ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></a><a href={ecosystemSources.mentors} target="_blank" rel="noopener noreferrer">Quero ser mentor<ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></a><a href={ecosystemSources.register} target="_blank" rel="noopener noreferrer">Tenho outro perfil ou um espaço<ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></a></div></div></section>

    <PhotoGallery gallery={galleries.ecossistema} id="galeria-ecossistema" />
    <div className="container eco-page-sources"><span>Conheça também:</span><a href={ecosystemSources.about} target="_blank" rel="noopener noreferrer">Sobre o Eixo Ecossistema<ArrowUpRight size={14} aria-hidden="true" /></a><a href={ecosystemSources.mapping} target="_blank" rel="noopener noreferrer">Mapeamento Inova (MAPI)<ArrowUpRight size={14} aria-hidden="true" /></a></div>
  </main><Footer /></>;
}
