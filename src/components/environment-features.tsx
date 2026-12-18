import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { environmentFeatures } from "@/content/ambientes";
import { SectionLabel } from "./ui";

export function EnvironmentFeatures() {
  return <>
    <section className="innovation-environments environments-intro" aria-labelledby="environments-title">
      <div className="container environments-heading">
        <h1 id="environments-title">Ambientes de Inovação</h1>
        <p>Conheça os espaços onde a inovação ganha forma no Maranhão.</p>
      </div>
    </section>
    {environmentFeatures.map((environment, index) => <section key={environment.id} className={`environment-about section-space${index % 2 ? " environment-about-reverse" : ""}`} id={environment.id} aria-labelledby={`${environment.id}-title`}>
      <div className="container environment-about-grid">
        <figure className="environment-about-photo"><Image src={environment.image.src} alt={environment.image.alt} style={{ objectPosition: environment.image.position }} fill sizes="(max-width: 760px) calc(100vw - 40px), 440px" /><figcaption>{environment.image.caption}</figcaption></figure>
        <div>
          <SectionLabel>{environment.label}</SectionLabel>
          <h2 id={`${environment.id}-title`}>{environment.title}</h2>
          <p>{environment.description}</p>
          <div className="environment-about-links">
            <Link href={environment.href} className="button button-yellow">{environment.cta}<ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>)}
  </>;
}
