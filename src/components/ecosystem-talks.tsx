import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ecosystemTalks } from "@/content/ecossistema";
import { SectionLabel } from "./ui";

const { papoTech, inovaTalks } = ecosystemTalks;

type Photo = { src: string; alt: string; caption: string };

function Photos({ photos }: { photos: readonly Photo[] }) {
  return <ul className="eco-conv-photos">{photos.map((photo) => <li key={photo.src}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 50vw, 260px" /><span>{photo.caption}</span></li>)}</ul>;
}

/** Papo Tech e Inova Talks em um único destaque, no padrão do Mapeamento e da Newsletter. */
export function EcosystemTalks() {
  return <div className="eco-zone eco-zone-conversas">
    <section id="conversas-ecossistema" aria-labelledby="eco-conv-title">
      <div className="eco-zone-banner"><div className="container">
        <div className="eco-cover">
          <div className="eco-cover-meta"><span>Destaque 03</span><span>Podcast e encontros</span></div>
          <span className="eco-conv-logos">
            <Image src={papoTech.logo.src} alt="Papo Tech" width={papoTech.logo.width} height={papoTech.logo.height} className="eco-conv-papo-logo" />
            <span className="eco-cover-plate"><Image src={inovaTalks.logo.src} alt="Inova Talks" width={inovaTalks.logo.width} height={inovaTalks.logo.height} /></span>
          </span>
          <p className="eco-cover-fullname">As conversas do ecossistema de inovação do Maranhão</p>
        </div>
        <div className="eco-zone-intro">
          <div className="eco-zone-copy"><SectionLabel>CONVERSAS DO ECOSSISTEMA</SectionLabel><h2 id="eco-conv-title">Ouvir quem faz a inovação acontecer</h2><p>No Papo Tech, agentes do ecossistema contam trajetórias e debatem inovação, tecnologia e empreendedorismo em um podcast gravado ao vivo. No Inova Talks, mercado, governo e universidades encontram a sociedade em talks, minicursos, pitches e cultura.</p></div>
          <figure className="eco-talk-photo"><Image src={papoTech.photo.src} alt={papoTech.photo.alt} fill sizes="(max-width: 960px) calc(100vw - 40px), 600px" /><figcaption>{papoTech.photo.caption}</figcaption></figure>
        </div>
      </div></div>

      <div className="eco-zone-body"><div className="container">
        <div className="eco-conv-grid">
          <article className="eco-conv-card eco-conv-papo" id={papoTech.id} aria-labelledby="eco-conv-papo-title">
            <div className="eco-conv-head"><span className="eco-conv-kind">{papoTech.tagline}</span><h3 id="eco-conv-papo-title">Papo Tech</h3></div>
            <dl className="eco-conv-metrics">{papoTech.metrics.map((metric) => <div key={metric.label}><dd>{metric.value}</dd><dt>{metric.label}</dt></div>)}</dl>
            <Photos photos={papoTech.gallery.slice(0, 3)} />
          </article>

          <article className="eco-conv-card eco-conv-talks" id={inovaTalks.id} aria-labelledby="eco-conv-talks-title">
            <div className="eco-conv-head"><span className="eco-conv-kind">{inovaTalks.tagline}</span><h3 id="eco-conv-talks-title">Inova Talks</h3></div>
            <dl className="eco-conv-metrics"><div><dd>{inovaTalks.metrics[0].value}</dd><dt>{inovaTalks.metrics[0].label}</dt></div><div className="eco-conv-formats"><dd>{inovaTalks.formats.length}</dd><dt>formatos: {inovaTalks.formats.join(", ").toLocaleLowerCase("pt-BR")}</dt></div></dl>
            <Photos photos={inovaTalks.gallery} />
            <a className="text-link" href={inovaTalks.url} target="_blank" rel="noopener noreferrer">Conheça o Inova Talks<ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></a>
          </article>
        </div>
      </div></div>
    </section>
  </div>;
}
