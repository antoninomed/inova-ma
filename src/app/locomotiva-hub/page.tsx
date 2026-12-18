import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Clock3,
  DoorOpen,
  GlassWater,
  Mail,
  MapPin,
  Printer,
  Refrigerator,
  UsersRound,
  Wifi,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SectionLabel } from "@/components/ui";
import { locomotivaHub as hub } from "@/content/locomotiva";
import { officialBrands } from "@/content/brands";
import { OfficialMark } from "@/components/official-mark";
import { LocomotivaResults } from "@/components/locomotiva-results";
import { PhotoGallery } from "@/components/photo-gallery";
import { galleries } from "@/content/galleries";
import "@/styles/locomotiva-impact.css";

export const metadata: Metadata = {
  title: "Locomotiva Hub | Resultados e impacto | Inova Maranhão",
  description:
    "Entre 2023 e 2026, a Locomotiva Hub alcançou 16.200 pessoas e realizou mais de 630 ações. Conheça resultados anuais, oficinas, conquistas e espaços gratuitos de inovação em São Luís.",
};

const amenityIcons = {
  wifi: Wifi,
  bathroom: DoorOpen,
  fridge: Refrigerator,
  water: GlassWater,
};

export default function LocomotivaHubPage() {
  return (
    <>
      <Header />
      <main id="conteudo" className="hub-page" tabIndex={-1}>
        <section className="hub-hero" aria-labelledby="page-title">
          <div className="container">
            <div className="hub-hero-grid">
              <div className="hub-hero-copy">
                <SectionLabel>INOVA MARANHÃO · SÃO LUÍS</SectionLabel>
                <h1 id="page-title" className="hub-logo-title">
                  <span className="sr-only">Locomotiva Hub</span>
                  <OfficialMark
                    asset={officialBrands.locomotiva}
                    decorative
                    preload
                  />
                </h1>
                <p className="hub-hero-subtitle">
                  Um espaço gratuito para aprender, criar e empreender.
                </p>
                <div className="hub-hero-description">
                  {hub.about.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <div className="hub-hero-actions">
                  <a href="#impacto" className="button button-yellow">
                    Conheça os resultados
                    <ArrowDown size={18} aria-hidden="true" />
                  </a>
                  <a href="#espacos" className="text-link">
                    Explore os espaços
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </div>
                <Link
                  href="/parque-tecnologico"
                  className="hub-park-connection"
                >
                  Integra o Parque Tecnológico Renato Archer
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
              <figure className="hub-hero-photo">
                <Image
                  src="/images/locomotiva/coworking-secti.webp"
                  alt="Área de coworking da Locomotiva Hub, com mesa circular, plantas, vitral e iluminação azul, apresentada no PDF da SECTI"
                  fill
                  sizes="(max-width: 760px) calc(100vw - 40px), 600px"
                  preload
                />
                <figcaption>
                  <Check aria-hidden="true" size={16} />
                  Uso gratuito
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <LocomotivaResults />

        <section
          className="hub-spaces"
          id="espacos"
          aria-labelledby="hub-spaces-title"
        >
          <div className="container">
            <div className="hub-section-intro">
              <div>
                <SectionLabel>ESTRUTURA A SERVIÇO DA INOVAÇÃO</SectionLabel>
                <h2 id="hub-spaces-title">Espaços para conectar ideias</h2>
              </div>
              <p>
                Auditório, coworking e ambientes maker dão suporte a reuniões,
                capacitações, prototipagem e novos negócios.
              </p>
            </div>
            <ul className="hub-amenities" aria-label="Recursos compartilhados">
              {hub.amenities.map((amenity) => {
                const Icon = amenityIcons[amenity.id];
                return (
                  <li key={amenity.id}>
                    <Icon aria-hidden="true" size={18} strokeWidth={1.6} />
                    {amenity.label}
                  </li>
                );
              })}
            </ul>
            <div className="hub-spaces-grid">
              {hub.spaces.map((space) => {
                const CapacityIcon =
                  space.capacityType === "equipment" ? Printer : UsersRound;
                return (
                  <article
                    className="hub-space-card"
                    key={space.id}
                    aria-labelledby={`hub-space-${space.id}`}
                  >
                    <div className="hub-space-photo">
                      <Image
                        src={space.image}
                        alt={space.alt}
                        fill
                        sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 960px) 50vw, 600px"
                      />
                    </div>
                    <div className="hub-space-content">
                      <span className="small-label">{space.category}</span>
                      <h3 id={`hub-space-${space.id}`}>{space.title}</h3>
                      <span className="hub-space-capacity">
                        <CapacityIcon aria-hidden="true" size={16} />
                        {space.capacity}
                      </span>
                      <p>{space.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          className="hub-visit"
          id="visite"
          aria-labelledby="hub-visit-title"
        >
          <div className="container">
            <div className="hub-visit-panel">
              <div className="hub-visit-heading">
                <h2 id="hub-visit-title">Visite a Locomotiva</h2>
                <p>
                  Um ambiente gratuito de inovação, coworking e negócios
                  científicos no Centro Histórico de São Luís.
                </p>
                <a
                  className="button button-yellow"
                  href={hub.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Agendar um espaço (abre em nova aba)"
                >
                  Agendar um espaço
                  <ArrowUpRight aria-hidden="true" size={19} />
                </a>
              </div>
              <dl className="hub-contact-details">
                <div>
                  <dt>
                    <MapPin aria-hidden="true" size={18} />
                    Endereço
                  </dt>
                  <dd>
                    <address>
                      {hub.address}
                      <span>{hub.addressComplement}</span>
                    </address>
                    <a
                      href={hub.directionsUrl}
                      className="hub-contact-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Como chegar à Locomotiva Hub (abre em nova aba)"
                    >
                      Como chegar
                      <ArrowUpRight aria-hidden="true" size={15} />
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>
                    <Clock3 aria-hidden="true" size={18} />
                    Horário
                  </dt>
                  <dd>{hub.hours}</dd>
                </div>
                <div>
                  <dt>
                    <Mail aria-hidden="true" size={18} />
                    Contato
                  </dt>
                  <dd>
                    <a className="hub-email" href={`mailto:${hub.email}`}>
                      {hub.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

          </div>
        </section>
        <PhotoGallery gallery={galleries["locomotiva-hub"]} id="galeria-locomotiva" />
        <section
          className="hub-partners"
          aria-label="Rede institucional"
        >
          <div className="container">

            <div
              className="hub-institutional-marks"
              role="group"
              aria-label="Rede institucional"
            >
              <Link
                className="hub-network-mark hub-network-park"
                href="/parque-tecnologico"
                aria-label="Conheça o Parque Tecnológico Renato Archer"
              >
                <OfficialMark asset={officialBrands.parque} decorative />
              </Link>
              <div className="hub-network-mark">
                <OfficialMark asset={officialBrands.fapema} />
              </div>
              <div className="hub-network-mark hub-network-government">
                <OfficialMark asset={officialBrands.secti} />
              </div>
              <div className="hub-network-mark">
                <OfficialMark asset={officialBrands.finep} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
