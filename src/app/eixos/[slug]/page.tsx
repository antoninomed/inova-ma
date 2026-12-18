import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SocialPage } from "@/components/social-page";
import { axes } from "@/content/site";
import { EducationPage } from "@/components/education-page";
import { education } from "@/content/educacao";
import { ArtificialIntelligencePage } from "@/components/artificial-intelligence-page";
import { artificialIntelligence } from "@/content/ia";
import { UniversitiesPage } from "@/components/universities-page";
import { universities } from "@/content/universidades";
import { TocantinaPage } from "@/components/tocantina-page";
import { EcosystemPage } from "@/components/ecosystem-page";
import { StartupsPage } from "@/components/startups-page";
import { startups } from "@/content/startups";
import datasecti from "@/content/datasecti.json";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return axes.map((axis) => ({ slug: axis.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const axis = axes.find((item) => item.id === slug);
  const fmt = (value: number) => value.toLocaleString("pt-BR");
  const numbers = (id: keyof typeof datasecti.axes) => { const stats = datasecti.axes[id]; return `${fmt(stats.actions)} ações, ${fmt(stats.directImpacts)} participações e ${fmt(stats.municipalities)} municípios`; };
  const region = datasecti.regions.imperatriz;
  if (slug === "educacao") return { title: "Eixo Educação | Resultados e projetos | Inova Maranhão", description: education.metadataDescription };
  if (slug === "inteligencia-artificial") return { title: "Eixo Inteligência Artificial | Formação e soluções digitais | Inova Maranhão", description: artificialIntelligence.metadataDescription };
  if (slug === "universidades") return { title: "Eixo Universidades | Centelha, Luminus e resultados | Inova Maranhão", description: universities.metadataDescription };
  if (slug === "startups") return { title: "Eixo Startups | Trilhas, PISIM e resultados | Inova Maranhão", description: startups.metadataDescription };
  if (slug === "social") return { title: "Eixo Social | Estações Tech, Caravana Quilombola e resultados | Inova Maranhão", description: `${numbers("social")}. Conheça as Estações Tech, a Caravana Quilombola e as oficinas do Eixo Social.` };
  if (slug === "ecossistema") return { title: "Eixo Ecossistema | Mapeamento, Newsletter e conversas | Inova Maranhão", description: `${numbers("ecossistema")}. Conheça o Mapeamento, a Newsletter, o Papo Tech, o Inova Talks e as comunidades de inovação do Maranhão.` };
  if (slug === "regiao-tocantina") return { title: "Eixo Região Tocantina | Ações e resultados | Inova Maranhão", description: `${fmt(region.actions)} ações, ${fmt(region.directImpacts)} participações e ${fmt(region.municipalities)} municípios em Imperatriz e na Região Tocantina. Conheça formações, inclusão digital e conexões do eixo.` };
  return { title: axis ? `Eixo ${axis.title} | Inova Maranhão` : "Eixo | Inova Maranhão", description: axis?.detail };
}

export default async function AxisPage({ params }: Props) {
  const { slug } = await params;
  const axis = axes.find((item) => item.id === slug);
  if (!axis) notFound();
  if (slug === "educacao") return <EducationPage />;
  if (slug === "inteligencia-artificial") return <ArtificialIntelligencePage />;
  if (slug === "universidades") return <UniversitiesPage />;
  if (slug === "regiao-tocantina") return <TocantinaPage />;
  if (slug === "ecossistema") return <EcosystemPage />;
  if (slug === "startups") return <StartupsPage />;

  if (slug === "social") return <SocialPage />;
  notFound();
}
