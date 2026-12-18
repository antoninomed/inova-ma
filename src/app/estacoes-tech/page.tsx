import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Building2, GraduationCap, MapPin, Monitor, Wrench } from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { OfficialMark } from "@/components/official-mark";
import { PhotoGallery } from "@/components/photo-gallery";
import { StationNetworkMap } from "@/components/station-network-map";
import { SectionLabel } from "@/components/ui";
import { officialBrands } from "@/content/brands";
import { estacoesTech as stations } from "@/content/estacoes";
import { galleries } from "@/content/galleries";
import "@/styles/estacoes-tech.css";

export const metadata: Metadata = {
  title: "Estações Tech | Inclusão digital e resultados | Inova Maranhão",
  description: "93 Estações Tech implantadas, 83 municípios alcançados e 4.377 pessoas capacitadas. Conheça a rede de inclusão digital do Maranhão e veja fotos das unidades.",
};

const indicators = [
  { value: stations.totals.stations, label: "Estações implantadas", Icon: Building2 },
  { value: stations.totals.municipalities, label: "Municípios alcançados", Icon: MapPin },
  { value: stations.totals.people, label: "Pessoas capacitadas", Icon: GraduationCap },
];

export default function EstacoesTechPage() {
  return <><Header /><main id="conteudo" className="stations-page" tabIndex={-1}>
    <section className="stations-hero" aria-labelledby="page-title"><div className="container stations-hero-grid">
      <div><SectionLabel>INOVA MARANHÃO · INCLUSÃO DIGITAL</SectionLabel><h1 id="page-title" className="stations-logo"><span className="sr-only">Estação Tech</span><OfficialMark asset={officialBrands.estacoesDocumento} decorative preload /></h1><p className="stations-headline">Tecnologia e oportunidades mais perto das comunidades.</p><p className="stations-description">Uma rede de espaços que aproxima a população maranhense do acesso à tecnologia, da formação e da criação de novas soluções. Informática e atividades maker abrem caminhos para aprender, experimentar e empreender.</p><div className="stations-hero-actions"><a className="button button-yellow" href="#resultados-estacoes">Conheça os resultados<ArrowDown size={18} aria-hidden="true" /></a><a className="text-link" href="#galeria-estacoes">Veja as unidades<ArrowUpRight size={17} aria-hidden="true" /></a></div></div>
      <figure className="stations-hero-photo"><Image src="/images/estacoes/goncalves-dias-fachada.webp" alt="Fachada da Estação Tech de Gonçalves Dias, com torre e pintura temática sobre tecnologia" fill preload sizes="(max-width: 760px) calc(100vw - 40px), 600px" /><figcaption><MapPin size={15} aria-hidden="true" />Gonçalves Dias · Maranhão</figcaption></figure>
    </div></section>

    <section id="resultados-estacoes" className="stations-results" aria-labelledby="stations-results-title"><div className="container"><div className="stations-section-heading"><SectionLabel>RESULTADOS E IMPACTOS</SectionLabel><h2 id="stations-results-title">Uma rede que chega mais longe</h2><p>{stations.snapshot}</p></div><dl className="stations-indicators">{indicators.map(({ value, label, Icon }) => <div key={label}><dt><Icon size={23} strokeWidth={1.5} aria-hidden="true" />{label}</dt><dd>{value.toLocaleString("pt-BR")}</dd></div>)}</dl></div></section>

    <section className="stations-cycles" aria-labelledby="stations-cycles-title"><div className="container"><div className="stations-section-heading"><SectionLabel>EXPANSÃO DA REDE</SectionLabel><h2 id="stations-cycles-title">Dois ciclos, mais conexões</h2><p>A rede conecta a capital e o interior do Maranhão.</p></div><ol className="stations-cycle-grid">{stations.cycles.map((cycle) => <li key={cycle.label}><div className="stations-cycle-top"><span>{cycle.label}</span><span>{cycle.period}</span></div><h3><strong>{cycle.stations}</strong> Estações Tech</h3><p>{cycle.description}</p></li>)}</ol></div></section>

    <section className="stations-structure" aria-labelledby="stations-structure-title"><div className="container"><div className="stations-section-heading"><SectionLabel>APRENDER E CRIAR</SectionLabel><h2 id="stations-structure-title">Espaços que abrem possibilidades</h2><p>Informática e cultura maker para aprender, experimentar e criar.</p></div><div className="stations-structure-grid"><article><div className="stations-structure-photo"><Image src="/images/estacoes/laboratorio-informatica.webp" alt="Laboratório de informática com computadores e projetor, apresentado pela SECTI" fill sizes="(max-width: 760px) calc(100vw - 40px), 600px" /></div><div className="stations-structure-copy"><Monitor size={23} aria-hidden="true" /><h3>Inclusão e formação digital</h3><p>Ambientes de aprendizagem para aproximar as pessoas das ferramentas digitais e ampliar o acesso ao conhecimento.</p></div></article><article><div className="stations-structure-photo"><Image src="/images/estacoes/equipamento-maker.webp" alt="Serra de bancada para atividades maker, apresentada no PDF das Estações Tech" fill sizes="(max-width: 760px) calc(100vw - 40px), 600px" /></div><div className="stations-structure-copy"><Wrench size={23} aria-hidden="true" /><h3>Experimentação e cultura maker</h3><p>Recursos para explorar ideias, aprender na prática e desenvolver habilidades de criação e prototipagem.</p></div></article></div></div></section>

    <StationNetworkMap />

    <PhotoGallery gallery={galleries["estacoes-tech"]} id="galeria-estacoes" />

  </main><Footer /></>;
}
