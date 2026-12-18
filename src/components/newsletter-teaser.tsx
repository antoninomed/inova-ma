import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { newsletter } from "@/content/newsletter";
import { NewsletterCover } from "./newsletter-cover";
import { SectionLabel } from "./ui";
import "@/styles/newsletter.css";

/** Zona da Newsletter na página do Eixo Ecossistema (mesmo padrão das zonas Trilhas/PISIM). */
export function NewsletterTeaser() {
  const { current, editions } = newsletter;
  const recent = editions.slice(0, 3);
  return <div className="eco-zone eco-zone-news"><section id="newsletter-ecossistema" aria-labelledby="nl-teaser-title">
    <div className="eco-zone-banner"><div className="container">
      <div className="eco-cover"><div className="eco-cover-meta"><span>Destaque 02</span><span>{editions.length + 1} edições desde 2025</span></div><span className="eco-lockup eco-cover-lockup"><span className="eco-news-mark" aria-hidden="true">NEWS<br />LETTER</span><span className="eco-lockup-name">Newsletter</span></span><p className="eco-cover-fullname">Newsletter do Ecossistema Maranhense</p></div>
      <div className="eco-zone-intro">
        <div className="eco-zone-copy">
          <SectionLabel>NEWSLETTER DO ECOSSISTEMA</SectionLabel>
          <h2 id="nl-teaser-title">O que move a inovação no Maranhão, edição por edição</h2>
          <p>Editais abertos, eventos e histórias de quem faz o ecossistema acontecer. Leia a edição atual ou volte às anteriores.</p>
          <div className="nl-actions">
            <a className="button button-yellow" href={current.url} target="_blank" rel="noopener noreferrer">Ler a edição atual<ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></a>
            <Link className="text-link" href="/newsletter">Ver todas as edições<ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
        <NewsletterCover />
      </div>
    </div></div>
    <div className="eco-zone-body"><div className="container">
      <div className="eco-subheading"><h3>Edições anteriores</h3><Link className="text-link" href="/newsletter">Ver o acervo completo<ArrowUpRight size={17} aria-hidden="true" /></Link></div>
      <ul className="nl-grid eco-news-grid">{recent.map(edition => <li key={edition.url}>
        <a className="nl-card" href={edition.url} target="_blank" rel="noopener noreferrer">
          <span className="nl-card-photo"><Image src={edition.image.src} alt={edition.image.alt} fill sizes="(max-width: 760px) 124px, 380px" /></span>
          <span className="nl-card-body"><span className="nl-card-date">{edition.date}</span><span className="nl-card-title">{edition.title}</span><span className="nl-card-cta">Ler edição<ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></span></span>
        </a>
      </li>)}</ul>
    </div></div>
  </section></div>;
}
