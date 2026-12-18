import Image from "next/image";
import { ArrowDown, ArrowUpRight, Clock3, GraduationCap, MapPin, UsersRound } from "lucide-react";
import { pisim, startups, trilhas } from "@/content/startups";
import { galleries } from "@/content/galleries";
import { Footer } from "./footer";
import { Header } from "./header";
import { AxisMark } from "./official-mark";
import { PhotoGallery } from "./photo-gallery";
import { SectionLabel } from "./ui";
import { AxisPulse } from "./axis-pulse";
import datasecti from "@/content/datasecti.json";
import { TrilhasMap } from "./trilhas-map";
import stateMunicipalities from "@/data/station-map.json";
import "@/styles/startups.css";

const money = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const stateTotal = stateMunicipalities.length;
const enrolledCount = trilhas.municipalities.length;
const coverage = Math.round(enrolledCount / stateTotal * 100);
const editionIcons = [UsersRound, Clock3, MapPin, GraduationCap];
const programMarks = {
  trilhas: { src: "/brand/startups-programs/trilhas-wordmark.png", width: 956, height: 169 },
  pisim: { src: "/brand/startups-programs/pisim-icon.png", width: 480, height: 449 },
};
const scholarshipMaximum = Math.max(...trilhas.scholarships.map(item => item.value));
const participantsMaximum = Math.max(...pisim.cycles.map(cycle => cycle.participants ?? cycle.incubated));
const investmentMaximum = Math.max(...pisim.cycles.map(cycle => cycle.investment));

export function StartupsPage() {
  return <><Header /><main id="conteudo" className="axis-page st-page" tabIndex={-1}>
    <section className="st-hero axis-hero" aria-labelledby="page-title"><div className="container st-hero-grid">
      <div><div className="st-hero-topline"><SectionLabel>EIXO STARTUPS · INOVA MARANHÃO</SectionLabel></div><h1 id="page-title" className="axis-hero-title"><AxisMark axisId="startups" className="axis-hero-icon" /><span>Startups</span></h1><p className="st-hero-subtitle axis-hero-subtitle">Qualificação, incubação e aceleração para novos negócios no Maranhão.</p><p className="st-hero-description">{startups.about}</p><div className="st-hero-actions"><a href="#resultados-startups" className="button button-yellow">Conheça os resultados<ArrowDown size={18} aria-hidden="true" /></a><a href="#programas" className="text-link">Explore os programas<ArrowUpRight size={17} aria-hidden="true" /></a></div></div>
      <figure className="st-hero-photo"><Image src={startups.hero.src} alt={startups.hero.alt} style={{ objectPosition: startups.hero.position }} fill preload sizes="(max-width: 760px) calc(100vw - 40px), 620px" /><figcaption>{startups.hero.caption}</figcaption></figure>
    </div></section>


    <nav className="st-switch" id="programas" aria-label="Programas do Eixo Startups"><div className="container">
      <p className="st-switch-title">Dois programas, caminhos complementares</p>
      <div className="st-switch-grid">
        <a href="#trilhas" className="st-switch-card st-switch-trilhas"><span className="st-switch-index">Programa 01 · Qualificação</span><Image src={programMarks.trilhas.src} alt="Trilhas Inova" width={programMarks.trilhas.width} height={programMarks.trilhas.height} className="st-switch-wordmark" /><span className="st-switch-text">Formação em tecnologia para jovens maranhenses entrarem no mercado de trabalho.</span><span className="st-switch-cta">Conheça o Trilhas<ArrowDown size={16} aria-hidden="true" /></span></a>
        <a href="#pisim" className="st-switch-card st-switch-pisim"><span className="st-switch-index">Programa 02 · Incubação</span><span className="st-switch-lockup"><Image src={programMarks.pisim.src} alt="" width={programMarks.pisim.width} height={programMarks.pisim.height} className="st-switch-icon" /><span className="st-switch-name">PISIM</span></span><span className="st-switch-text">Incubação de startups de base tecnológica, da ideia até a operação.</span><span className="st-switch-cta">Conheça o PISIM<ArrowDown size={16} aria-hidden="true" /></span></a>
      </div>
    </div></nav>

    <div className="st-zone st-zone-trilhas"><section className="st-program" id="trilhas" aria-labelledby="st-trilhas-title"><div className="st-program-banner"><div className="container">
      <div className="st-cover"><div className="st-cover-meta"><span>Programa 01</span><span>Qualificação em tecnologia</span></div><Image src={programMarks.trilhas.src} alt="Trilhas Inova" width={programMarks.trilhas.width} height={programMarks.trilhas.height} className="st-cover-wordmark" sizes="(max-width: 760px) 90vw, 1200px" /></div>
      <div className="st-program-intro"><div className="st-program-copy"><SectionLabel>PROGRAMA TRILHAS INOVA · {trilhas.edition.toLocaleUpperCase("pt-BR")}</SectionLabel><h2 id="st-trilhas-title">{trilhas.title}</h2><p>{trilhas.description}</p><p className="st-program-note">{trilhas.editionsNote}</p></div><figure className="st-program-photo"><Image src={trilhas.image.src} alt={trilhas.image.alt} fill sizes="(max-width: 760px) calc(100vw - 40px), 560px" /><figcaption>{trilhas.image.caption}</figcaption></figure></div></div></div>
      <div className="st-program-body"><div className="container">

      <div className="st-subheading"><h3>Trilhas em 2026</h3><p>A terceira edição amplia a oferta em todas as frentes: mais vagas, mais horas de formação, mais municípios e novas áreas.</p></div>
      <dl className="st-edition-metrics">{trilhas.edition2026.map((item, index) => { const Icon = editionIcons[index]; return <div key={item.label}><dt><Icon size={20} strokeWidth={1.5} aria-hidden="true" />{item.label}</dt><dd>{item.value}</dd></div>; })}</dl>

      <div className="st-reach"><div className="st-reach-copy"><span className="st-reach-eyebrow"><MapPin size={15} aria-hidden="true" />Presença no Maranhão</span><h3 id="st-reach-title"><strong>{enrolledCount}</strong> de {stateTotal} municípios maranhenses</h3><div className="st-reach-bar" aria-hidden="true"><span style={{ width: `${coverage}%` }} /></div><p className="st-reach-coverage">{coverage}% dos municípios do estado têm alunos no Trilhas 2026</p><p>A terceira edição chega a todas as regiões, de Carutapera a Balsas e de Tutóia a Açailândia.</p><ul className="st-reach-legend" aria-label="Legenda do mapa"><li><i className="is-enrolled" />Com alunos no Trilhas 2026</li><li><i />Demais municípios</li></ul><p className="st-reach-hint">Passe o mouse ou toque no mapa para ver cada município.</p></div><TrilhasMap /></div>
    </div></div></section>

    <section className="st-areas" aria-labelledby="st-areas-title"><div className="container">
      <div className="st-section-heading"><div><SectionLabel>ÁREAS DE FORMAÇÃO · 2026</SectionLabel><h2 id="st-areas-title">As oito áreas de formação</h2></div><p>A grade de 2026 acompanha as demandas do mercado de tecnologia.</p></div>
      <ol className="st-area-list">{trilhas.areas.map((area, index) => <li key={area}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{area}</li>)}</ol>
    </div></section>

    <section className="st-employability" aria-labelledby="st-employability-title"><div className="container st-employability-grid"><div><SectionLabel>EMPREGABILIDADE · TRILHAS 2023–2025</SectionLabel><h2 id="st-employability-title"><span className="st-employability-value">{trilhas.employability.value}</span><span className="st-employability-text">{trilhas.employability.description}</span></h2><p>{trilhas.employability.note}</p></div><figure className="st-scholarship-chart"><figcaption><h3>Investimento em bolsas</h3><p>Programa Trilhas Inova · 2021–2026</p></figcaption><ol>{trilhas.scholarships.map(item => <li key={item.period}><span>{item.period}</span><div className="st-track" aria-hidden="true"><span style={{ width: `${item.value / scholarshipMaximum * 100}%` }} /></div><strong>{item.label}</strong></li>)}</ol></figure></div></section></div>

    <div className="st-zone st-zone-pisim"><section className="st-program st-program-pisim" id="pisim" aria-labelledby="st-pisim-title"><div className="st-program-banner"><Image src={programMarks.pisim.src} alt="" width={programMarks.pisim.width} height={programMarks.pisim.height} className="st-cover-watermark" aria-hidden="true" /><div className="container">
      <div className="st-cover st-cover-pisim"><div className="st-cover-meta"><span>Programa 02</span><span>Incubação de startups</span></div><div className="st-cover-lockup"><Image src={programMarks.pisim.src} alt="" width={programMarks.pisim.width} height={programMarks.pisim.height} className="st-cover-icon" /><p className="st-cover-name">PISIM</p></div><p className="st-cover-fullname">{pisim.fullName}</p></div>
      <div className="st-program-intro st-program-intro-reverse"><figure className="st-program-photo"><Image src={pisim.image.src} alt={pisim.image.alt} fill sizes="(max-width: 760px) calc(100vw - 40px), 560px" /><figcaption>{pisim.image.caption}</figcaption></figure><div className="st-program-copy"><SectionLabel>{pisim.name} · {pisim.fullName.toLocaleUpperCase("pt-BR")}</SectionLabel><h2 id="st-pisim-title">{pisim.title}</h2><p>{pisim.description}</p><p className="st-program-note">{pisim.motto}</p></div></div></div></div>
      <div className="st-program-body"><div className="container">
      <dl className="st-edition-metrics st-edition-metrics-three">{pisim.summary.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>

      <div className="st-chart-grid">
        <figure className="st-column-chart"><figcaption><h3>Seis ciclos de incubação</h3><p>Startups incubadas e participantes de cada ciclo · 2026 é previsão</p></figcaption><ol>{pisim.cycles.map(cycle => <li key={cycle.year}><div className="st-columns" aria-hidden="true">{cycle.participants !== null && <span className="st-column st-column-soft" style={{ height: `${cycle.participants / participantsMaximum * 100}%` }}><b>{cycle.participants}</b></span>}<span className={`st-column${cycle.forecast ? " st-column-forecast" : ""}`} style={{ height: `${cycle.incubated / participantsMaximum * 100}%` }}><b>{cycle.incubated}</b></span></div><span className="st-column-year">{cycle.year}{cycle.forecast && "*"}</span><span className="sr-only">{cycle.year}{cycle.forecast ? " (previsão)" : ""}: {cycle.incubated} startups incubadas{cycle.participants !== null ? ` de ${cycle.participants} participantes` : ""}</span></li>)}</ol><ul className="st-chart-legend"><li><span className="st-legend-swatch" />Startups incubadas</li><li><span className="st-legend-swatch st-legend-soft" />Participantes do ciclo</li></ul></figure>
        <figure className="st-column-chart"><figcaption><h3>Evolução do investimento</h3><p>Por ciclo, em valores nominais · 2026 é previsão</p></figcaption><ol>{pisim.cycles.map(cycle => <li key={cycle.year}><div className="st-columns" aria-hidden="true"><span className={`st-column${cycle.forecast ? " st-column-forecast" : ""}`} style={{ height: `${cycle.investment / investmentMaximum * 100}%` }}><b>{money.format(cycle.investment)}</b></span></div><span className="st-column-year">{cycle.year}{cycle.forecast && "*"}</span><span className="sr-only">{cycle.year}{cycle.forecast ? " (previsão)" : ""}: R$ {money.format(cycle.investment)} milhões</span></li>)}</ol><p className="st-chart-note">Valores em R$ milhões. O aporte dobra em 2026 e chega a {pisim.cycle2026.investment}, o maior da história do programa.</p></figure>
      </div>

      <div className="st-cycle"><div className="st-subheading"><h3>O ciclo de 2026</h3><p>A edição prevista para 2026 projeta {pisim.cycle2026.investment} em investimento e {pisim.cycle2026.startups} novas startups, divididas em duas modalidades de apoio.</p></div><div className="st-modality-grid">{pisim.cycle2026.modalities.map(modality => <article key={modality.title}><h4>{modality.title}</h4><strong>{modality.value}</strong><p>{modality.description}</p></article>)}</div></div>
    </div></div></section></div>

    <AxisPulse id="resultados-startups" axisName="Eixo Startups" stats={datasecti.axes.startups} period={datasecti.period} />
    <PhotoGallery gallery={galleries.startups} id="galeria-startups" />
  </main><Footer /></>;
}
