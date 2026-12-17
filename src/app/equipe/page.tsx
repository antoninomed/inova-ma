import type { Metadata } from "next";
import { InstitutionalPage } from "@/components/institutional-page";

export const metadata: Metadata = {
  title: "Equipe | Inova Maranhão",
  description: "Informações sobre a equipe do Inova Maranhão.",
};

export default function EquipePage() {
  return <InstitutionalPage title="Equipe" description="Conheça as pessoas que fazem parte do Inova Maranhão e conectam suas iniciativas." />;
}
