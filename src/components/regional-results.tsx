import { ArrowUpRight, MapPin } from "lucide-react";
import data from "@/content/datasecti.json";
import "@/styles/regional-results.css";

const region = data.regions.imperatriz;
const number = new Intl.NumberFormat("pt-BR");
const labels: Record<string, string> = { educacao: "Educação", "inteligencia-artificial": "Inteligência Artificial", ecossistema: "Ecossistema", startups: "Startups" };

export function RegionalPanorama() {
  return <div className="regional-panorama"><div className="regional-overview"><span className="regional-eyebrow">ATUAÇÃO REGIONAL · {region.period}</span><h3>{region.label}</h3><p>Formação, inclusão digital e conexões que fortalecem a inovação na Região Tocantina.</p><dl><div><dt>Ações realizadas</dt><dd>{region.actions}</dd></div><div><dt>Participações registradas</dt><dd>{number.format(region.directImpacts)}</dd></div></dl><div className="regional-cities"><h4><MapPin size={17} aria-hidden="true" />{region.municipalities} municípios no Maranhão</h4><ul>{region.cities.map(city => <li key={city.name}>{city.name}</li>)}</ul></div></div><div className="regional-partners"><h3>Conexões com os eixos</h3><p>Atividades da regional de Imperatriz com apoio das equipes do Inova Maranhão.</p><div>{Object.entries(region.partners).map(([id, item]) => <a key={id} href={`/eixos/${id}`} className="regional-partner-card" data-axis={id}><h4>{labels[id]}<ArrowUpRight size={17} aria-hidden="true" /></h4><strong>{item.actions}<span>{item.actions === 1 ? "ação em parceria" : "ações em parceria"}</span></strong>{item.unreportedQuantities < item.actions && <p>{number.format(item.directImpacts)} participações</p>}</a>)}</div></div></div>;
}
