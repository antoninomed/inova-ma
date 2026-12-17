import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DataAxisPage } from "@/components/data-axis-page";
import { axes } from "@/content/site";
import { EducationPage } from "@/components/education-page";
import { education } from "@/content/educacao";
import { ArtificialIntelligencePage } from "@/components/artificial-intelligence-page";
import { artificialIntelligence } from "@/content/ia";
import { UniversitiesPage } from "@/components/universities-page";
import { universities } from "@/content/universidades";
import { TocantinaPage } from "@/components/tocantina-page";
import { EcosystemPage } from "@/components/ecosystem-page";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return axes.map((axis) => ({ slug: axis.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const axis = axes.find((item) => item.id === slug);
  if (slug === "educacao") return { title: "Eixo Educação | Resultados e projetos | Inova Maranhão", description: education.metadataDescription };
  if (slug === "inteligencia-artificial") return { title: "Eixo IA | Resultados e projetos | Inova Maranhão", description: artificialIntelligence.metadataDescription };
  if (slug === "universidades") return { title: "Eixo Universidades | Programas e resultados | Inova Maranhão", description: universities.metadataDescription };
  if (slug === "ecossistema") return { title: "Ecossistema | Mapeamento e conexões | Inova Maranhão", description: "Explore o mapeamento do ecossistema de inovação do Maranhão: startups, comunidades, mentores e espaços de conexão. Conheça a rede e participe." };
  return { title: axis ? `${axis.title} | Inova Maranhão` : "Eixo | Inova Maranhão", description: axis?.detail };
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

  if (slug === "social" || slug === "startups") return <DataAxisPage axisId={slug} />;
  notFound();
}
