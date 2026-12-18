import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight, Mail } from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { NewsletterEditions } from "@/components/newsletter-editions";
import { NewsletterCover } from "@/components/newsletter-cover";
import { SectionLabel } from "@/components/ui";
import { newsletter } from "@/content/newsletter";
import "@/styles/newsletter.css";

export const metadata: Metadata = {
  title: "Newsletter do Ecossistema | Eixo Ecossistema | Inova Maranhão",
  description: "Editais, eventos e conquistas do ecossistema de inovação maranhense, reunidos desde agosto de 2025. Leia a edição atual e as anteriores.",
};

export default function NewsletterPage() {
  const { current, hero } = newsletter;
  return <><Header /><main id="conteudo" className="axis-page nl-page eco-zone-news" tabIndex={-1}>
    <section className="nl-hero" aria-labelledby="page-title"><div className="container">
      <Link className="nl-back-link" href="/eixos/ecossistema#newsletter-ecossistema"><ArrowLeft size={15} aria-hidden="true" />Eixo Ecossistema</Link>
      <div className="nl-masthead">
        <div className="nl-masthead-meta"><span>Newsletter do ecossistema</span><span>{newsletter.editions.length + 1} edições desde 2025</span></div>
        <div className="nl-masthead-lockup"><span className="eco-news-mark" aria-hidden="true">NEWS<br />LETTER</span><h1 id="page-title">Newsletter</h1></div>
        <p>Newsletter do Ecossistema Maranhense</p>
      </div>
      <div className="nl-hero-grid">
        <div className="nl-hero-copy">
          <SectionLabel>INOVAÇÃO QUE VIRA NOTÍCIA</SectionLabel>
          <h2>Todas as histórias da nossa rede</h2>
          <p>Editais abertos, eventos e conquistas de quem faz a inovação acontecer no Maranhão. Acompanhe a edição atual e explore as histórias que já passaram por aqui.</p>
          <div className="nl-actions">
            <a className="button button-yellow" href={current.url} target="_blank" rel="noopener noreferrer">Ler a edição atual<ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></a>
            <a className="text-link" href="#edicoes">Explorar as edições<ArrowDown size={17} aria-hidden="true" /></a>
          </div>
          <a className="nl-email-link" href="#receba"><Mail size={16} aria-hidden="true" />Receba as próximas edições por e-mail</a>
        </div>
        <NewsletterCover preload />
      </div>
    </div></section>

    <section className="nl-current" id="atual" aria-labelledby="nl-current-title"><div className="container nl-current-grid">
      <figure className="nl-current-figure">
        <span className="nl-current-photo"><Image src={hero.src} alt={hero.alt} fill sizes="(max-width: 960px) calc(100vw - 40px), 560px" /></span>
        <figcaption>{hero.caption}</figcaption>
      </figure>
      <div className="nl-current-copy">
        <SectionLabel>EDIÇÃO ATUAL · {current.date.toLocaleUpperCase("pt-BR")}</SectionLabel>
        <h2 id="nl-current-title">{current.headline}</h2>
        <ul className="nl-highlights">{current.highlights.map(item => <li key={item.title}><strong>{item.title}</strong><span>{item.description}</span></li>)}</ul>
        <a className="button button-yellow" href={current.url} target="_blank" rel="noopener noreferrer">Ler a edição atual<ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></a>
      </div>
    </div></section>

    <section className="nl-editions" id="edicoes" aria-labelledby="nl-editions-title"><div className="container">
      <div className="nl-editions-heading"><div><SectionLabel>EDIÇÕES ANTERIORES</SectionLabel><h2 id="nl-editions-title">Volte no tempo com a gente</h2></div><p>Cada edição, um novo capítulo da inovação maranhense. Explore o nosso acervo.</p></div>
      <NewsletterEditions editions={newsletter.editions} />
    </div></section>

    <section className="nl-signup" id="receba" aria-labelledby="nl-signup-title"><div className="container nl-signup-grid">
      <div><SectionLabel>RECEBA POR E-MAIL</SectionLabel><h2 id="nl-signup-title">A próxima edição pode chegar direto para você</h2><p>Quem está no Mapeamento do Ecossistema de Inovação do Maranhão recebe a newsletter no e-mail. Cadastre-se e faça parte da rede.</p></div>
      <a className="button button-yellow" href={newsletter.signupUrl} target="_blank" rel="noopener noreferrer">Cadastrar no mapeamento<ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></a>
    </div></section>
  </main><Footer /></>;
}
