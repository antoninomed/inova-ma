import Image from "next/image";
import { getActionPhotos } from "@/content/action-photos";
import { ArrowDown, ArrowUpRight, BriefcaseBusiness, Handshake, MapPin, UsersRound } from "lucide-react";
import { universities as university } from "@/content/universidades";
import { officialBrands } from "@/content/brands";
import { galleries } from "@/content/galleries";
import { Footer } from "./footer";
import { Header } from "./header";
import { OfficialMark } from "./official-mark";
import { PhotoGallery } from "./photo-gallery";
import { SectionLabel } from "./ui";
import { UniversityPrograms } from "./university-programs";
import { AxisActivityBreakdown } from "./axis-activity-breakdown";
import "@/styles/universities.css";

const number = new Intl.NumberFormat("pt-BR");
const annualMaximum = Math.max(...university.annual.map(year => year.actions));
const metrics = [
  { value: university.totals.participants, label: "Participações nas ações", context: "Eixo Universidades · 2023–2026" },
  { value: university.totals.actions, label: "Ações executadas", context: "Formação, conexões e empreendedorismo" },
  { value: university.totals.municipalities, label: "Municípios alcançados", context: "Ações presenciais e remotas no Maranhão" },
];

const heroPhoto = getActionPhotos("universidades")[0];

export function UniversitiesPage() {
  return <><Header /><main id="conteudo" className="uni-page" tabIndex={-1}>
    <section className="uni-hero" aria-labelledby="page-title"><div className="container uni-hero-grid"><div><div className="uni-hero-topline"><SectionLabel>EIXO UNIVERSIDADES · INOVA MARANHÃO</SectionLabel><OfficialMark asset={officialBrands.universidadesIcon} decorative className="uni-official-icon" /></div><h1 id="page-title">Universidades</h1><p className="uni-hero-subtitle">Pesquisa, formação e empreendedorismo conectados ao Maranhão.</p><p className="uni-hero-description">{university.about}</p><div className="uni-hero-actions"><a href="#resultados-universidades" className="button button-yellow">Conheça os resultados<ArrowDown size={18} aria-hidden="true" /></a><a href="#programas-universidades" className="text-link">Explore os programas<ArrowUpRight size={17} aria-hidden="true" /></a></div></div><figure className="uni-hero-photo"><Image src={heroPhoto.src} alt={heroPhoto.alt} style={{ objectPosition: heroPhoto.position }} fill preload sizes="(max-width: 760px) calc(100vw - 40px), 620px" /><figcaption>{heroPhoto.caption}</figcaption></figure></div></section>

    <section className="uni-results" id="resultados-universidades" aria-labelledby="uni-results-title"><div className="container"><div className="uni-section-heading"><div><SectionLabel>RESULTADOS · {university.period}</SectionLabel><h2 id="uni-results-title">Conhecimento que encontra oportunidades</h2></div><p>As ações do eixo aproximam a comunidade acadêmica da inovação, do mercado e das necessidades dos territórios.</p></div><dl className="uni-metrics">{metrics.map(metric => <div key={metric.label}><dt>{metric.label}<span>{metric.context}</span></dt><dd>{number.format(metric.value)}</dd></div>)}</dl></div></section>

    <section className="uni-program-section" id="programas-universidades" aria-labelledby="uni-programs-title"><div className="container"><div className="uni-section-heading"><div><SectionLabel>PROGRAMAS E INICIATIVAS</SectionLabel><h2 id="uni-programs-title">Da ideia ao empreendimento</h2></div><p>O Centelha apoia negócios inovadores. O Luminus desenvolve pessoas e projetos para a inovação nas universidades.</p></div><UniversityPrograms /></div></section>

    <section className="uni-regional" aria-labelledby="uni-regional-title"><div className="container uni-regional-grid"><div><SectionLabel>CENTELHA 2 E 3</SectionLabel><h2 id="uni-regional-title">Ideias inovadoras em cinco mesorregiões</h2><p>A mobilização do Centelha 2 e 3 alcançou {university.centelhaRegional.municipalities} municípios maranhenses, com {university.centelhaRegional.approvedPhaseOne} ideias aprovadas na Fase 1. A inovação reúne propostas de diferentes territórios do estado.</p><div className="uni-regional-label"><MapPin size={20} aria-hidden="true" />Presença no Maranhão</div></div><dl className="uni-regional-metrics"><div><dt>Municípios alcançados</dt><dd>{university.centelhaRegional.municipalities}</dd></div><div><dt>Ideias aprovadas na Fase 1</dt><dd>{university.centelhaRegional.approvedPhaseOne}</dd></div></dl></div></section>

    <section className="uni-connections" aria-labelledby="uni-connections-title"><div className="container"><div className="uni-section-heading"><div><SectionLabel>UNIVERSIDADE E SOCIEDADE</SectionLabel><h2 id="uni-connections-title">Conexões para colocar o conhecimento em prática</h2></div><p>Empresas juniores e parcerias entre instituições aproximam formação e experiência profissional.</p></div><div className="uni-connection-grid">{university.connections.map(item => { const Icon = item.id === "junior" ? Handshake : BriefcaseBusiness; return <article key={item.id}><Icon size={29} strokeWidth={1.4} aria-hidden="true" /><h3>{item.title}</h3><p>{item.description}</p></article>; })}</div></div></section>

    <section className="uni-territory" aria-labelledby="uni-territory-title"><div className="container"><div className="uni-section-heading"><div><SectionLabel>AÇÕES E PRESENÇA</SectionLabel><h2 id="uni-territory-title">Mentorias e projetos pelo estado</h2></div><p>Gestão de projetos e validação de produtos fazem parte das mentorias realizadas em municípios maranhenses.</p></div><div className="uni-territory-grid"><div className="uni-mentoring"><UsersRound size={27} strokeWidth={1.4} aria-hidden="true" /><h3>Apoio ao desenvolvimento de projetos</h3><p>As mentorias conectam equipes ao trabalho de organizar propostas e validar produtos.</p><ul>{university.mentoringCities.map(city => <li key={city}><MapPin size={16} aria-hidden="true" />{city}</li>)}</ul></div><figure className="uni-annual-chart"><figcaption><h3>Ações por ano</h3><p>{university.period}</p></figcaption><ol>{university.annual.map(year => <li key={year.year}><span>{year.year}</span><div className="uni-annual-track" aria-hidden="true"><span style={{ width: `${year.actions / annualMaximum * 100}%` }} /></div><strong>{year.actions}<span className="sr-only"> ações em {year.year}</span></strong></li>)}</ol></figure></div></div></section>

    <AxisActivityBreakdown axisId="universidades" />
    <PhotoGallery gallery={galleries.universidades} id="galeria-universidades" />
  </main><Footer /></>;
}
