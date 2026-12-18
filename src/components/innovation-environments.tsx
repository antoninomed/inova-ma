import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { innovationEnvironments } from "@/content/site";
import { OfficialMark } from "./official-mark";

export function InnovationEnvironments() {
  return (
    <section
      className="innovation-environments section-space"
      id="ambientes-de-inovacao"
      aria-labelledby="environments-title"
    >
      <div className="container">
        <div className="environments-heading">
          <h2 id="environments-title">Ambientes de Inovação</h2>
          <p>Conheça os espaços onde a inovação ganha forma no Maranhão.</p>
        </div>
        <div className="environments-grid">
          {innovationEnvironments.map((environment) => (
            <Link
              key={environment.id}
              href={environment.href}
              className="environment-card"
              aria-labelledby={`environment-title-${environment.id}`}
              aria-describedby={`environment-description-${environment.id}`}
            >
              <Image
                src={environment.image.src}
                alt={environment.image.alt}
                fill
                sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1100px) calc((100vw - 112px) / 3), 400px"
                className="environment-cover"
                style={{ objectPosition: environment.image.position }}
              />
              <h3
                id={`environment-title-${environment.id}`}
                className={`environment-name${"brandTone" in environment && environment.brandTone === "white" ? " environment-name-white" : ""}`}
              >
                {"brand" in environment ? <><span className="sr-only">{environment.title}</span><OfficialMark asset={environment.brand} decorative /></> : environment.title}
              </h3>
              <div className="environment-content">
                <p id={`environment-description-${environment.id}`}>
                  {environment.description}
                </p>
                <span className="environment-cta">
                  Conheça o ambiente
                  <ArrowUpRight aria-hidden="true" size={20} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
