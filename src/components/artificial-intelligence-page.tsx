import Image from "next/image";
import { getActionPhotos } from "@/content/action-photos";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, CalendarCheck, ChartNoAxesCombined, Code2, GraduationCap, HeartPulse, MapPin, MonitorCog, UsersRound } from "lucide-react";
import { artificialIntelligence as ai } from "@/content/ia";
import { officialBrands } from "@/content/brands";
import { galleries } from "@/content/galleries";
import { Footer } from "./footer";
import { Header } from "./header";
import { OfficialMark } from "./official-mark";
import { PhotoGallery } from "./photo-gallery";
import { SectionLabel } from "./ui";
import { AxisActivityBreakdown } from "./axis-activity-breakdown";
import "@/styles/artificial-intelligence.css";

const number = new Intl.NumberFormat("pt-BR");
const activeYears = ai.annual.filter(year => year.actions > 0);
const actionsTotal = ai.annual.reduce((sum, year) => sum + year.actions, 0);
const annualMaximum = Math.max(...activeYears.map(year => year.actions));
const metrics = [
  { value: ai.totals.people, label: "Participações nas ações", context: "Estudantes, professores e servidores · Desde 2025", Icon: UsersRound },
  { value: ai.totals.municipalities, label: "Municípios alcançados", context: "Atuação no Maranhão", Icon: MapPin },
  { value: ai.totals.teachers, label: "Docentes formados", context: "Região Tocantina · 2026", Icon: GraduationCap },
  { value: ai.totals.systems, label: "Sistemas em operação", context: "DATASECTI e Locomotiva Hub", Icon: MonitorCog },
];

const heroPhoto = getActionPhotos("inteligencia-artificial")[0];

export function ArtificialIntelligencePage() {
  return <><Header /><main id="conteudo" className="ai-page" tabIndex={-1}>
    <section className="ai-hero" aria-labelledby="page-title"><div className="container ai-hero-grid">
      <div className="ai-hero-copy"><div className="ai-hero-topline"><SectionLabel>EIXO IA · INOVA MARANHÃO</SectionLabel><OfficialMark asset={officialBrands.iaIcon} decorative className="ai-official-icon" /></div><h1 id="page-title">Inteligência Artificial</h1><p className="ai-hero-subtitle">Conhecimento aplicado à educação e aos serviços públicos.</p><p className="ai-hero-description">{ai.about}</p><div className="ai-hero-actions"><a href="#resultados-ia" className="button button-yellow">Conheça os resultados<ArrowDown size={18} aria-hidden="true" /></a><a href="#projetos-ia" className="text-link">Explore os projetos<ArrowUpRight size={17} aria-hidden="true" /></a></div></div>
      <figure className="ai-hero-photo"><Image src={heroPhoto.src} alt={heroPhoto.alt} style={{ objectPosition: heroPhoto.position }} fill preload sizes="(max-width: 760px) calc(100vw - 40px), 600px" /></figure>
    </div></section>

    <section className="ai-results" id="resultados-ia" aria-labelledby="ai-results-title"><div className="container"><div className="ai-section-heading"><div><SectionLabel>RESULTADOS · {ai.period}</SectionLabel><h2 id="ai-results-title">Formação que chega às pessoas</h2></div><p>Capacitação em inteligência artificial e soluções digitais conectam a aprendizagem às necessidades do Maranhão.</p></div><dl className="ai-metrics">{metrics.map(({ value, label, context, Icon }) => <div key={label}><dt><Icon size={21} strokeWidth={1.5} aria-hidden="true" /><span>{label}<span className="ai-metric-context">{context}</span></span></dt><dd>{number.format(value)}</dd></div>)}</dl></div></section>

    <section className="ai-training" aria-labelledby="ai-training-title"><div className="container ai-training-grid"><div><SectionLabel>IA NA EDUCAÇÃO · 2026</SectionLabel><h2 id="ai-training-title">Novas possibilidades para quem ensina</h2><p>Na Região Tocantina, {ai.totals.teachers} docentes foram formados em inteligência artificial em 2026. A formação aproxima os educadores das aplicações dessa tecnologia em suas atividades.</p></div><div className="ai-training-locations"><div className="ai-training-label"><GraduationCap size={23} aria-hidden="true" /><h3>Oficinas de IA para docentes</h3></div><p>{ai.teacherTraining.workshopDate}</p><ul>{ai.teacherTraining.cities.map(city => <li key={city}><MapPin size={17} aria-hidden="true" />{city}</li>)}</ul></div></div></section>

    <section className="ai-projects" id="projetos-ia" aria-labelledby="ai-projects-title"><div className="container"><div className="ai-section-heading"><div><SectionLabel>SOLUÇÕES DIGITAIS</SectionLabel><h2 id="ai-projects-title">Tecnologia a serviço da gestão</h2></div><p>Sistemas para organizar espaços de inovação e reunir informações que apoiam o trabalho do serviço público.</p></div><div className="ai-system-grid">{ai.systems.map(system => { const Icon = system.id === "locomotiva" ? CalendarCheck : ChartNoAxesCombined; return <article key={system.id}><div className="ai-system-topline"><Icon size={30} strokeWidth={1.4} aria-hidden="true" /><span className="small-label">{system.category}</span></div><h3>{system.title}</h3><p>{system.description}</p><ul className="ai-system-features" aria-label={`Recursos de ${system.title}`}>{system.features.map(feature => <li key={feature}>{feature}</li>)}</ul>{system.id === "locomotiva" && <Link href="/locomotiva-hub" className="text-link">Conheça a Locomotiva Hub<ArrowUpRight size={16} aria-hidden="true" /></Link>}</article>; })}</div></div></section>

    <section className="ai-hackathon" aria-labelledby="ai-hackathon-title"><div className="container ai-hackathon-grid"><div><SectionLabel>HACKATHON DA SAÚDE · {ai.hackathon.year}</SectionLabel><h2 id="ai-hackathon-title">Colaboração para os desafios do SUS</h2><p>O Hackathon da Saúde reuniu participantes para desenvolver soluções voltadas ao Sistema Único de Saúde. Em 2026, o encontro registrou {ai.hackathon.applicants} inscritos e {ai.hackathon.solutions} soluções.</p><div className="ai-hackathon-theme"><HeartPulse size={23} aria-hidden="true" /><span>Saúde, tecnologia e inovação</span></div></div><dl className="ai-hackathon-metrics"><div><dt><UsersRound size={20} aria-hidden="true" />Inscritos</dt><dd>{ai.hackathon.applicants}</dd></div><div><dt><Code2 size={20} aria-hidden="true" />Soluções para o SUS</dt><dd>{ai.hackathon.solutions}</dd></div></dl></div></section>

    <section className="ai-territory" aria-labelledby="ai-territory-title"><div className="container"><div className="ai-section-heading"><div><SectionLabel>PRESENÇA NO MARANHÃO</SectionLabel><h2 id="ai-territory-title">Conhecimento em diferentes regiões</h2></div><p>Desde 2025, as ações do eixo alcançam nove municípios e conectam formação, criação de ideias e serviços públicos.</p></div><div className="ai-territory-grid"><div className="ai-territory-cities"><h3>Conexões pelo estado</h3><ul>{ai.territory.map(item => <li key={item.city}><MapPin size={19} aria-hidden="true" /><div><h4>{item.city}</h4><p>{item.activity}</p></div></li>)}</ul></div><figure className="ai-annual-chart"><figcaption><h3>{actionsTotal} ações registradas</h3><p>{ai.period}</p></figcaption><ol>{activeYears.map(year => <li key={year.year}><span className="ai-annual-year">{year.year}</span><div className="ai-annual-track" aria-hidden="true"><span style={{ width: `${year.actions / annualMaximum * 100}%` }} /></div><strong>{year.actions}<span className="sr-only"> ações em {year.year}</span></strong></li>)}</ol></figure></div></div></section>

    <AxisActivityBreakdown axisId="inteligencia-artificial" />
    <PhotoGallery gallery={galleries["inteligencia-artificial"]} id="galeria-ia" />
  </main><Footer /></>;
}
