import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import data from "@/content/datasecti.json";
import { axes } from "@/content/site";
import { getActionPhotos } from "@/content/action-photos";
import { galleries } from "@/content/galleries";
import { Footer } from "./footer";
import { Header } from "./header";
import { RegionalPanorama } from "./regional-results";
import { SectionLabel } from "./ui";
import { PhotoGallery } from "./photo-gallery";
import "@/styles/axis-results.css";
import "@/styles/tocantina.css";

const region = data.regions.imperatriz;
const axis = axes.find(item => item.id === "regiao-tocantina")!;
const number = new Intl.NumberFormat("pt-BR");
const maximum = Math.max(...region.types.map(item => item.value));
const photos = getActionPhotos("regiao-tocantina");
const heroPhoto = photos[0];

export function TocantinaPage() {
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex={-1} className="tocantina-page">
        <section className="data-axis-hero" aria-labelledby="page-title">
          <div className="container data-axis-hero-grid">
            <div>
              <SectionLabel>EIXO REGIÃO TOCANTINA · INOVA MARANHÃO</SectionLabel>
              <h1 id="page-title">Região Tocantina</h1>
              <p className="data-axis-tagline">{axis.detail}</p>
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

        <section className="data-axis-results" id="resultados-regiao-tocantina" aria-labelledby="tocantina-results-title">
          <div className="container">
            <SectionLabel>RESULTADOS · {region.period}</SectionLabel>
            <h2 id="tocantina-results-title">Inovação com presença regional</h2>
            <dl>{[
              { label: "Ações realizadas", value: region.actions },
              { label: "Participações registradas", value: region.directImpacts },
              { label: "Municípios no Maranhão", value: region.municipalities },
            ].map(item => <div key={item.label}><dt>{item.label}</dt><dd>{number.format(item.value)}</dd></div>)}</dl>
          </div>
        </section>

        <section className="axis-data-section" aria-labelledby="tocantina-activities-title">
          <div className="container">
            <div className="axis-data-heading">
              <SectionLabel>ATIVIDADES · {region.period}</SectionLabel>
              <h2 id="tocantina-activities-title">Formação e conexões no território</h2>
              <p>Oficinas, encontros e imersões aproximam pessoas, instituições e novas possibilidades.</p>
            </div>
            <div className="axis-data-grid">
              <article className="axis-data-card">
                <h3>Tipos de ação</h3>
                <dl className="axis-data-types">{region.types.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd><span className="axis-data-track" aria-hidden="true"><span style={{ width: `${item.value / maximum * 100}%` }} /></span></div>)}</dl>
              </article>
              <article className="axis-data-card">
                <h3>Presença no Maranhão</h3>
                <p className="axis-data-cities-total"><strong>{region.municipalities}</strong> municípios com ações presenciais</p>
                <table className="axis-data-cities">
                  <thead><tr><th scope="col">Município</th><th scope="col">Ações</th></tr></thead>
                  <tbody>{region.cities.map(city => <tr key={city.name}><th scope="row">{city.name}</th><td>{city.actions}</td></tr>)}</tbody>
                </table>
              </article>
            </div>
          </div>
        </section>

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
