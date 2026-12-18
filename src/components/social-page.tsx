import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Route } from "lucide-react";
import { axes } from "@/content/site";
import { social } from "@/content/social";
import { estacoesTech } from "@/content/estacoes";
import { galleries } from "@/content/galleries";
import datasecti from "@/content/datasecti.json";
import { AxisPulse } from "./axis-pulse";
import { Footer } from "./footer";
import { Header } from "./header";
import { AxisMark, OfficialMark } from "./official-mark";
import { officialBrands } from "@/content/brands";
import { PhotoGallery } from "./photo-gallery";
import { SectionLabel } from "./ui";
import "@/styles/program-zones.css";
import "@/styles/social-page.css";

const number = new Intl.NumberFormat("pt-BR");
const axis = axes.find((item) => item.id === "social")!;
const stations = social.stations;
const zones = social.zones;
const caravan = social.inclusion.find((item) => item.id === "caravana")!;
const elderly = social.inclusion.find((item) => item.id === "melhor-idade")!;

export function SocialPage() {
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex={-1} className="axis-page soc-page">
        <section className="soc-hero axis-hero" aria-labelledby="page-title">
          <div className="container soc-hero-grid">
            <div>
              <div className="soc-hero-topline">
                <SectionLabel>EIXO SOCIAL · INOVA MARANHÃO</SectionLabel>
              </div>
              <h1 id="page-title" className="axis-hero-title"><AxisMark axisId="social" className="axis-hero-icon" /><span>Social</span></h1>
              <p className="soc-hero-subtitle axis-hero-subtitle">{axis.detail}</p>
              <p className="soc-hero-description">{axis.description[0]}</p>
              <div className="soc-hero-actions">
                <a className="button button-yellow" href="#frentes-social">Conheça as frentes<ArrowDown size={18} aria-hidden="true" /></a>
                <a className="text-link" href="#resultados-social">Veja os resultados<ArrowUpRight size={17} aria-hidden="true" /></a>
              </div>
            </div>
            <figure className="soc-photo soc-hero-photo">
              <Image src={social.hero.src} alt={social.hero.alt} fill preload sizes="(max-width: 760px) calc(100vw - 40px), 600px" />
              <figcaption>{social.hero.caption}</figcaption>
            </figure>
          </div>
        </section>

        <nav className="pz-switch" aria-label="Frentes em destaque do Eixo Social">
          <div className="container">
            <p className="pz-switch-title">Duas frentes em destaque</p>
            <div className="pz-switch-grid">
              <a href="#estacao-tech-social" className="pz-switch-card soc-zone-stations">
                <span className="pz-switch-index">{zones.stations.index} · {zones.stations.tagline}</span>
                <OfficialMark asset={officialBrands.estacoes} className="pz-switch-logo" />
                <span className="pz-switch-text">{zones.stations.switchText}</span>
                <span className="pz-switch-cta">Conheça as Estações Tech<ArrowDown size={16} aria-hidden="true" /></span>
              </a>
              <a href="#caravana-quilombola" className="pz-switch-card soc-zone-caravan">
                <span className="pz-switch-index">{zones.caravan.index} · {zones.caravan.tagline}</span>
                <span className="pz-lockup"><span className="pz-lockup-mark" aria-hidden="true"><Route size={26} strokeWidth={2} /></span><span className="pz-lockup-name">{zones.caravan.name}</span></span>
                <span className="pz-switch-text">{zones.caravan.switchText}</span>
                <span className="pz-switch-cta">Conheça a Caravana<ArrowDown size={16} aria-hidden="true" /></span>
              </a>
            </div>
          </div>
        </nav>

        <section className="soc-section" id="frentes-social" aria-labelledby="soc-fronts-title">
          <div className="container">
            <div className="soc-section-heading">
              <div>
                <SectionLabel>PRINCIPAIS PROJETOS · 2023–2026</SectionLabel>
                <h2 id="soc-fronts-title">Quatro frentes, um mesmo propósito</h2>
              </div>
              <p>Da rede de Estações Tech às caravanas nos quilombos, cada frente leva tecnologia a um público diferente.</p>
            </div>
            <ul className="soc-fronts">
              {social.fronts.map((front) => {
                const body = (
                  <>
                    <p className="soc-front-value">{front.value}<span>{front.unit}</span></p>
                    <h3>{front.title}</h3>
                    <p>{front.description}</p>
                  </>
                );
                return (
                  <li key={front.id}>
                    {"href" in front ? <a href={front.href}>{body}<ArrowDown className="soc-front-arrow" size={16} aria-hidden="true" /></a> : <div>{body}</div>}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <div className="pz-zone soc-zone-stations">
          <section id="estacao-tech-social" aria-labelledby="soc-stations-title">
            <div className="pz-banner">
              <div className="container">
                <div className="pz-cover">
                  <div className="pz-cover-meta"><span>{zones.stations.index}</span><span>{zones.stations.tagline}</span></div>
                  <OfficialMark asset={officialBrands.estacoes} className="pz-cover-logo" />
                  <p className="pz-cover-fullname">{zones.stations.fullName}</p>
                </div>
                <div className="pz-intro">
                  <div className="pz-copy">
                    <SectionLabel>EIXO SOCIAL · ESTAÇÕES TECH</SectionLabel>
                    <h2 id="soc-stations-title">A programação que vira autonomia local</h2>
                    <p>Entre 2023 e 2026, a SECTI realizou {stations.actions} ações dentro das Estações Tech, do primeiro contato com o computador a jogos, impressão 3D, IA, marketing digital e lançamento de foguetes, além da capacitação de gestores e multiplicadores.</p>
                    <Link href="/estacoes-tech" className="button button-yellow">Conheça a rede Estação Tech<ArrowUpRight size={18} aria-hidden="true" /></Link>
                  </div>
                  <figure className="pz-photo">
                    <Image src={stations.image.src} alt={stations.image.alt} fill sizes="(max-width: 960px) calc(100vw - 40px), 560px" />
                    <figcaption>Sala maker de uma Estação Tech</figcaption>
                  </figure>
                </div>
              </div>
            </div>
            <div className="pz-body">
              <div className="container">
                <dl className="pz-metrics pz-metrics-four">
                  <div><dt>ações da SECTI nas unidades</dt><dd>{stations.actions}</dd></div>
                  <div><dt>participantes</dt><dd>{number.format(stations.participants)}</dd></div>
                  <div><dt>municípios com ações</dt><dd>{stations.municipalities}</dd></div>
                  <div><dt>unidades na rede</dt><dd>{estacoesTech.totals.stations}</dd></div>
                </dl>
              </div>
            </div>
          </section>
        </div>

        <div className="pz-zone soc-zone-caravan">
          <section id="caravana-quilombola" aria-labelledby="soc-caravan-title">
            <div className="pz-banner">
              <div className="container">
                <div className="pz-cover">
                  <div className="pz-cover-meta"><span>{zones.caravan.index}</span><span>{zones.caravan.tagline}</span></div>
                  <span className="pz-lockup pz-cover-lockup"><span className="pz-lockup-mark" aria-hidden="true"><Route size={30} strokeWidth={2} /></span><span className="pz-lockup-name">{zones.caravan.name}</span></span>
                  <p className="pz-cover-fullname">{zones.caravan.fullName}</p>
                </div>
                <div className="pz-intro">
                  <div className="pz-copy">
                    <SectionLabel>CARAVANA MARANHÃO QUILOMBOLA</SectionLabel>
                    <h2 id="soc-caravan-title">{caravan.title}</h2>
                    <p>{caravan.description}</p>
                  </div>
                  <figure className="pz-photo">
                    <Image src={caravan.image.src} alt={caravan.image.alt} style={{ objectPosition: caravan.image.position }} fill sizes="(max-width: 960px) calc(100vw - 40px), 560px" />
                    <figcaption>Certificação nos quilombos</figcaption>
                  </figure>
                </div>
              </div>
            </div>
            <div className="pz-body">
              <div className="container">
                <dl className="pz-metrics">
                  {zones.caravan.metrics.map((metric) => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}
                </dl>
                <ul className="pz-gallery">
                  {zones.caravan.gallery.map((photo) => <li key={photo.src}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 100vw, 380px" /></li>)}
                </ul>
              </div>
            </div>
          </section>
        </div>

        <section className="pz-aside" id="melhor-idade-digital" aria-labelledby="soc-elderly-title">
          <div className="container">
            <div className="pz-aside-card">
              <figure><Image src={elderly.image.src} alt={elderly.image.alt} style={{ objectPosition: elderly.image.position }} fill sizes="(max-width: 760px) calc(100vw - 40px), 280px" /></figure>
              <div>
                <span className="small-label">Também no eixo · {elderly.label}</span>
                <h2 id="soc-elderly-title">{elderly.title}</h2>
                <p>{elderly.description}</p>
                <ul className="soc-chips">{elderly.facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        <section className="soc-section" id="oficinas-social" aria-labelledby="soc-workshops-title">
          <div className="container">
            <div className="soc-section-heading">
              <div>
                <SectionLabel>OFICINAS EM PARCERIA</SectionLabel>
                <h2 id="soc-workshops-title">Do foguete ao satélite, na Estação Tech do bairro</h2>
              </div>
              <p>{social.workshops.intro}</p>
            </div>
            <ul className="soc-workshops">
              {social.workshops.items.map((item) => (
                <li key={item.id}>
                  <figure className="soc-photo">
                    <Image src={item.image.src} alt={item.image.alt} style={{ objectPosition: item.image.position }} fill sizes="(max-width: 760px) calc(100vw - 40px), 380px" />
                  </figure>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
            <div className="soc-workshops-note">
              <div className="soc-partner">
                <span>Em parceria com</span>
                <Image src={social.workshops.partner.logo} alt={`${social.workshops.partner.name}: ${social.workshops.partner.description}`} width={social.workshops.partner.width} height={social.workshops.partner.height} />
              </div>
            </div>
          </div>
        </section>

        <AxisPulse id="resultados-social" axisName="Eixo Social" stats={datasecti.axes.social} period={datasecti.period} />

        <PhotoGallery gallery={galleries.social} id="galeria-social" />
      </main>
      <Footer />
    </>
  );
}
