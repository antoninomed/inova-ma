"use client";

import { useState } from "react";
import { ArrowUpRight, Building2, Compass, MapPin, Network, Rocket, Search, Users, X } from "lucide-react";
import { ecosystemConnections, ecosystemProfiles, ecosystemSources, startupRegions, type EcosystemProfileId } from "@/content/ecossistema";
import maranhao from "@/data/maranhao.geo.json";

const icons = { startups: Rocket, comunidades: Users, mentores: Network, espacos: Building2, digitais: Compass };
const percent = (value: number) => `${value.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}%`;
const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR").trim();
// A mesma base geográfica usada no site. Os pontos representam regiões,
// sem atribuir localizações ou contagens a agentes individuais.
const rings = maranhao.features.flatMap(feature => feature.geometry.coordinates.flat());
const points = rings.flat();
const west = Math.min(...points.map(point => point[0]));
const east = Math.max(...points.map(point => point[0]));
const north = Math.max(...points.map(point => point[1]));
const south = Math.min(...points.map(point => point[1]));
const project = (longitude: number, latitude: number) => [40 + (longitude - west) / (east - west) * 380, 25 + (north - latitude) / (north - south) * 480];
const outline = rings.map(ring => ring.map((point, index) => `${index ? "L" : "M"}${project(point[0], point[1]).map(value => value.toFixed(2)).join(",")}`).join("") + "Z").join("");

export function EcosystemMapping() {
  const [profileId, setProfileId] = useState<EcosystemProfileId>("startups");
  const [regionId, setRegionId] = useState<string>("norte");
  const profile = ecosystemProfiles.find(item => item.id === profileId)!;
  const region = startupRegions.find(item => item.id === regionId)!;
  const Icon = icons[profileId];

  return <>
    <div className="eco-profile-controls" role="group" aria-label="Explore os perfis do mapeamento">
      {ecosystemProfiles.map(item => { const ProfileIcon = icons[item.id]; return <button type="button" key={item.id} aria-pressed={item.id === profileId} aria-controls="eco-profile-content" onClick={() => setProfileId(item.id)}><ProfileIcon size={18} aria-hidden="true" />{item.label}</button>; })}
    </div>
    <div className="eco-profile-panel" id="eco-profile-content" aria-live="polite" aria-atomic="true">
      <div className="eco-profile-intro"><span className="eco-icon"><Icon size={24} aria-hidden="true" /></span><div><h3>{profile.title}</h3><p>{profile.description}</p></div><a className="text-link" href={profile.href} target="_blank" rel="noopener noreferrer">{profile.action}<ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></a></div>
      <div className="eco-profile-details"><div className="eco-profile-total">{profile.value && <strong>{profile.value}</strong>}<span>{profile.unit}</span></div>
        {profileId === "startups" && <dl className="eco-profile-facts">{profile.highlights.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>}
        {profileId === "comunidades" && <div className="eco-profile-topics"><span>Trocas e encontros</span><span>Colaboração</span><span>Novas conexões</span><a className="text-link" href="#conexoes-ecossistema">Encontre comunidades<ArrowUpRight size={17} aria-hidden="true" /></a></div>}
        {profileId === "mentores" && <div className="eco-profile-topics"><p>Distribuição regional publicada: Norte 85% · Leste 10% · Sul 5%.</p><a className="text-link" href={ecosystemSources.mentorDirectory} target="_blank" rel="noopener noreferrer">Conheça os mentores<ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></a></div>}
        {profileId === "espacos" && <div className="eco-profile-topics"><span>Encontros</span><span>Aprendizado</span><span>Colaboração</span><a className="text-link" href="#conexoes-ecossistema">Explore os espaços<ArrowUpRight size={17} aria-hidden="true" /></a></div>}
        {profileId === "digitais" && <div className="eco-profile-topics"><span>Tecnologia</span><span>Economia criativa</span><span>Serviços</span><p>Consulte o panorama completo no MAPI.</p></div>}
      </div>
    </div>
    <div className="eco-territory">
      <div className="eco-territory-copy"><span className="small-label">STARTUPS PELO MARANHÃO</span><h3>Um território.<br />Muitas possibilidades.</h3><p>Selecione uma região para explorar a distribuição das startups no levantamento.</p>
        <div className="eco-region-list" role="group" aria-label="Distribuição de startups por macrorregião">{startupRegions.map(item => <button key={item.id} type="button" aria-pressed={regionId === item.id} aria-controls="eco-region-detail" onClick={() => setRegionId(item.id)}><span>{item.name}</span><span className="eco-region-track" aria-hidden="true"><i style={{ width: `${item.value}%` }} /></span><strong>{percent(item.value)}</strong></button>)}</div>
      </div>
      <div className="eco-map-panel"><div className="eco-map-heading"><MapPin size={17} aria-hidden="true" /><span>MARANHÃO · DISTRIBUIÇÃO REGIONAL</span></div>
        <div className="eco-map"><svg viewBox="0 0 460 540" aria-hidden="true"><path d={outline} fillRule="evenodd" /></svg>{startupRegions.map(item => { const [x, y] = project(item.longitude, item.latitude); return <button key={item.id} type="button" className={`eco-map-point${regionId === item.id ? " is-selected" : ""}`} style={{ left: `${x / 460 * 100}%`, top: `${y / 540 * 100}%` }} aria-label={`Explorar ${item.name}: ${percent(item.value)}`} aria-pressed={regionId === item.id} aria-controls="eco-region-detail" onClick={() => setRegionId(item.id)}><span className="eco-map-dot" /><span>{item.name === "Região Tocantina" ? "Tocantina" : item.name}</span></button>; })}</div>
        <div className="eco-map-detail" id="eco-region-detail" aria-live="polite" aria-atomic="true"><div><span>REGIÃO SELECIONADA</span><h4>{region.name}</h4></div><p><strong>{percent(region.value)}</strong><span>no recorte de startups</span></p></div>
        <p className="eco-map-note">Marcadores indicam regiões, não endereços de agentes.</p>
      </div>
    </div>
    <p className="eco-data-note">Percentuais conforme o recorte publicado no MAPI. A página de origem não informa o tamanho da amostra dos gráficos; os percentuais não foram convertidos em contagens.</p>
  </>;
}

export function EcosystemConnections() {
  const [type, setType] = useState("todos");
  const [query, setQuery] = useState("");
  const filtered = ecosystemConnections.filter(item => (type === "todos" || item.type === type) && normalize(item.name).includes(normalize(query)));
  return <>
    <div className="eco-directory-toolbar"><div className="eco-directory-filters" role="group" aria-label="Filtrar conexões">{[{ id: "todos", label: "Todas" }, { id: "comunidades", label: "Comunidades" }, { id: "espacos", label: "Espaços" }].map(item => <button type="button" key={item.id} aria-pressed={type === item.id} onClick={() => setType(item.id)}>{item.label}</button>)}</div><div className="eco-search"><Search size={18} aria-hidden="true" /><label htmlFor="eco-search" className="sr-only">Buscar conexão por nome</label><input id="eco-search" type="search" placeholder="Busque uma conexão…" value={query} onChange={event => setQuery(event.target.value)} />{query && <button type="button" aria-label="Limpar busca" onClick={() => setQuery("")}><X size={16} aria-hidden="true" /></button>}</div></div>
    <p className="eco-directory-count" role="status">{filtered.length} {filtered.length === 1 ? "conexão encontrada" : "conexões encontradas"}</p>
    <div className="eco-directory-grid">{filtered.map(item => { const external = item.href.startsWith("https:"); const Icon = item.type === "comunidades" ? Users : Building2; return <a className="eco-connection" key={item.name} href={item.href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}><div><span className="eco-icon"><Icon size={20} aria-hidden="true" /></span><ArrowUpRight size={19} aria-hidden="true" /></div><span className="small-label">{item.type === "comunidades" ? "COMUNIDADE" : "ESPAÇO DE CONEXÃO"}</span><h3>{item.name}</h3><span className="eco-connection-action">{item.action}{external && <span className="sr-only"> (abre em nova aba)</span>}</span></a>; })}</div>
    {filtered.length === 0 && <div className="eco-directory-empty"><Search size={28} aria-hidden="true" /><h3>Nenhuma conexão encontrada</h3><p>Tente outro nome ou explore todas as conexões.</p><button className="button button-navy" type="button" onClick={() => { setType("todos"); setQuery(""); }}>Limpar filtros</button></div>}
  </>;
}
