import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Building2,
  Check,
  Handshake,
  Landmark,
  MapPin,
  Network,
  Rocket,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ParqueTimeline } from "@/components/parque-timeline";
import { SectionLabel } from "@/components/ui";
import { parqueTecnologico as park } from "@/content/parque";
import { PhotoGallery } from "@/components/photo-gallery";
import { galleries } from "@/content/galleries";
import "@/styles/parque-tecnologico.css";

export const metadata: Metadata = {
  title: "Parque Tecnológico Renato Archer | Inova Maranhão",
  description:
    "Conheça o Parque Tecnológico Renato Archer: trajetória de 2022 a 2026, financiamento FINEP, ecossistema de inovação e metas estratégicas para 2026–2030.",
};

const priorityIcons = [Building2, Handshake, Rocket];

export default function ParqueTecnologicoPage() {
  return (
    <>
      <Header />
      <main id="conteudo" className="ptra-page" tabIndex={-1}>
        <section className="hub-hero ptra-hero" aria-labelledby="page-title">
          <div className="container">
            <div className="hub-hero-grid">
              <div className="hub-hero-copy">
                <SectionLabel>SÃO LUÍS · MARANHÃO</SectionLabel>
                <h1 id="page-title">
                  Parque Tecnológico <span>Renato Archer</span>
                </h1>
                <p className="hub-hero-subtitle">
                  Polo impulsionador da tecnologia
                </p>
                <div className="hub-hero-description">
                  <p>
                    No Centro Histórico de São Luís, pesquisa, empreendedorismo
                    e qualificação se conectam para desenvolver o ecossistema de
                    inovação do Maranhão.
                  </p>
                  <p>
                    Uma rede de instituições, empresas e ambientes de inovação
                    que aproxima o patrimônio histórico das oportunidades do
                    futuro.
                  </p>
                </div>
                <div className="ptra-hero-actions">
                  <a className="button button-yellow" href="#trajetoria">
                    Explore a trajetória
                    <ArrowDown size={17} aria-hidden="true" />
                  </a>
                  <a className="text-link" href="#projeto">
                    Conheça o projeto
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <figure className="hub-hero-photo ptra-hero-photo">
                <Image
                  src="/images/environments/parque-tecnologico.jpg"
                  alt="Pesquisador utilizando um microscópio em laboratório, com análise de imagens no computador"
                  fill
                  sizes="(max-width: 760px) calc(100vw - 40px), 600px"
                  preload
                />
                <figcaption>
                  <span className="ptra-photo-mark">
                    <Network size={22} aria-hidden="true" />
                  </span>
                  <span>
                    Ciência que conecta.
                    <strong>Inovação que transforma.</strong>
                  </span>
                </figcaption>
              </figure>
            </div>
            <div className="ptra-hero-footnote">
              <span>
                <Landmark size={16} aria-hidden="true" />
                Instituído em 18 de outubro de 2022
              </span>
              <span>Decreto nº 37.958</span>
            </div>
          </div>
        </section>

        <section
          className="ptra-trajectory"
          id="trajetoria"
          aria-labelledby="ptra-trajectory-title"
        >
          <div className="container">
            <div className="ptra-section-heading">
              <div>
                <SectionLabel>NOSSA TRAJETÓRIA</SectionLabel>
                <h2 id="ptra-trajectory-title">Cada marco, um novo avanço.</h2>
              </div>
              <p>
                Da criação do Parque à execução do convênio FINEP. Explore os
                acontecimentos que constroem essa história.
              </p>
            </div>
            <ParqueTimeline />

          </div>
        </section>

        <section
          className="ptra-project"
          id="projeto"
          aria-labelledby="ptra-project-title"
        >
          <div className="container">
            <div className="ptra-section-heading">
              <div>
                <SectionLabel>ESTRUTURA DE FINANCIAMENTO</SectionLabel>
                <h2 id="ptra-project-title">Investimento para ir além.</h2>
              </div>
              <p>
                Recursos do FNDCT/Finep e do Governo do Maranhão para fortalecer
                o Parque Tecnológico.
              </p>
            </div>
            <div className="ptra-funding-panel">
              <div className="ptra-funding-total">
                <span className="ptra-approval">
                  <Check size={15} aria-hidden="true" />
                  Projeto contemplado pela FINEP
                </span>
                <p className="small-label">VALOR TOTAL DO PROJETO</p>
                <p className="ptra-total-value">{park.funding.total}</p>
                <p className="ptra-funding-call">Chamada Pública 01/2024</p>
              </div>
              <div className="ptra-funding-breakdown">
                <div
                  className="ptra-funding-bar"
                  role="img"
                  aria-label="FINEP: 90% do aporte. Governo do Maranhão: contrapartida de aproximadamente 10%."
                />
                <dl>
                  <div>
                    <dt>
                      <span className="ptra-funding-key" />
                      FINEP <span>90% do aporte</span>
                    </dt>
                    <dd>{park.funding.finep}</dd>
                  </div>
                  <div>
                    <dt>
                      <span className="ptra-funding-key ptra-funding-key-state" />
                      Governo do Maranhão <span>Contrapartida</span>
                    </dt>
                    <dd>{park.funding.state}</dd>
                  </div>
                </dl>
              </div>
            </div>
            <div className="ptra-priorities-heading">
              <h3>Eixos de investimento prioritário</h3>
              <span>Três frentes. Um ecossistema mais forte.</span>
            </div>
            <div className="ptra-priorities">
              {park.priorities.map((priority, index) => {
                const Icon = priorityIcons[index];
                return (
                  <article key={priority.title} className="ptra-priority">
                    <span className="ptra-priority-icon">
                      <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="ptra-priority-number">0{index + 1}</span>
                    <h3>{priority.title}</h3>
                    <p>{priority.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          className="ptra-goals"
          id="metas"
          aria-labelledby="ptra-goals-title"
        >
          <div className="container">
            <div className="ptra-section-heading">
              <div>
                <SectionLabel>HORIZONTE 2026–2030</SectionLabel>
                <h2 id="ptra-goals-title">O futuro que queremos construir.</h2>
              </div>
              <p>
                Metas estratégicas para ampliar oportunidades, atrair negócios e
                dar novos usos ao patrimônio histórico.
              </p>
            </div>
            <div className="ptra-goals-grid">
              {park.goals.map((goal) => (
                <article className="ptra-goal" key={goal.title}>
                  <span className="ptra-goal-value">{goal.value}</span>
                  <h3>{goal.title}</h3>
                  <p>{goal.description}</p>
                </article>
              ))}
            </div>

          </div>
        </section>

        <section
          className="ptra-ecosystem"
          id="ecossistema"
          aria-labelledby="ptra-ecosystem-title"
        >
          <div className="container">
            <div className="ptra-ecosystem-grid">
              <div className="ptra-ecosystem-copy">
                <SectionLabel>ECOSSISTEMA DE INOVAÇÃO</SectionLabel>
                <h2 id="ptra-ecosystem-title">Conexões que ocupam a cidade.</h2>
                <p>
                  O Centro Histórico de São Luís reúne ambientes de pesquisa,
                  educação, empreendedorismo e inovação. Conheça as instituições
                  e os espaços apresentados no mapa do Parque.
                </p>
                <ul
                  className="ptra-partners"
                  aria-label="Instituições e ambientes apresentados no ecossistema"
                >
                  {park.partners.map((partner) => (
                    <li key={partner}>
                      {partner === "Locomotiva Hub" ? (
                        <Link href="/locomotiva-hub">
                          {partner}
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </Link>
                      ) : (
                        <span>{partner}</span>
                      )}
                    </li>
                  ))}
                </ul>
                <Link href="/locomotiva-hub" className="text-link">
                  Conheça a Locomotiva Hub
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </div>
              <figure className="ptra-map">
                <div className="ptra-map-image">
                  <Image
                    src="/images/parque/mapa-ecossistema.webp"
                    alt="Mapa do Centro Histórico de São Luís apresentado no PDF, com a localização da Locomotiva Hub, Agência Marandu, Casarão Tech e instituições de ensino"
                    fill
                    sizes="(max-width: 960px) calc(100vw - 40px), 650px"
                  />
                </div>
                <figcaption>
                  <MapPin size={16} aria-hidden="true" />
                  <span>
                    Centro Histórico · São Luís, MA

                  </span>
                  <a
                    href="/images/parque/mapa-ecossistema.webp"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ampliar mapa do ecossistema (abre em nova aba)"
                  >
                    <ArrowUpRight size={19} aria-hidden="true" />
                  </a>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <PhotoGallery gallery={galleries["parque-tecnologico"]} id="galeria-parque" />

      </main>
      <Footer />
    </>
  );
}
