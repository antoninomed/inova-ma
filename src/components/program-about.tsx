import Image from "next/image";
import { site } from "@/content/site";
import { SectionLabel } from "./ui";
import "@/styles/program-about.css";

export function ProgramAbout() {
  const about = site.aboutProgram;

  return (
    <section className="program-about" id="sobre-o-inova" aria-labelledby="program-about-title">
      <div className="container program-about-grid">
        <div className="program-about-copy">
          <div className="program-about-heading">
            <SectionLabel>{about.label}</SectionLabel>
            <h2 id="program-about-title">{about.title}</h2>
            <p>{about.subtitle}</p>
          </div>
          <div className="program-about-description">
            {about.description.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
        <div className="program-about-photos" role="group" aria-label="Registros das ações do Inova Maranhão">
          {about.photos.map(photo => (
            <figure className="program-about-photo" key={photo.src}>
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 600px) calc((100vw - 52px) / 2), (max-width: 960px) calc((100vw - 80px) / 2), 300px" style={{ objectPosition: photo.position }} />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
