import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, CalendarDays, FlaskConical, GraduationCap, Handshake, Lightbulb, MessagesSquare, Wrench } from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PhotoGallery } from "@/components/photo-gallery";
import { SnctEditions } from "@/components/snct-editions";
import { SectionLabel } from "@/components/ui";
import { snct, snctGallery } from "@/content/snct";
import "@/styles/snct.css";

export const metadata: Metadata = {
  title: "SNCT | Semana Nacional de Ciência e Tecnologia | Inova Maranhão",
  description: "Conheça a SNCT no Maranhão: temas e trajetória de 2023 a 2025, oficinas, mostras científicas, destaques da edição de 2025 e galeria de fotos.",
};

const activityIcons = { maker: Wrench, research: FlaskConical, dialogue: MessagesSquare, school: GraduationCap };

export default function SnctPage() {
  return (
    <><Header /><main id="conteudo" className="snct-page" tabIndex={-1}>
      <section className="snct-hero" aria-labelledby="page-title">
        <div className="container snct-hero-grid">
          <div><SectionLabel>SNCT · MARANHÃO</SectionLabel><h1 id="page-title">Semana Nacional de Ciência e Tecnologia</h1><p className="snct-hero-subtitle">Conhecimento que desperta a curiosidade e abre novos caminhos.</p><p className="snct-hero-description">Escolas, universidades, instituições de pesquisa e a comunidade se encontram para experimentar a ciência. No Maranhão, a SNCT conecta oficinas, exposições e projetos estudantis em uma programação de divulgação científica coordenada pela SECTI.</p><div className="snct-hero-actions"><a className="button button-yellow" href="#resultados-snct">Explore os destaques<ArrowDown size={18} aria-hidden="true" /></a><a className="text-link" href="#galeria-snct">Veja a galeria<ArrowUpRight size={17} aria-hidden="true" /></a></div></div>
          <figure className="snct-hero-photo"><Image src="/images/snct/encontro-formacao.webp" alt="Estudantes e participantes reunidos em um encontro de formação da SNCT no Maranhão" fill preload sizes="(max-width: 760px) calc(100vw - 40px), 640px" /><figcaption><FlaskConical size={17} aria-hidden="true" />Ciência feita com as pessoas</figcaption></figure>
        </div>
      </section>

      <section className="snct-results" id="resultados-snct" aria-labelledby="snct-results-title"><div className="container"><div className="snct-section-heading"><div><SectionLabel>EM DESTAQUE · 2025</SectionLabel><h2 id="snct-results-title">Conexões que fortalecem a ciência</h2></div><p>A 22ª edição reuniu instituições e o público no Centro de Convenções da UFMA, em São Luís, de 21 a 24 de outubro.</p></div><dl className="snct-metrics"><div><dt><Handshake size={20} aria-hidden="true" />Instituições parceiras</dt><dd>{snct.totals2025.partners}</dd></div><div><dt><CalendarDays size={20} aria-hidden="true" />Dias de programação</dt><dd>{snct.totals2025.days}</dd></div><div><dt><Lightbulb size={20} aria-hidden="true" />Editais anunciados na abertura</dt><dd>{snct.totals2025.calls}</dd></div></dl></div></section>

      <section className="snct-experiences" aria-labelledby="snct-experiences-title"><div className="container"><div className="snct-section-heading"><div><SectionLabel>DESCOBERTAS NA PRÁTICA</SectionLabel><h2 id="snct-experiences-title">Da curiosidade à experiência</h2></div><p>Um encontro para aprender, compartilhar ideias e reconhecer a ciência que faz parte da nossa vida.</p></div><div className="snct-activity-grid">{snct.activities.map(activity => { const Icon = activityIcons[activity.id]; return <article key={activity.id}><Icon size={28} strokeWidth={1.4} aria-hidden="true" /><h3>{activity.title}</h3><p>{activity.description}</p></article>; })}</div></div></section>

      <section className="snct-history" id="edicoes-snct" aria-labelledby="snct-history-title"><div className="container"><div className="snct-section-heading"><div><SectionLabel>TRAJETÓRIA NO MARANHÃO</SectionLabel><h2 id="snct-history-title">Cada edição, novas descobertas</h2></div><p>Explore os temas e os espaços que conectam a ciência ao território maranhense.</p></div><SnctEditions /></div></section>

      <section className="snct-funding" aria-labelledby="snct-funding-title"><div className="container"><div className="snct-funding-intro"><SectionLabel>FOMENTO À PESQUISA · 2025</SectionLabel><h2 id="snct-funding-title"><span>R$ 10,5 milhões</span> em oportunidades para a ciência</h2><p>Na abertura da SNCT 2025, a FAPEMA anunciou três editais para apoiar pesquisa, inovação tecnológica e preservação cultural.</p></div><div className="snct-funding-grid">{snct.funding.map(item => <article key={item.title}><strong>{item.value}</strong><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></div></section>

      <section className="snct-projects" aria-labelledby="snct-projects-title"><div className="container"><div className="snct-section-heading"><div><SectionLabel>HISTÓRIAS QUE INSPIRAM · 2025</SectionLabel><h2 id="snct-projects-title">Ideias que encontram o público</h2></div><p>A pesquisa ganha novas conexões quando sai do laboratório e conversa com a sociedade.</p></div><div className="snct-project-grid">{snct.highlights.map(item => <article key={item.title}><div className="snct-project-photo"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 760px) calc(100vw - 40px), 620px" /></div><div className="snct-project-copy"><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div></div></section>

      <PhotoGallery gallery={snctGallery} id="galeria-snct" />
    </main><Footer /></>
  );
}
