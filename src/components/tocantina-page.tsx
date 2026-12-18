import Image from "next/image";
import { AxisMark } from "./official-mark";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import data from "@/content/datasecti.json";
import { axes } from "@/content/site";
import { getActionPhotos } from "@/content/action-photos";
import { galleries } from "@/content/galleries";
import { tocantinaHighlights } from "@/content/tocantina";
import { Footer } from "./footer";
import { Header } from "./header";
import { RegionalPanorama } from "./regional-results";
import { SectionLabel } from "./ui";
import { PhotoGallery } from "./photo-gallery";
import { AxisPulse } from "./axis-pulse";
import "@/styles/axis-results.css";
import "@/styles/tocantina.css";

const region = data.regions.imperatriz;
const axis = axes.find(item => item.id === "regiao-tocantina")!;
const number = new Intl.NumberFormat("pt-BR");
const photos = getActionPhotos("regiao-tocantina");
const heroPhoto = photos[0];
const { teacherTraining, hackathon } = tocantinaHighlights;

export function TocantinaPage() {
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex={-1} className="axis-page tocantina-page">
        <section className="data-axis-hero axis-hero" aria-labelledby="page-title">
          <div className="container data-axis-hero-grid">
            <div>
              <div className="data-axis-topline">
                <SectionLabel>EIXO REGIÃO TOCANTINA · INOVA MARANHÃO</SectionLabel>
              </div>
              <h1 id="page-title" className="axis-hero-title"><AxisMark axisId="regiao-tocantina" className="axis-hero-icon" /><span>Região Tocantina</span></h1>
              <p className="data-axis-tagline axis-hero-subtitle">{axis.detail}</p>
              <p>{axis.description[0]}</p>
              <div className="data-axis-actions">
                <a className="button button-yellow" href="#resultados-regiao-tocantina">Conheça os resultados<ArrowDown size={18} aria-hidden="true" /></a>
                <a className="text-link" href="#acoes-regiao-tocantina">Explore as ações<ArrowUpRight size={17} aria-hidden="true" /></a>
              </div>
            </div>
            <div className="tocantina-hero-media">
              <figure className="tocantina-hero-photo"><Image src={heroPhoto.src} alt={heroPhoto.alt} fill preload sizes="(max-width: 760px) calc(100vw - 40px), 600px" style={{ objectPosition: heroPhoto.position }} /><figcaption>{heroPhoto.caption}</figcaption></figure>
              <div className="tocantina-territory">
                <div className="tocantina-map">
                  <Image src="/images/maranhao.svg" alt="Mapa territorial do Maranhão" width={390} height={470} />
                  {axis.locations.map(location => <span key={location.city} className="tocantina-map-dot" style={{ left: `${location.position[0] / 390 * 100}%`, top: `${location.position[1] / 470 * 100}%` }} aria-hidden="true" />)}
                </div>
                <div>
                  <span className="small-label">PRESENÇA NA REGIÃO</span>
                  <h2>Imperatriz e além</h2>
                  <ul>{region.cities.map(city => <li key={city.name}><MapPin size={15} aria-hidden="true" />{city.name}</li>)}</ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="tocantina-highlights" aria-labelledby="tocantina-highlights-title">
          <div className="container">
            <div className="axis-data-heading">
              <SectionLabel>DESTAQUES · 2026</SectionLabel>
              <h2 id="tocantina-highlights-title">Tecnologia para a educação e a saúde</h2>
              <p>Formação de educadores e soluções para o SUS em ações com os eixos do Inova Maranhão.</p>
            </div>
            <div className="tocantina-highlight-grid">
              <article className="tocantina-highlight">
                <span className="small-label">{teacherTraining.label}</span>
                <h3>{teacherTraining.title}</h3>
                <p>{teacherTraining.description}</p>
                <p className="tocantina-highlight-value"><strong>{teacherTraining.value}</strong>{teacherTraining.unit}</p>
                <ul aria-label="Municípios das oficinas">{teacherTraining.cities.map(city => <li key={city}><MapPin size={15} aria-hidden="true" />{city}</li>)}</ul>
              </article>
              <article className="tocantina-highlight tocantina-highlight-dark">
                <span className="small-label">{hackathon.label}</span>
                <h3>{hackathon.title}</h3>
                <p>{hackathon.description}</p>
                <dl>{hackathon.metrics.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
              </article>
            </div>
          </div>
        </section>

        <AxisPulse id="resultados-regiao-tocantina" axisName="Eixo Região Tocantina" stats={{ ...region, annual: region.annual.filter(year => year.actions > 0) }} period={region.period} />

        <PhotoGallery gallery={galleries["regiao-tocantina"]} id="galeria-regiao-tocantina" />

        <section className="tocantina-actions" id="acoes-regiao-tocantina" aria-labelledby="tocantina-actions-title">
          <div className="container">
            <div className="axis-data-heading">
              <SectionLabel>AÇÕES DO EIXO · {region.period}</SectionLabel>
              <h2 id="tocantina-actions-title">Cada ação, uma conexão</h2>
              <p>Conheça as {region.actions} atividades realizadas em Imperatriz, na Região Tocantina e em conexões com outros ecossistemas.</p>
            </div>
            <div className="tocantina-action-list">
              {region.activities.map(activity => (
                <details key={activity.sourceRow} className="tocantina-action">
                  <summary>
                    <span className="tocantina-action-date">{activity.rawDate}</span>
                    <span className="tocantina-action-heading"><span>{activity.type} · {activity.municipality}</span><strong>{activity.title}</strong></span>
                    <span className="tocantina-action-quantity">{activity.quantity === null ? "Participações não informadas" : <><strong>{number.format(activity.quantity)}</strong> participações</>}</span>
                    <span className="tocantina-action-toggle" aria-hidden="true" />
                  </summary>
                  <div className="tocantina-action-body">
                    <dl>
                      <div><dt>Local</dt><dd>{activity.venue}</dd></div>
                      <div><dt>Público</dt><dd>{activity.audience}</dd></div>
                      <div><dt>Eixo parceiro</dt><dd>{activity.auxiliaryAxes}</dd></div>
                      <div><dt>Modalidade</dt><dd>{activity.modality}</dd></div>
                    </dl>
                    {photos.filter(photo => photo.sourceRow === activity.sourceRow && photo.sourceRows.length === 1 && photo.sourceAxis === "tocantina").map(photo => <figure className="tocantina-action-photo" key={photo.src}><Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 760px) calc(100vw - 80px), 640px" /><figcaption>{photo.caption}</figcaption></figure>)}
                    {activity.photoUrl && <a className="text-link" href={activity.photoUrl} target="_blank" rel="noopener noreferrer">Ver álbum da ação<span className="sr-only">: {activity.title} (abre em nova aba)</span><ArrowUpRight size={17} aria-hidden="true" /></a>}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="tocantina-connections" aria-labelledby="tocantina-connections-title">
          <div className="container">
            <div className="axis-data-heading"><SectionLabel>PARCERIAS</SectionLabel><h2 id="tocantina-connections-title">Uma rede que fortalece a região</h2></div>
            <RegionalPanorama />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
