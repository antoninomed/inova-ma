import Image from "next/image";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { ecosystemHeroPhoto as photo, ecosystemMapping as mapping, ecosystemPrograms, ecosystemSources } from "@/content/ecossistema";
import data from "@/content/datasecti.json";
import { galleries } from "@/content/galleries";
import { AxisPulse } from "./axis-pulse";
import { EcosystemTalks } from "./ecosystem-talks";
import { NewsletterTeaser } from "./newsletter-teaser";
import { EcosystemConnections } from "./ecosystem-mapping";
import { Footer } from "./footer";
import { Header } from "./header";
import { AxisMark } from "./official-mark";
import { officialBrands } from "@/content/brands";
import { PhotoGallery } from "./photo-gallery";
import { SectionLabel } from "./ui";
import "@/styles/ecosystem.css";


const ecoIcon = officialBrands.ecossistemaIcon;

export function EcosystemPage() {
  return <><Header /><main id="conteudo" tabIndex={-1} className="axis-page eco-page">
    <section className="eco-hero axis-hero" aria-labelledby="page-title"><div className="container eco-hero-grid">
      <div className="eco-hero-copy"><div className="eco-hero-top"><SectionLabel>EIXO ECOSSISTEMA · INOVA MARANHÃO</SectionLabel></div><h1 id="page-title" className="axis-hero-title"><AxisMark axisId="ecossistema" className="axis-hero-icon" /><span>Ecossistema</span></h1><p className="eco-hero-subtitle axis-hero-subtitle">A inovação acontece quando a gente se conecta.</p><p>Uma rede que aproxima comunidades e pessoas para fazer a inovação chegar mais longe no Maranhão.</p><div className="eco-hero-actions"><a className="button button-yellow" href="#conexoes-ecossistema">Conheça as comunidades<ArrowDown size={18} aria-hidden="true" /></a><a className="text-link" href="#mapeamento-ecossistema">Faça parte da rede<ArrowUpRight size={17} aria-hidden="true" /></a></div></div>
      <div className="eco-hero-visual"><figure><Image src={photo.src} alt={photo.alt} style={{ objectPosition: photo.position }} fill preload sizes="(max-width: 760px) calc(100vw - 40px), 600px" /><figcaption>{photo.caption}</figcaption></figure></div>
    </div></section>

    <nav className="eco-switch" aria-label="Plataformas do Eixo Ecossistema"><div className="container">
      <p className="eco-switch-title">Destaques do eixo</p>
      <div className="eco-switch-grid eco-switch-grid-three">
        <a href="#mapeamento-ecossistema" className="eco-switch-card eco-zone-map"><span className="eco-switch-index">Destaque 01 · Conexão</span><span className="eco-lockup"><Image src={ecoIcon.src} alt="" width={ecoIcon.width} height={ecoIcon.height} className="eco-lockup-icon" /><span className="eco-lockup-name">Mapeamento</span></span><span className="eco-switch-text">Quem faz a inovação no Maranhão, reunido em uma só plataforma.</span><span className="eco-switch-cta">Conheça o Mapeamento<ArrowDown size={16} aria-hidden="true" /></span></a>
        <a href="#newsletter-ecossistema" className="eco-switch-card eco-zone-news"><span className="eco-switch-index">Destaque 02 · Informação</span><span className="eco-lockup"><span className="eco-news-mark" aria-hidden="true">NEWS<br />LETTER</span><span className="eco-lockup-name">Newsletter</span></span><span className="eco-switch-text">Editais, eventos e histórias do ecossistema, edição por edição.</span><span className="eco-switch-cta">Conheça a Newsletter<ArrowDown size={16} aria-hidden="true" /></span></a>
        <a href="#conversas-ecossistema" className="eco-switch-card eco-zone-conversas"><span className="eco-switch-index">Destaque 03 · Conversas</span><span className="eco-switch-logos"><Image src="/brand/ecossistema/papo-tech.svg" alt="Papo Tech" width={384} height={124} className="eco-switch-logo" /><span className="eco-switch-plate"><Image src="/brand/ecossistema/inova-talks.svg" alt="Inova Talks" width={300} height={240} /></span></span><span className="eco-switch-text">Podcast e encontros com quem faz a inovação acontecer.</span><span className="eco-switch-cta">Conheça as conversas<ArrowDown size={16} aria-hidden="true" /></span></a>
      </div>
    </div></nav>

    <div className="eco-zone eco-zone-map"><section id="mapeamento-ecossistema" aria-labelledby="eco-mapping-title">
      <div className="eco-zone-banner"><div className="container">
        <div className="eco-cover"><div className="eco-cover-meta"><span>Destaque 01</span><span>{mapping.domain}</span></div><span className="eco-lockup eco-cover-lockup"><Image src={ecoIcon.src} alt="" width={ecoIcon.width} height={ecoIcon.height} className="eco-lockup-icon" /><span className="eco-lockup-name">Mapeamento</span></span><p className="eco-cover-fullname">Mapeamento do Ecossistema de Inovação do Maranhão</p></div>
        <div className="eco-zone-intro">
          <div className="eco-zone-copy"><SectionLabel>MAPEAMENTO DO ECOSSISTEMA</SectionLabel><h2 id="eco-mapping-title">{mapping.title}</h2><p>{mapping.description}</p><a className="button button-yellow" href={mapping.url} target="_blank" rel="noopener noreferrer">Acesse o Mapeamento<ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></a></div>
          <a className="eco-mapping-preview" href={mapping.url} target="_blank" rel="noopener noreferrer" aria-label="Abrir a plataforma Mapeamento do Ecossistema (abre em nova aba)"><span className="eco-mapping-browser" aria-hidden="true"><i /><i /><i /><span>{mapping.domain}</span></span><Image src={mapping.image.src} alt={mapping.image.alt} width={mapping.image.width} height={mapping.image.height} sizes="(max-width: 960px) calc(100vw - 40px), 640px" /></a>
        </div>
      </div></div>
      <div className="eco-zone-body"><div className="container">
        <div className="eco-subheading"><h3>O que você encontra na plataforma</h3><p>Um ponto de partida para conhecer a rede, encontrar parceiros e acompanhar oportunidades.</p></div>
        <ul className="eco-mapping-features">{mapping.features.map(item => <li key={item.title}><Check size={18} aria-hidden="true" /><div><h4>{item.title}</h4><p>{item.description}</p></div></li>)}</ul>
      </div></div>
    </section></div>

    <NewsletterTeaser />

    <EcosystemTalks />

    <section className="eco-connections eco-section" id="conexoes-ecossistema" aria-labelledby="eco-connections-title"><div className="container"><div className="eco-section-heading"><div><SectionLabel>COMUNIDADES DE INOVAÇÃO</SectionLabel><h2 id="eco-connections-title">Sua próxima conexão<br />pode estar aqui</h2></div><p>Conheça as comunidades e acompanhe suas iniciativas e canais.</p></div><EcosystemConnections /></div></section>

    <section className="eco-programs eco-section" id="iniciativas-ecossistema" aria-labelledby="eco-programs-title"><div className="container"><div className="eco-section-heading"><div><SectionLabel>COMO A REDE SE FORTALECE</SectionLabel><h2 id="eco-programs-title">Encontros que abrem caminhos</h2></div><p>Dados, conversas e mentorias aproximam quem pesquisa, empreende e transforma o estado.</p></div><div className="eco-program-grid">{ecosystemPrograms.map((program, index) => <article key={program.title}><div className="eco-program-top"><span>{String(index + 1).padStart(2, "0")}</span><span className="small-label">{program.tag}</span></div><h3>{program.title}</h3><p>{program.description}</p><a className="text-link" href={program.href} target={program.href.startsWith("https:") ? "_blank" : undefined} rel={program.href.startsWith("https:") ? "noopener noreferrer" : undefined}>{program.action}<ArrowUpRight size={16} aria-hidden="true" />{program.href.startsWith("https:") && <span className="sr-only"> (abre em nova aba)</span>}</a></article>)}</div></div></section>

    <AxisPulse id="resultados-ecossistema" axisName="Eixo Ecossistema" stats={data.axes.ecossistema} period={data.period} />

    <PhotoGallery gallery={galleries.ecossistema} id="galeria-ecossistema" />
    <div className="container eco-page-sources"><span>Conheça também:</span><a href={ecosystemSources.about} target="_blank" rel="noopener noreferrer">Sobre o Eixo Ecossistema<ArrowUpRight size={14} aria-hidden="true" /></a><a href={ecosystemSources.mapping} target="_blank" rel="noopener noreferrer">Mapeamento Inova (MAPI)<ArrowUpRight size={14} aria-hidden="true" /></a></div>
  </main><Footer /></>;
}
