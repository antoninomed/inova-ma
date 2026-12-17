import Image from "next/image";
import {
  Bot,
  CalendarDays,
  GraduationCap,
  Handshake,
  Printer,
  Rocket,
  Sparkles,
  Star,
  Trophy,
  UsersRound,
} from "lucide-react";
import { locomotivaHub as hub } from "@/content/locomotiva";
import { SectionLabel } from "./ui";

const number = new Intl.NumberFormat("pt-BR");
const highlightIcons = {
  robotics: Bot,
  printing: Printer,
  visits: UsersRound,
  immersions: Sparkles,
};
const achievementIcons = {
  reference: Star,
  connections: Handshake,
  entrepreneurship: Rocket,
  inclusion: GraduationCap,
  award: Trophy,
};
const annualMaximum = Math.max(...hub.impact.annual.map((year) => year.people));

export function LocomotivaResults() {
  return (
    <>
      <section
        id="impacto"
        className="hub-impact"
        aria-labelledby="hub-impact-title"
      >
        <div className="container">
          <div className="hub-section-intro">
            <div>
              <SectionLabel>
                RESULTADOS E ALCANCE · {hub.impact.period}
              </SectionLabel>
              <h2 id="hub-impact-title">Locomotiva Hub em números</h2>
            </div>
            <p>
              Oficinas, visitas e imersões aproximam pessoas da tecnologia.
              Conheça o alcance das ações realizadas entre 2023 e 2026.
            </p>
          </div>
          <div className="hub-impact-summary">
            <dl>
              <div>
                <dt>Pessoas alcançadas</dt>
                <dd>{number.format(hub.impact.people)}</dd>
              </div>
              <div>
                <dt>Ações realizadas</dt>
                <dd>
                  {number.format(hub.impact.actionsMinimum)}
                  <span>+</span>
                </dd>
              </div>
            </dl>
            
          </div>
          <div className="hub-annual-heading">
            <h3>Alcance por ano</h3>
            <p>Pessoas e ações ao longo deste percurso.</p>
          </div>
          <div className="hub-annual-layout">
            <div className="hub-annual-grid">
              {hub.impact.annual.map((year) => (
                <article
                  className="hub-year-card"
                  key={year.year}
                  aria-labelledby={`hub-year-${year.year}`}
                >
                  <h4 id={`hub-year-${year.year}`}>{year.year}</h4>
                  <p className="hub-year-people">
                    +{number.format(year.people)}
                  </p>
                  <p className="hub-year-label">Pessoas alcançadas</p>
                  <div className="hub-year-bar" aria-hidden="true">
                    <span
                      style={{
                        width: `${(year.people / annualMaximum) * 100}%`,
                      }}
                    />
                  </div>
                  <p className="hub-year-actions">
                    <CalendarDays size={15} aria-hidden="true" />
                    <strong>+{year.actions}</strong> ações realizadas
                  </p>
                </article>
              ))}
            </div>
            <figure className="hub-report-photo">
              <div>
                <Image
                  src="/images/locomotiva/formacao-secti.webp"
                  alt="Participantes acompanhando uma apresentação e uma atividade de formação na Locomotiva Hub"
                  fill
                  sizes="(max-width: 760px) calc(100vw - 40px), 520px"
                />
              </div>
              <figcaption>
                Formação e troca de conhecimentos na Locomotiva Hub.
              </figcaption>
            </figure>
          </div>
          <div className="hub-highlights-heading">
            <h3>Tecnologia na prática</h3>
            <p>Destaques das atividades de 2023 a 2026.</p>
          </div>
          <dl className="hub-activity-highlights">
            {hub.impact.highlights.map((highlight) => {
              const Icon = highlightIcons[highlight.id];
              return (
                <div key={highlight.id}>
                  <dt>
                    <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                    {highlight.label}
                  </dt>
                  <dd>+{highlight.value}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>
      <section
        id="conquistas"
        className="hub-achievements"
        aria-labelledby="hub-achievements-title"
      >
        <div className="container">
          <div className="hub-section-intro">
            <div>
              <SectionLabel>CONTRIBUIÇÃO AO ECOSSISTEMA</SectionLabel>
              <h2 id="hub-achievements-title">
                Conexões que se tornam oportunidades
              </h2>
            </div>
            <p>
              Formação, inclusão digital e apoio ao empreendedorismo fazem parte
              das conquistas apresentadas pela SECTI.
            </p>
          </div>
          <div className="hub-achievements-grid">
            <figure className="hub-achievement-photo">
              <Image
                src="/images/locomotiva/imersao-secti.webp"
                alt="Participantes de uma imersão trabalhando com notebooks ao redor de uma mesa na Locomotiva Hub"
                fill
                sizes="(max-width: 760px) calc(100vw - 40px), 600px"
              />
              <figcaption>
                Aprendizado e colaboração em uma atividade de imersão.
              </figcaption>
            </figure>
            <ul className="hub-achievement-list">
              {hub.achievements.map((achievement) => {
                const Icon = achievementIcons[achievement.id];
                return (
                  <li key={achievement.id}>
                    <span className="hub-achievement-icon">
                      <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div>
                      <h3>{achievement.title}</h3>
                      <p>{achievement.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
