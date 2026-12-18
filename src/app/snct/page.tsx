import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, FlaskConical } from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PhotoGallery } from "@/components/photo-gallery";
import { SnctEditions } from "@/components/snct-editions";
import { SectionLabel } from "@/components/ui";
import { snctGallery } from "@/content/snct";
import "@/styles/snct.css";

export const metadata: Metadata = {
  title: "SNCT | Semana Nacional de Ciência e Tecnologia | Inova Maranhão",
  description: "Conheça a SNCT no Maranhão: temas e trajetória de 2023 a 2025, oficinas, mostras científicas, números, espaços e fotos das edições de 2023, 2024 e 2025.",
};

export default function SnctPage() {
  return (
    <><Header /><main id="conteudo" className="snct-page" tabIndex={-1}>
      <section className="snct-hero" aria-labelledby="page-title">
        <div className="container snct-hero-grid">
          <div><SectionLabel>SNCT · MARANHÃO</SectionLabel><h1 id="page-title">Semana Nacional de Ciência e Tecnologia</h1><p className="snct-hero-subtitle">Conhecimento que desperta a curiosidade e abre novos caminhos.</p><p className="snct-hero-description">Escolas, universidades, instituições de pesquisa e a comunidade se encontram para experimentar a ciência. No Maranhão, a SNCT conecta oficinas, exposições e projetos estudantis em uma programação de divulgação científica coordenada pela SECTI.</p><div className="snct-hero-actions"><a className="button button-yellow" href="#edicoes-snct">Explore as edições<ArrowDown size={18} aria-hidden="true" /></a><a className="text-link" href="#galeria-snct">Veja a galeria<ArrowUpRight size={17} aria-hidden="true" /></a></div></div>
          <figure className="snct-hero-photo"><Image src="/images/snct/2025-escolas.webp" alt="Estudantes de escola pública reunidos diante do painel da 22ª Semana Nacional de Ciência e Tecnologia" fill preload sizes="(max-width: 760px) calc(100vw - 40px), 640px" /><figcaption><FlaskConical size={17} aria-hidden="true" />Ciência feita com as pessoas</figcaption></figure>
        </div>
      </section>

      <section className="snct-history" id="edicoes-snct" aria-labelledby="snct-history-title"><div className="container"><div className="snct-section-heading"><div><SectionLabel>TRAJETÓRIA NO MARANHÃO</SectionLabel><h2 id="snct-history-title">Cada edição, novas descobertas</h2></div><p>Escolha uma edição para ver o tema, os números, os espaços e as fotos de cada SNCT no Maranhão.</p></div><SnctEditions /></div></section>

      <PhotoGallery gallery={snctGallery} id="galeria-snct" />
    </main><Footer /></>
  );
}
