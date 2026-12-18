import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { parkEnvironments, parkResidents } from "@/content/parque";
import { SectionLabel } from "./ui";
import "@/styles/park-residents.css";

const mapLink = (address: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${address.replace(" · ", ", ")}, São Luís, MA`)}`;

function AddressLink({ address, name }: { address: string; name: string }) {
  return <a className="park-resident-address" href={mapLink(address)} target="_blank" rel="noopener noreferrer" aria-label={`Ver endereço de ${name} no mapa: ${address} (abre em nova aba)`}><MapPin size={16} strokeWidth={1.5} aria-hidden="true" /><span>{address}</span></a>;
}

export function ParkResidents() {
  return <>
    <section className="park-environments section-space" id="ambientes-parque" aria-labelledby="park-environments-title">
      <div className="container">
        <SectionLabel>AMBIENTES DO PARQUE</SectionLabel>
        <h2 id="park-environments-title">Espaços para inovar, juntos</h2>
        <p className="park-residents-intro">A Locomotiva Hub e o Casarão Tech integram o Parque Tecnológico Renato Archer. Conheça os ambientes e as oportunidades que conectam essa rede no Centro Histórico de São Luís.</p>
        <div className="park-environments-grid">{parkEnvironments.map(environment => <article className="park-environment-card" key={environment.id}>
          <Link href={environment.href} className="park-environment-photo" aria-label={`Conheça ${environment.name}`}><Image src={environment.image} alt={environment.alt} fill sizes="(max-width: 760px) calc(100vw - 40px), 580px" /></Link>
          <div className="park-environment-body"><h3>{environment.name}</h3><p>{environment.description}</p><AddressLink address={environment.address} name={environment.name} /><Link className="text-link" href={environment.href}>Conheça o ambiente<ArrowUpRight size={17} aria-hidden="true" /></Link></div>
        </article>)}</div>
      </div>
    </section>
    <section className="park-residents section-space" id="residentes-parque" aria-labelledby="park-residents-title">
      <div className="container">
        <SectionLabel>QUEM FAZ PARTE</SectionLabel>
        <h2 id="park-residents-title">Empresas e instituições residentes</h2>
        <p className="park-residents-intro">Além dos ambientes de inovação, o Parque reúne organizações que compõem sua rede de residentes.</p>
        <div className="park-residents-grid">{parkResidents.map(resident => <article className="park-resident-card" key={resident.name}>
          <div className="park-resident-logo"><Image src={resident.logo} alt={`Logo ${resident.name}`} fill sizes="(max-width: 600px) 240px, 220px" /></div>
          <h3>{resident.name}</h3><AddressLink address={resident.address} name={resident.name} />
        </article>)}</div>
      </div>
    </section>
  </>;
}
