import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { education } from "@/content/educacao";
import { officialBrands } from "@/content/brands";
import { EducationActivities } from "./education-activities";
import { Footer } from "./footer";
import { Header } from "./header";
import { OfficialMark } from "./official-mark";
import { SectionLabel } from "./ui";
import { PhotoGallery } from "./photo-gallery";
import { RegionalAxisContribution } from "./regional-results";
import { galleries } from "@/content/galleries";
import { getActionPhotos } from "@/content/action-photos";
import "@/styles/education-page.css";

const number = new Intl.NumberFormat("pt-BR");
const heroPhoto = getActionPhotos("educacao")[0];
const annualMaximum = Math.max(...education.annual.map((year) => year.actions));
const programMaximum = Math.max(
  ...education.actionBreakdown.map((program) => program.value),
);
const metrics = [
  {
    value: education.totals.people,
    label: "Participações nas ações",
  },
  {
    value: education.totals.actions,
    label: "Ações executadas",
  },
  {
    value: education.totals.municipalities,
    label: "Municípios",
  },
  {
    value: education.totals.workshops,
    label: "Oficinas realizadas",
  },
];

export function EducationPage() {
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex={-1} className="edu-page">
        <section className="edu-hero" aria-labelledby="page-title">
          <div className="container edu-hero-grid">
            <div className="edu-hero-copy">
              <SectionLabel>EIXO EDUCAÇÃO · INOVA MARANHÃO</SectionLabel>
              <OfficialMark
                asset={officialBrands.educacaoCatalogo}
                className="edu-hero-mark"
                decorative
                preload
              />
              <h1 id="page-title">
                <span className="sr-only">Eixo Educação: </span>Aprender, criar
                e transformar
              </h1>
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
                  Explore os projetos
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
                <BookOpen size={15} aria-hidden="true" />
                {heroPhoto.caption}
              </figcaption>
            </figure>
          </div>
        </section>

        <section
          id="resultados-educacao"
          className="edu-results"
          aria-labelledby="edu-results-title"
        >
          <div className="container">
            <div className="edu-section-heading">
              <div>
                <SectionLabel>RESULTADOS · {education.period}</SectionLabel>
                <h2 id="edu-results-title">
                  Tecnologia com alcance e propósito
                </h2>
              </div>
              <p>
                O balanço do eixo reúne ações nas escolas, experiências de
                criação e formação para estudantes e educadores.
              </p>
            </div>
            <div className="edu-metrics-panel">
              <dl>
                {metrics.map((metric) => (
                  <div className="edu-metric" key={metric.label}>
                    <dt>
                      {metric.label}

                    </dt>
                    <dd>{number.format(metric.value)}</dd>
                  </div>
                ))}
              </dl>

            </div>
            <div className="edu-breakdown-layout">
              <figure className="edu-program-chart">
                <figcaption>
                  <h3>Ações por tipo</h3>

                </figcaption>
                <ol>
                  {education.actionBreakdown.map((program) => (
                    <li key={program.label}>
                      <div className="edu-bar-label">
                        <span>{program.label}</span>
                        <strong>
                          {program.value}
                          <small>{program.unit}</small>
                        </strong>
                      </div>
                      <div className="edu-horizontal-bar" aria-hidden="true">
                        <span
                          style={{
                            width: `${(program.value / programMaximum) * 100}%`,
                          }}
                        />
                      </div>
                    </li>
                  ))}
                </ol>
              </figure>
              <div
                className="edu-impact-groups"
                aria-label="Alcance por conjunto de iniciativas"
              >
                {education.impactGroups.map((group) => (
                  <article key={group.title}>
                    <p className="edu-group-value">
                      {number.format(group.value)}
                      <span>{group.unit}</span>
                    </p>
                    <div>
                      <h3>{group.title}</h3>
                      <p>{group.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

          </div>
        </section>

        <section
          id="projetos-educacao"
          className="edu-projects"
          aria-labelledby="edu-projects-title"
        >
          <div className="container">
            <div className="edu-section-heading">
              <div>
                <SectionLabel>PROJETOS NAS ESCOLAS</SectionLabel>
                <h2 id="edu-projects-title">Da ideia ao primeiro protótipo</h2>
              </div>
              <p>
                Desafios de criação, competições estudantis e orientação sobre
                autoria levam a inovação para a sala de aula.
              </p>
            </div>
            <div className="edu-project-grid">
              {education.projects.map((project) => (
                <article
                  className="edu-project-card"
                  key={project.id}
                  aria-labelledby={`edu-project-${project.id}`}
                >
                  <div className="edu-project-logo">
                    {project.brand ? (
                      <OfficialMark
                        asset={officialBrands[project.brand]}
                        decorative
                      />
                    ) : (
                      <span>PI nas Escolas</span>
                    )}
                  </div>
                  {project.image ? (
                    <div className="edu-project-image">
                      <Image
                        src={project.image}
                        alt={project.alt}
                        fill
                        sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1100px) 50vw, 400px"
                      />
                    </div>
                  ) : (
                    <div className="edu-project-editorial">
                      <ShieldCheck
                        size={40}
                        strokeWidth={1.3}
                        aria-hidden="true"
                      />
                      <p>
                        Reconhecer a autoria.
                        <br />
                        Proteger as criações.
                      </p>
                    </div>
                  )}
                  <div className="edu-project-body">
                    <span className="small-label">{project.category}</span>
                    <h3 id={`edu-project-${project.id}`}>{project.title}</h3>
                    <p>{project.description}</p>
                    {project.metrics.length > 0 && <dl className="edu-project-metrics">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <dt>{metric.label}</dt>
                          <dd>{metric.value}</dd>
                        </div>
                      ))}
                    </dl>}

                  </div>
                </article>
              ))}
            </div>

          </div>
        </section>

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
              <p>
                Da montagem de robôs à inteligência artificial na educação:
                conheça as experiências de aprendizagem nas oficinas.
              </p>
            </div>
            <EducationActivities />

          </div>
        </section>

        <section
          id="territorio-educacao"
          className="edu-territory"
          aria-labelledby="edu-territory-title"
        >
          <div className="container">
            <div className="edu-section-heading">
              <div>
                <SectionLabel>EDUCAÇÃO NO MARANHÃO</SectionLabel>
                <h2 id="edu-territory-title">Presença nos municípios</h2>
              </div>
              <p>
                Entre 2023 e 2026, as atividades chegaram a {education.totals.municipalities} municípios. Conheça o alcance das ações em diferentes regiões do Maranhão.
              </p>
            </div>
            <div className="edu-territory-grid">
              <div className="edu-municipalities-panel">
                <div className="edu-territory-stat">
                  <MapPin size={21} aria-hidden="true" />
                  <p>
                    <strong>{education.totals.municipalities}</strong>municípios
                    alcançados
                  </p>
                </div>
                <h3>Ações nos municípios</h3>
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Município</th>
                      <th scope="col">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {education.municipalities.map((city) => (
                      <tr key={city.name}>
                        <th scope="row">{city.name}</th>
                        <td>{city.actions}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <figure className="edu-annual-chart">
                <figcaption>
                  <h3>Ações por ano</h3>
                  <p>{education.period} · Série anual do Eixo Educação</p>
                </figcaption>
                <ol>
                  {education.annual.map((year) => (
                    <li key={year.year}>
                      <span className="edu-annual-value">
                        {year.actions}
                        <span className="sr-only"> ações em {year.year}</span>
                      </span>
                      <div className="edu-annual-track" aria-hidden="true">
                        <span
                          className={
                            year.actions === annualMaximum
                              ? "is-peak"
                              : undefined
                          }
                          style={{
                            height: `${(year.actions / annualMaximum) * 100}%`,
                          }}
                        />
                      </div>
                      <span className="edu-annual-year">{year.year}</span>
                    </li>
                  ))}
                </ol>
              </figure>
            </div>

          </div>
        </section>

        <section className="edu-school-story" aria-labelledby="edu-story-title">
          <div className="container edu-story-grid">
            <div>
              <SectionLabel>EM SALA DE AULA · SANTA LUZIA</SectionLabel>
              <h2 id="edu-story-title">Do desafio de criação à robótica</h2>
              <p className="edu-story-intro">
                Em dois dias, duas escolas de Santa Luzia receberam atividades
                do Inova Maranhão.
              </p>
              <div className="edu-ribamar-note">
                <span className="small-label">SÃO JOSÉ DE RIBAMAR</span>
                <p>A criação de jogos também faz parte das oficinas realizadas no município.</p>
              </div>
            </div>
            <div>
              <ol className="edu-story-timeline">
                {education.schoolStory.map((event) => (
                  <li key={event.dateTime}>
                    <time dateTime={event.dateTime}>
                      <CalendarDays size={15} aria-hidden="true" />
                      {event.date}
                    </time>
                    <h3>{event.title}</h3>
                    <p className="edu-story-school">{event.school}</p>
                    <p>{event.description}</p>
                  </li>
                ))}
              </ol>

            </div>
          </div>
        </section>

        <div className="container"><RegionalAxisContribution axisId="educacao" /></div>
        <PhotoGallery gallery={galleries.educacao} id="galeria-educacao" />

      </main>
      <Footer />
    </>
  );
}
