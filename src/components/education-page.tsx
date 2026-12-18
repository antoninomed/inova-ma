import type React from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
} from "lucide-react";
import { education } from "@/content/educacao";
import { officialBrands } from "@/content/brands";
import { EducationActivities } from "./education-activities";
import { Footer } from "./footer";
import { Header } from "./header";
import { AxisMark, OfficialMark } from "./official-mark";
import { SectionLabel } from "./ui";
import { PhotoGallery } from "./photo-gallery";
import { galleries } from "@/content/galleries";
import { getActionPhotos } from "@/content/action-photos";
import { AxisPulse } from "./axis-pulse";
import datasecti from "@/content/datasecti.json";
import "@/styles/education-page.css";

const heroPhoto = getActionPhotos("educacao")[0];
const groups = datasecti.educationGroups;
// Mosaico por programa: o restante das ações do eixo entra em "Outras ações".
const programMix = [
  { label: "Robótica e protótipos", value: groups.robotics.actions },
  { label: "Jogos e impressão 3D", value: groups.games3d.actions },
  { label: "Projetos nas escolas", value: groups.maratoninha.actions + groups.inovaGalera.actions },
];
programMix.push({
  label: "Outras ações",
  value: education.totals.actions - programMix.reduce((sum, item) => sum + item.value, 0),
});
programMix.sort((a, b) => b.value - a.value);
const { maratoninha, galera } = education.programZones;
const findProject = (id: string) => education.projects.find((project) => project.id === id)!;
const maratoninhaProject = findProject("maratoninha-maker") as Extract<(typeof education.projects)[number], { levels: readonly string[] }>;
const galeraProject = findProject("inova-galera");

type ProgramPanelData = {
  headline: { value: string; label: string };
  facts: readonly { value: string; label: string }[];
  trackTitle: string;
  track: readonly string[];
  timelineTitle: string;
  actions: readonly { date: string; kind: string; title: string; place: string; audience: string; people: number }[];
  note?: string;
};

const months = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const integer = new Intl.NumberFormat("pt-BR");

/** Painel do programa: resumo com trilha e linha do tempo das ações, com barras proporcionais ao público. */
function ProgramPanel({ panel, id }: { panel: ProgramPanelData; id: string }) {
  const peak = Math.max(...panel.actions.map((action) => action.people));
  const total = panel.actions.reduce((sum, action) => sum + action.people, 0);
  return (
    <div className="edu-panel">
      <div className="edu-panel-summary">
        <p className="edu-panel-big"><strong>{panel.headline.value}</strong><span>{panel.headline.label}</span></p>
        <dl className="edu-panel-facts">
          {panel.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
        </dl>
        <div className={`edu-panel-track${panel.track.length <= 3 ? " is-vertical" : ""}`}>
          <h3 id={`${id}-track`}>{panel.trackTitle}</h3>
          <ol aria-labelledby={`${id}-track`} style={{ "--steps": panel.track.length } as React.CSSProperties}>
            {panel.track.map((step, index) => <li key={step}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{step}</li>)}
          </ol>
        </div>
      </div>
      <div className="edu-panel-timeline">
        <div className="edu-panel-head">
          <h3 id={`${id}-timeline`}>{panel.timelineTitle}</h3>
          <span>{panel.actions.length} ações · {integer.format(total)} participações</span>
        </div>
        <ol aria-labelledby={`${id}-timeline`}>
          {panel.actions.map((action) => {
            const [year, month, day] = action.date.split("-");
            return (
              <li key={action.date + action.title}>
                <time dateTime={action.date}><b>{day}</b><span>{months[Number(month) - 1]} {year}</span></time>
                <div className="edu-panel-info">
                  <span className="edu-panel-tags"><span>{action.kind}</span><span>{action.audience}</span></span>
                  <strong>{action.title}</strong>
                  <span className="edu-panel-place">{action.place}</span>
                </div>
                <div className="edu-panel-value">
                  <p><strong>{action.people}</strong> participações</p>
                  <span className="edu-panel-bar" aria-hidden="true"><span style={{ width: `${action.people / peak * 100}%` }} /></span>
                </div>
              </li>
            );
          })}
        </ol>
        {panel.note && <p className="edu-panel-note">{panel.note}</p>}
      </div>
    </div>
  );
}

export function EducationPage() {
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex={-1} className="axis-page edu-page">
        <section className="edu-hero axis-hero" aria-labelledby="page-title">
          <div className="container edu-hero-grid">
            <div className="edu-hero-copy">
              <div className="edu-hero-topline">
                <SectionLabel>EIXO EDUCAÇÃO · INOVA MARANHÃO</SectionLabel>
              </div>
              <h1 id="page-title" className="axis-hero-title"><AxisMark axisId="educacao" className="axis-hero-icon" /><span>Educação</span></h1>
              <p className="edu-hero-subtitle axis-hero-subtitle">Aprender, criar e transformar.</p>
              <div className="edu-hero-description">
                {education.about.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="edu-hero-actions">
                <a className="button button-yellow" href="#resultados-educacao">
                  Conheça os resultados
                  <ArrowDown size={18} aria-hidden="true" />
                </a>
                <a className="text-link" href="#projetos-educacao">
                  Conheça os programas
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
            <figure className="edu-hero-photo">
              <Image
                src={heroPhoto.src}
                alt={heroPhoto.alt}
                style={{ objectPosition: heroPhoto.position }}
                fill
                sizes="(max-width: 760px) calc(100vw - 40px), 580px"
                preload
              />
              <figcaption>
                {heroPhoto.caption}
              </figcaption>
            </figure>
          </div>
        </section>

        <nav className="edu-switch" id="projetos-educacao" aria-label="Programas do Eixo Educação">
          <div className="container">
            <p className="edu-switch-title">Dois programas nas escolas, caminhos complementares</p>
            <div className="edu-switch-grid">
              <a href="#maratoninha-maker" className="edu-switch-card edu-zone-maratoninha">
                <span className="edu-switch-index">{maratoninha.index} · {maratoninha.tagline}</span>
                <OfficialMark asset={officialBrands.maratoninhaMaker} className="edu-switch-logo" />
                <span className="edu-switch-text">{maratoninha.switchText}</span>
                <span className="edu-switch-cta">Conheça a Maratoninha<ArrowDown size={16} aria-hidden="true" /></span>
              </a>
              <a href="#inova-galera" className="edu-switch-card edu-zone-galera">
                <span className="edu-switch-index">{galera.index} · {galera.tagline}</span>
                <OfficialMark asset={officialBrands.inovaGalera} className="edu-switch-logo" />
                <span className="edu-switch-text">{galera.switchText}</span>
                <span className="edu-switch-cta">Conheça o Inova, Galera!<ArrowDown size={16} aria-hidden="true" /></span>
              </a>
            </div>
          </div>
        </nav>

        <div className="edu-zone edu-zone-maratoninha">
          <section id="maratoninha-maker" aria-labelledby="edu-maratoninha-title">
            <div className="edu-zone-banner">
              <div className="container">
                <div className="edu-cover">
                  <div className="edu-cover-meta"><span>{maratoninha.index}</span><span>{maratoninha.tagline}</span></div>
                  <OfficialMark asset={officialBrands.maratoninhaMaker} className="edu-cover-logo" />
                  <p className="edu-cover-fullname">{maratoninha.fullName}</p>
                </div>
                <div className="edu-zone-intro">
                  <div className="edu-zone-copy">
                    <SectionLabel>MARATONINHA MAKER · {maratoninhaProject.category.toLocaleUpperCase("pt-BR")}</SectionLabel>
                    <h2 id="edu-maratoninha-title">{maratoninha.title}</h2>
                    <p>{maratoninhaProject.description}</p>
                  </div>
                  <figure className="edu-zone-photo">
                    <Image src={maratoninha.photo.src} alt={maratoninha.photo.alt} fill sizes="(max-width: 960px) calc(100vw - 40px), 560px" />
                    <figcaption>{maratoninha.photo.caption}</figcaption>
                  </figure>
                </div>
              </div>
            </div>
            <div className="edu-zone-body">
              <div className="container">
                <ProgramPanel panel={maratoninha.panel} id="edu-maratoninha" />
                <ul className="edu-zone-gallery">
                  {maratoninha.gallery.map((photo) => (
                    <li key={photo.src}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 50vw, 280px" /></li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>

        <div className="edu-zone edu-zone-galera">
          <section id="inova-galera" aria-labelledby="edu-galera-title">
            <div className="edu-zone-banner">
              <div className="container">
                <div className="edu-cover">
                  <div className="edu-cover-meta"><span>{galera.index}</span><span>{galera.tagline}</span></div>
                  <OfficialMark asset={officialBrands.inovaGalera} className="edu-cover-logo" />
                  <p className="edu-cover-fullname">{galera.fullName}</p>
                </div>
                <div className="edu-zone-intro">
                  <div className="edu-zone-copy">
                    <SectionLabel>INOVA, GALERA! · {galeraProject.category.toLocaleUpperCase("pt-BR")}</SectionLabel>
                    <h2 id="edu-galera-title">{galera.title}</h2>
                    <p>{galeraProject.description}</p>
                  </div>
                  <figure className="edu-zone-photo">
                    <Image src={galera.photo.src} alt={galera.photo.alt} fill sizes="(max-width: 960px) calc(100vw - 40px), 560px" />
                    <figcaption>{galera.photo.caption}</figcaption>
                  </figure>
                </div>
              </div>
            </div>
            <div className="edu-zone-body">
              <div className="container">
                <ProgramPanel panel={galera.panel} id="edu-galera" />
              </div>
            </div>
          </section>
        </div>

        <section
          id="atividades-educacao"
          className="edu-activities"
          aria-labelledby="edu-activities-title"
        >
          <div className="container">
            <div className="edu-section-heading">
              <div>
                <SectionLabel>APRENDIZAGEM NA PRÁTICA</SectionLabel>
                <h2 id="edu-activities-title">O que acontece nas oficinas</h2>
              </div>
            </div>
            <EducationActivities />
            <div className="edu-featured-workshops">
              {education.featuredWorkshops.map((workshop) => (
                <article
                  key={workshop.id}
                  className="edu-featured-workshop"
                  aria-labelledby={`edu-workshop-${workshop.id}`}
                >
                  <div className="edu-featured-copy">
                    <span className="small-label">Oficina em destaque</span>
                    <h3 id={`edu-workshop-${workshop.id}`}>{workshop.title}</h3>
                    <p>{workshop.description}</p>
                  </div>
                  <ol className="edu-featured-steps">
                    {workshop.steps.map((step, index) => (
                      <li key={step.label}>
                        <figure>
                          <Image
                            src={step.image}
                            alt={step.alt}
                            fill
                            sizes="(max-width: 760px) 50vw, 260px"
                          />
                        </figure>
                        <span>
                          <b>{String(index + 1).padStart(2, "0")}</b>
                          {step.label}
                        </span>
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>

          </div>
        </section>

        <AxisPulse
          id="resultados-educacao"
          axisName="Eixo Educação"
          stats={datasecti.axes.educacao}
          period={datasecti.period}
          formats={{ title: "Ações por programa", items: programMix }}
        />

        <PhotoGallery gallery={galleries.educacao} id="galeria-educacao" />

      </main>
      <Footer />
    </>
  );
}
