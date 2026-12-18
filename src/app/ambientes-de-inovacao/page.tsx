import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { EnvironmentFeatures } from "@/components/environment-features";

export const metadata: Metadata = {
  title: "Ambientes de Inovação | Inova Maranhão",
  description: "Conheça as Estações Tech, a Locomotiva Hub e o Casarão Tech: espaços conectados à inclusão digital e ao ecossistema de inovação do Maranhão.",
};

export default function InnovationEnvironmentsPage() {
  return <><Header /><main id="conteudo" tabIndex={-1} className="environments-page">
    <EnvironmentFeatures />
  </main><Footer /></>;
}
