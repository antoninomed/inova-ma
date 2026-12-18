import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, CalendarDays, Check, Flag, Globe2, Landmark, MapPin } from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { OfficialMark } from "@/components/official-mark";
import { PhotoGallery } from "@/components/photo-gallery";
import { SectionLabel } from "@/components/ui";
import { officialBrands } from "@/content/brands";
import { casaraoTech as casarao, casaraoGallery } from "@/content/casarao";
import "@/styles/locomotiva-impact.css";
import "@/styles/casarao-tech.css";

export const metadata: Metadata = {
  title: "Casarão Tech Renato Archer | Inova Maranhão",
  description: casarao.description,
};

const indicators = [
  { value: "2018", label: "Ano de inauguração", Icon: CalendarDays },
  { value: "1º", label: "Hub público de inovação do Maranhão", Icon: Flag },
  { value: "3", label: "ODS da ONU ligados à experiência", Icon: Globe2 },
];

const sources = [
  { label: "SECTI", href: casarao.sources.secti },
  { label: "Fundação Sousândrade · 2018", href: casarao.sources.fsadu },
  { label: "Plataforma ODS · ONU", href: casarao.sources.onu },
];

export default function CasaraoTechPage() {
  return (
    <>
      <Header />
      <main id="conteudo" className="hub-page casarao-page" tabIndex={-1}>
        <section className="hub-hero" aria-labelledby="page-title">
          <div className="container">
            <div className="hub-hero-grid">
              <div className="hub-hero-copy">
                <SectionLabel>INOVA MARANHÃO · SÃO LUÍS</SectionLabel>
                <h1 id="page-title">Casarão Tech<br />Renato Archer</h1>
                <p className="hub-hero-subtitle">Ideias que encontram espaço para crescer.</p>
                <div className="hub-hero-description">
                  {casarao.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
                <div className="hub-hero-actions">
                  <a href="#espacos" className="button button-yellow">
                    Conheça os espaços
                    <ArrowDown size={18} aria-hidden="true" />
                  </a>
                  <a href="#galeria-casarao" className="text-link">
                    Veja as fotos
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </div>
                <Link href="/parque-tecnologico" className="hub-park-connection">
                  Integra o Parque Tecnológico Renato Archer
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
              <figure className="hub-hero-photo casarao-hero-photo">
                <Image src={casarao.cover.src} alt={casarao.cover.alt} fill preload sizes="(max-width: 760px) calc(100vw - 40px), 600px" />
                <figcaption>
                  <Check aria-hidden="true" size={16} />
                  Primeiro hub público de inovação do Maranhão
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="casarao-highlights" aria-labelledby="casarao-highlights-title">
          <div className="container">
            <div className="casarao-section-heading">
              <SectionLabel>TRAJETÓRIA E IMPACTO</SectionLabel>
              <h2 id="casarao-highlights-title">Um hub público pioneiro</h2>
              <p>Desde 2018, o Casarão aproxima empreendedores, empresas e talentos da inovação no coração de São Luís.</p>
            </div>
            <dl className="casarao-indicators">
              {indicators.map(({ value, label, Icon }) => (
                <div key={label}>
                  <dt><Icon size={23} strokeWidth={1.5} aria-hidden="true" />{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="hub-spaces casarao-spaces" id="espacos" aria-labelledby="casarao-spaces-title">
          <div className="container">
            <div className="hub-section-intro">
              <div>
                <SectionLabel>ESTRUTURA A SERVIÇO DA INOVAÇÃO</SectionLabel>
                <h2 id="casarao-spaces-title">Da ideia à experimentação</h2>
              </div>
              <p>Laboratórios maker e kids, coworking, auditório e salas de reunião e treinamento apoiam startups e empreendedores digitais com incubação, mentorias e pré-aceleração.</p>
            </div>
            <div className="hub-spaces-grid">
              {casarao.spaces.map((space) => (
                <article className="hub-space-card" key={space.id} aria-labelledby={`casarao-space-${space.id}`}>
                  <div className="hub-space-photo">
                    <Image src={space.image} alt={space.alt} fill sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 960px) 50vw, 600px" />
                  </div>
                  <div className="hub-space-content">
                    <span className="small-label">{space.category}</span>
                    <h3 id={`casarao-space-${space.id}`}>{space.title}</h3>
                    <p>{space.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="hub-visit" id="conexoes" aria-labelledby="casarao-visit-title">
          <div className="container">
            <div className="hub-visit-panel">
              <div className="hub-visit-heading">
                <h2 id="casarao-visit-title">Inovação com propósito</h2>
                <p>A experiência do Casarão está registrada na plataforma de parcerias para os Objetivos de Desenvolvimento Sustentável da ONU, com educação tecnológica, apoio ao empreendedorismo e design thinking aplicado à saúde pública.</p>
                <Link className="button button-yellow" href="/parque-tecnologico/#ecossistema">
                  Conheça o Parque Tecnológico
                  <ArrowUpRight aria-hidden="true" size={19} />
                </Link>
              </div>
              <dl className="hub-contact-details">
                <div>
                  <dt><MapPin aria-hidden="true" size={18} />Localização</dt>
                  <dd>Centro Histórico de São Luís</dd>
                </div>
                <div>
                  <dt><CalendarDays aria-hidden="true" size={18} />Inauguração</dt>
                  <dd>19 de janeiro de 2018</dd>
                </div>
                <div>
                  <dt><Landmark aria-hidden="true" size={18} />Homenagem</dt>
                  <dd>Renato Archer, maranhense e primeiro ministro da Ciência e Tecnologia do Brasil</dd>
                </div>
                <div>
                  <dt><Globe2 aria-hidden="true" size={18} />Objetivos de Desenvolvimento Sustentável</dt>
                  <dd>
                    ODS 3, 4 e 17
                    <a href={casarao.sources.onu} className="hub-contact-link casarao-ods-link" target="_blank" rel="noopener noreferrer">
                      Ver na plataforma da ONU
                      <ArrowUpRight aria-hidden="true" size={15} />
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
            <p className="hub-source">
              Informações e fotos:{" "}
              {sources.map((source, index) => (
                <span key={source.href}>
                  {index > 0 && " · "}
                  <a href={source.href} target="_blank" rel="noopener noreferrer">
                    {source.label}
                    <ArrowUpRight aria-hidden="true" size={12} />
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </span>
              ))}
            </p>
          </div>
        </section>

        <PhotoGallery gallery={casaraoGallery} id="galeria-casarao" />

        <section className="hub-partners" aria-label="Rede institucional">
          <div className="container">
            <div className="hub-institutional-marks casarao-marks" role="group" aria-label="Rede institucional">
              <Link className="hub-network-mark hub-network-park" href="/parque-tecnologico" aria-label="Conheça o Parque Tecnológico Renato Archer">
                <OfficialMark asset={officialBrands.parque} decorative />
              </Link>
              <div className="hub-network-mark hub-network-government">
                <OfficialMark asset={officialBrands.secti} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
