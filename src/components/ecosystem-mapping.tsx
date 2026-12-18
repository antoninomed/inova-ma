import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ecosystemConnections } from "@/content/ecossistema";

export function EcosystemConnections() {
  return <div className="eco-directory-grid">{ecosystemConnections.map(item => <a className="eco-connection" key={item.name} href={item.href} target="_blank" rel="noopener noreferrer">
      <div className={`eco-community-logo${item.dark ? " eco-community-logo-dark" : ""}`}>
        <Image src={item.logo} alt={`Logo ${item.name}`} fill sizes="(max-width: 600px) 50vw, (max-width: 960px) 45vw, 360px" />
      </div>
      <h3>{item.name}</h3>
      <span className="eco-connection-action">Conheça a comunidade<ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></span>
    </a>)}</div>;
}
