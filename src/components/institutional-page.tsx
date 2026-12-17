import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { Footer } from "./footer";
import { Header } from "./header";
import { SectionLabel } from "./ui";
import { OfficialMark } from "./official-mark";
import type { OfficialBrandAsset } from "@/content/brands";
import type { GalleryCollection } from "@/content/gallery-types";
import { PhotoGallery } from "./photo-gallery";

export function InstitutionalPage({ title, description, brand, brandIcon = false, gallery }: { title: string; description: string; brand?: OfficialBrandAsset; brandIcon?: boolean; gallery?: GalleryCollection }) {
  return (
    <>
      <Header />
      <main id="conteudo" className="institutional-page" tabIndex={-1}>
        <section className="institutional-page-intro" aria-labelledby="page-title">
          <div className="container">
            <div className="institutional-page-topline"><SectionLabel>INOVA MARANHÃO</SectionLabel>{brand && <div className={`institutional-page-brand${brandIcon ? " institutional-page-brand-icon" : ""}`}><OfficialMark asset={brand} decorative /></div>}</div>
            <h1 id="page-title">{title}</h1>
            <p>{description}</p>
          </div>
        </section>
        {gallery ? <PhotoGallery gallery={gallery} /> : <section className="container institutional-page-content" aria-labelledby="page-update-title">
          <div className="page-update-icon"><FileText aria-hidden="true" size={29} strokeWidth={1.5} /></div>
          <div><h2 id="page-update-title">Em breve, mais informações</h2><p>Estamos organizando o conteúdo desta página. Enquanto isso, conheça as ações do Inova Maranhão.</p><Link href="/#eixos" className="text-link"><ArrowLeft aria-hidden="true" size={18} />Explorar os eixos</Link></div>
        </section>}
      </main>
      <Footer />
    </>
  );
}
