import Image from "next/image";
import { getActionPhotos } from "@/content/action-photos";
import { ArrowDown, ArrowUpRight, BriefcaseBusiness, GraduationCap, Handshake, Sparkles } from "lucide-react";
import { universities as university } from "@/content/universidades";
import { galleries } from "@/content/galleries";
import { Footer } from "./footer";
import { Header } from "./header";
import { AxisMark } from "./official-mark";
import { PhotoGallery } from "./photo-gallery";
import { SectionLabel } from "./ui";
import { UniversityPrograms } from "./university-programs";
import { AxisPulse } from "./axis-pulse";
import datasecti from "@/content/datasecti.json";
import "@/styles/universities.css";


const heroPhoto = getActionPhotos("universidades")[0];

export function UniversitiesPage() {
  return <><Header /><main id="conteudo" className="axis-page uni-page" tabIndex={-1}>
    <section className="uni-hero axis-hero" aria-labelledby="page-title"><div className="container uni-hero-grid"><div><div className="uni-hero-topline"><SectionLabel>EIXO UNIVERSIDADES · INOVA MARANHÃO</SectionLabel></div><h1 id="page-title" className="axis-hero-title"><AxisMark axisId="universidades" className="axis-hero-icon" /><span>Universidades</span></h1><p className="uni-hero-subtitle axis-hero-subtitle">Pesquisa, formação e empreendedorismo conectados ao Maranhão.</p><p className="uni-hero-description">{university.about}</p><div className="uni-hero-actions"><a href="#resultados-universidades" className="button button-yellow">Conheça os resultados<ArrowDown size={18} aria-hidden="true" /></a><a href="#programas-universidades" className="text-link">Explore os programas<ArrowUpRight size={17} aria-hidden="true" /></a></div></div><figure className="uni-hero-photo"><Image src={heroPhoto.src} alt={heroPhoto.alt} style={{ objectPosition: heroPhoto.position }} fill preload sizes="(max-width: 760px) calc(100vw - 40px), 620px" /><figcaption>{heroPhoto.caption}</figcaption></figure></div></section>


    <UniversityPrograms />

    <section className="uni-connections" aria-labelledby="uni-connections-title"><div className="container">
      <div className="uni-connections-intro"><div><SectionLabel>UNIVERSIDADE E SOCIEDADE · 2023–2025</SectionLabel><h2 id="uni-connections-title">Conexões para colocar o conhecimento em prática</h2><p>Empresas juniores, encontros e parcerias entre instituições aproximam formação, experiência profissional e novos mercados.</p></div><figure className="uni-connections-photo"><Image src="/images/universidades/conferencia-cti.webp" alt="Participantes e representantes de instituições reunidos na conferência de ciência, tecnologia e inovação no Maranhão" fill sizes="(max-width: 760px) calc(100vw - 40px), 580px" /><figcaption>Conferência de Ciência, Tecnologia e Inovação · 2024</figcaption></figure></div>
      <div className="uni-connection-grid">{university.connections.map(item => { const Icon = item.id === "junior" ? Handshake : item.id === "conference" ? GraduationCap : item.id === "snct" ? Sparkles : BriefcaseBusiness; return <article key={item.id}>{"value" in item ? <div className="uni-connection-result"><strong>{item.value}</strong><span>{item.label}</span></div> : <Icon size={29} strokeWidth={1.4} aria-hidden="true" />}<h3>{item.title}</h3><p>{item.description}</p></article>; })}</div>
      <div className="uni-catalog-link"><a className="text-link" href={university.sourceUrl} target="_blank" rel="noopener noreferrer">Consultar o catálogo do Eixo Universidades<ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></a></div>
    </div></section>


    <AxisPulse id="resultados-universidades" axisName="Eixo Universidades" stats={datasecti.axes.universidades} period={datasecti.period} />
    <PhotoGallery gallery={galleries.universidades} id="galeria-universidades" />
  </main><Footer /></>;
}
