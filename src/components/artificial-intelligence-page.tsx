import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, BrainCircuit, MapPin } from "lucide-react";
import { artificialIntelligence as ai } from "@/content/ia";
import { galleries } from "@/content/galleries";
import { Footer } from "./footer";
import { Header } from "./header";
import { AxisMark } from "./official-mark";
import { PhotoGallery } from "./photo-gallery";
import { SectionLabel } from "./ui";
import { AxisPulse } from "./axis-pulse";
import datasecti from "@/content/datasecti.json";
import "@/styles/program-zones.css";
import "@/styles/artificial-intelligence.css";

const heroPhoto = ai.heroPhoto;
const zone = ai.highlight;

export function ArtificialIntelligencePage() {
  return <><Header /><main id="conteudo" className="axis-page ai-page" tabIndex={-1}>
    <section className="ai-hero axis-hero" aria-labelledby="page-title"><div className="container ai-hero-grid">
      <div className="ai-hero-copy"><div className="ai-hero-topline"><SectionLabel>EIXO INTELIGÊNCIA ARTIFICIAL · INOVA MARANHÃO</SectionLabel></div><h1 id="page-title" className="axis-hero-title"><AxisMark axisId="inteligencia-artificial" className="axis-hero-icon" /><span>Inteligência Artificial</span></h1><p className="ai-hero-subtitle axis-hero-subtitle">Conhecimento aplicado à educação e aos serviços públicos.</p><p className="ai-hero-description">{ai.about}</p><div className="ai-hero-actions"><a href="#resultados-ia" className="button button-yellow">Conheça os resultados<ArrowDown size={18} aria-hidden="true" /></a><a href="#destaques-ia" className="text-link">Explore o destaque<ArrowUpRight size={17} aria-hidden="true" /></a></div></div>
      <figure className="ai-hero-photo"><Image src={heroPhoto.src} alt={heroPhoto.alt} style={{ objectPosition: heroPhoto.position }} fill preload sizes="(max-width: 760px) calc(100vw - 40px), 600px" /><figcaption>{heroPhoto.caption}</figcaption></figure>
    </div></section>

    <div className="pz-zone ai-zone" id="destaques-ia"><section id={zone.id} aria-labelledby={`${zone.id}-title`}>
      <div className="pz-banner"><div className="container">
        <div className="pz-cover"><div className="pz-cover-meta"><span>{zone.index}</span><span>{zone.tagline}</span></div><span className="pz-lockup pz-cover-lockup"><span className="pz-lockup-mark" aria-hidden="true"><BrainCircuit size={28} strokeWidth={1.8} /></span><span className="pz-lockup-name">{zone.name}</span></span><p className="pz-cover-fullname">{zone.fullName}</p></div>
        <div className="pz-intro">
          <div className="pz-copy"><SectionLabel>FORMAÇÃO EM IA · EIXO IA</SectionLabel><h2 id={`${zone.id}-title`}>{zone.title}</h2><p>{zone.description}</p></div>
          <figure className="pz-photo"><Image src={zone.photo.src} alt={zone.photo.alt} fill sizes="(max-width: 960px) calc(100vw - 40px), 580px" /><figcaption>{zone.photo.caption}</figcaption></figure>
        </div>
      </div></div>
      <div className="pz-body"><div className="container">
        <dl className="pz-metrics pz-metrics-four">{zone.metrics.map((metric) => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl>
        <div className="ai-action-groups">{zone.groups.map((group) => <div key={group.title} className="ai-actions"><h3>{group.title}</h3><ol>{group.actions.map((action) => <li key={`${action.title}-${action.place}`}><strong>{action.people}<small>pessoas</small></strong><div><span className="ai-action-kind">{action.kind} · {action.date}</span><h4>{action.title}</h4><p><MapPin size={13} aria-hidden="true" />{action.place}</p></div></li>)}</ol></div>)}</div>
      </div></div>
    </section></div>

    <section className="ai-projects" id="projetos-ia" aria-labelledby="ai-projects-title"><div className="container">
      <div className="ai-section-heading"><div><SectionLabel>SOLUÇÕES DIGITAIS</SectionLabel><h2 id="ai-projects-title">Tecnologia a serviço da gestão</h2></div><p>Sistemas desenvolvidos pelo eixo para organizar espaços de inovação e reunir informações que apoiam o serviço público.</p></div>
      <ul className="ai-systems">{ai.systems.map((system) => <li key={system.id}>
        <div className="ai-systems-name"><span>{system.category}</span><h3>{system.title}</h3></div>
        <div className="ai-systems-text"><p>{system.description}</p><p className="ai-systems-features">{system.steps.join(" · ")}</p>{system.id === "locomotiva" && <Link href="/locomotiva-hub" className="text-link">Conheça a Locomotiva Hub<ArrowUpRight size={16} aria-hidden="true" /></Link>}</div>
        <span className="ai-systems-status">Em operação</span>
      </li>)}</ul>
    </div></section>

    <AxisPulse id="resultados-ia" axisName="Eixo Inteligência Artificial" stats={datasecti.axes["inteligencia-artificial"]} period={datasecti.period} />
    <PhotoGallery gallery={galleries["inteligencia-artificial"]} id="galeria-ia" />
  </main><Footer /></>;
}
