import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { axes } from "@/content/site";
import data from "@/content/datasecti.json";
import { galleries } from "@/content/galleries";
import { getActionPhotos } from "@/content/action-photos";
import { getAxisBrand } from "@/content/brands";
import { AxisActivityBreakdown, type DataAxisId } from "./axis-activity-breakdown";
import { Footer } from "./footer";
import { Header } from "./header";
import { OfficialMark } from "./official-mark";
import { PhotoGallery } from "./photo-gallery";
import { SectionLabel } from "./ui";

export function DataAxisPage({ axisId }: { axisId: "social" | "startups" | "ecossistema" }) {
  const axis = axes.find(item => item.id === axisId)!;
  const stats = data.axes[axisId];
  const brand = getAxisBrand(axisId)!;
  const photo = getActionPhotos(axisId)[0];
  return <><Header /><main id="conteudo" tabIndex={-1} className="data-axis-page"><section className="data-axis-hero" aria-labelledby="page-title"><div className="container data-axis-hero-grid"><div><div className="data-axis-topline"><SectionLabel>EIXO {axis.title.toLocaleUpperCase("pt-BR")} · INOVA MARANHÃO</SectionLabel><OfficialMark asset={brand.icon} decorative className={`data-axis-brand${axisId === "ecossistema" ? " data-axis-brand-wide" : ""}`} /></div><h1 id="page-title">{axis.title}</h1><p className="data-axis-tagline">{axis.detail}</p><p>{axis.description[0]}</p><div className="data-axis-actions"><a className="button button-yellow" href={`#resultados-${axisId}`}>Conheça os resultados<ArrowDown size={18} aria-hidden="true" /></a><a className="text-link" href={`#galeria-${axisId}`}>Veja a galeria<ArrowUpRight size={17} aria-hidden="true" /></a></div></div><figure><Image src={photo.src} alt={photo.alt} style={{ objectPosition: photo.position }} fill preload sizes="(max-width: 760px) calc(100vw - 40px), 600px" /><figcaption>{photo.caption}</figcaption></figure></div></section><section className="data-axis-results" id={`resultados-${axisId}`} aria-labelledby={`results-${axisId}`}><div className="container"><SectionLabel>RESULTADOS · {data.period}</SectionLabel><h2 id={`results-${axisId}`}>Conexões com impacto</h2><dl>{[{ label: "Ações realizadas", value: stats.actions }, { label: "Participações registradas", value: stats.directImpacts }, { label: "Municípios no Maranhão", value: stats.municipalities }].map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value.toLocaleString("pt-BR")}</dd></div>)}</dl></div></section><AxisActivityBreakdown axisId={axisId as DataAxisId} includeAnnual /><PhotoGallery gallery={galleries[axisId]} id={`galeria-${axisId}`} /></main><Footer /></>;
}
