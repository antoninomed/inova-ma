"use client";

import { useEffect, useRef, useState } from "react";
import municipalities from "@/data/station-map.json";
import { SectionLabel } from "./ui";
import "@/styles/axis-pulse.css";

type AxisStats = {
  actions: number;
  directImpacts: number;
  municipalities: number;
  undatedActions?: number;
  annual: { year: string; actions: number; directImpacts: number }[];
  types: { label: string; value: number }[];
  cities: { name: string; actions: number }[];
};

const number = new Intl.NumberFormat("pt-BR");
const acoes = (value: number) => `${number.format(value)} ${value === 1 ? "ação" : "ações"}`;
const normalize = (name: string) => name.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]/g, "");

/** Conta de um valor ao outro; respeita a preferência por menos movimento. */
function useCountUp(target: number, duration = 700) {
  const [value, setValue] = useState(target);
  const fromRef = useRef(target);
  useEffect(() => {
    const from = fromRef.current;
    fromRef.current = target;
    if (from === target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setValue(target); return; }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(from + (target - from) * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);
  return value;
}

/** Linha do tempo: cada ano é um botão; o painel ao lado mostra o recorte escolhido. */
function Timeline({ stats, period }: { stats: AxisStats; period: string }) {
  const [selected, setSelected] = useState<string | null>(null);
  const year = stats.annual.find(item => item.year === selected);
  const index = year ? stats.annual.indexOf(year) : -1;
  const previous = index > 0 ? stats.annual[index - 1] : null;
  const actions = useCountUp(year?.actions ?? stats.actions);
  const impacts = useCountUp(year?.directImpacts ?? stats.directImpacts);
  const maximum = Math.max(...stats.annual.map(item => item.actions));
  const growth = year && previous && previous.actions > 0 ? Math.round((year.actions / previous.actions - 1) * 100) : null;

  return <div className="st-pulse-timeline">
    <div className="st-pulse-readout" aria-live="polite">
      <span className="st-pulse-kicker">{year ? `Em ${year.year}` : `Acumulado ${period}`}</span>
      <p className="st-pulse-big"><strong>{number.format(actions)}</strong> {actions === 1 ? "ação" : "ações"}</p>
      <p className="st-pulse-sub"><strong>{number.format(impacts)}</strong> participações</p>
      <p className="st-pulse-note">{year
        ? growth !== null ? `${growth >= 0 ? "+" : ""}${number.format(growth)}% de ações em relação a ${previous!.year}` : previous ? `Nenhuma ação registrada em ${previous.year}` : "Primeiro ano da série"
        : stats.undatedActions ? `Inclui ${acoes(stats.undatedActions)} sem data registrada. Selecione um ano para ver o recorte` : "Selecione um ano para ver o recorte"}</p>
    </div>
    <div className="st-pulse-years" role="group" aria-label="Filtrar resultados por ano">
      <button type="button" className="st-pulse-all" aria-pressed={selected === null} onClick={() => setSelected(null)}>Todos os anos</button>
      <div className="st-pulse-columns">
        {stats.annual.map(item => <button type="button" key={item.year} aria-pressed={selected === item.year} onClick={() => setSelected(selected === item.year ? null : item.year)} className="st-pulse-column">
          <span className="st-pulse-bar-track"><span className="st-pulse-bar" style={{ height: `${Math.max(4, item.actions / maximum * 100)}%` }}><b>{item.actions}</b></span></span>
          <span className="st-pulse-year">{item.year}</span>
          <span className="sr-only">: {acoes(item.actions)} e {number.format(item.directImpacts)} participações</span>
        </button>)}
      </div>
    </div>
  </div>;
}

const MAX_TILES_PER_ROW = 3;

/** Divide os blocos, na ordem, em linhas de até 3 itens com totais parecidos, para caber no celular. */
function splitRows<T extends { value: number }>(tiles: T[], rowCount: number): T[][] {
  if (rowCount <= 1) return [tiles];
  const sum = (row: T[]) => row.reduce((total, item) => total + item.value, 0);
  let best: T[][] = [];
  let bestScore = Infinity;
  for (let size = 1; size <= Math.min(MAX_TILES_PER_ROW, tiles.length - rowCount + 1); size += 1) {
    if (tiles.length - size > (rowCount - 1) * MAX_TILES_PER_ROW) continue;
    const rows = [tiles.slice(0, size), ...splitRows(tiles.slice(size), rowCount - 1)];
    const score = rows.reduce((total, row) => total + sum(row) ** 2, 0);
    if (score < bestScore) { best = rows; bestScore = score; }
  }
  return best;
}

/** Mosaico: a área de cada bloco é proporcional ao número de ações daquele formato. */
function FormatMosaic({ types, total }: { types: AxisStats["types"]; total: number }) {
  const minimum = total * 0.05;
  const main = types.filter(item => item.value >= minimum);
  const rest = types.filter(item => item.value < minimum);
  const tiles = rest.length === 1 ? [...main, rest[0]] : rest.length ? [...main, { label: "Outros", value: rest.reduce((sum, item) => sum + item.value, 0), detail: rest.map(item => item.label).join(", ") }] : main;
  const rows = splitRows(tiles, Math.min(tiles.length, Math.max(2, Math.ceil(tiles.length / MAX_TILES_PER_ROW))));
  const [active, setActive] = useState<string | null>(null);

  return <ul className="st-mosaic" aria-label="Formatos das ações" style={{ minHeight: rows.length * 120 }}>
    {rows.map((row, rowIndex) => <li key={rowIndex} className="st-mosaic-row" style={{ flexGrow: row.reduce((sum, item) => sum + item.value, 0) }}><ul>
      {row.map(tile => {
        const share = Math.round(tile.value / total * 100);
        return <li key={tile.label} className={`st-mosaic-tile st-mosaic-tone-${Math.min(tiles.indexOf(tile), 4)}${active === tile.label ? " is-active" : ""}`} style={{ flexGrow: tile.value }}
          tabIndex={0} onPointerEnter={() => setActive(tile.label)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(tile.label)} onBlur={() => setActive(null)}
          title={"detail" in tile ? `${tile.label}: ${tile.detail}` : undefined}>
          <strong>{tile.value}</strong>
          <span>{tile.label}</span>
          <em>{share}%</em>
        </li>;
      })}
    </ul></li>)}
  </ul>;
}

/** Mapa de calor: intensidade da cor pela quantidade de ações em cada município. */
function ReachMap({ cities, axisName }: { cities: AxisStats["cities"]; axisName: string }) {
  const byName = new Map(cities.map(city => [normalize(city.name), city.actions]));
  const tier = (actions: number) => actions === 0 ? 0 : actions <= 10 ? 1 : actions <= 50 ? 2 : 3;
  const mapCities = municipalities.map(city => {
    const actions = [city.name, ...city.aliases].map(name => byName.get(normalize(name))).find(value => value !== undefined) ?? 0;
    return { ...city, actions, tier: tier(actions) };
  });
  const reached = mapCities.filter(city => city.actions > 0);
  const [activeCity, setActiveCity] = useState<string | null>(null);
  const [focusIndex, setFocusIndex] = useState(0);
  const location = mapCities.find(city => city.id === activeCity);
  const legend = [
    { tier: 3, label: "Mais de 50 ações", count: mapCities.filter(city => city.tier === 3).length },
    { tier: 2, label: "11 a 50 ações", count: mapCities.filter(city => city.tier === 2).length },
    { tier: 1, label: "1 a 10 ações", count: mapCities.filter(city => city.tier === 1).length },
    { tier: 0, label: "Sem ações registradas", count: mapCities.filter(city => city.tier === 0).length },
  ];

  return <div className="st-heat">
    <div className="st-heat-stage" onPointerLeave={() => setActiveCity(null)}>
      <svg viewBox="-30 -15 580 650" role="group" aria-label={`Mapa de calor: ${reached.length} municípios com ações do ${axisName}. Use as setas do teclado para explorar.`} onKeyDown={event => {
        let next = focusIndex;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (focusIndex + 1) % reached.length;
        else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (focusIndex - 1 + reached.length) % reached.length;
        else return;
        event.preventDefault();
        event.currentTarget.querySelector<SVGPathElement>(`[data-city-id="${reached[next].id}"]`)?.focus();
      }}>
        {mapCities.map(city => {
          const index = city.actions > 0 ? reached.indexOf(city) : -1;
          return <path key={city.id} d={city.path} data-city-id={city.id} className={`st-heat-city st-heat-tier-${city.tier}${city.id === activeCity ? " is-selected" : ""}`}
            tabIndex={index < 0 ? undefined : index === focusIndex ? 0 : -1} role={index < 0 ? undefined : "img"} aria-hidden={index < 0 ? true : undefined}
            aria-label={index < 0 ? undefined : `${city.name}: ${city.actions} ${city.actions === 1 ? "ação" : "ações"}`}
            onPointerEnter={event => { if (event.pointerType !== "touch") setActiveCity(city.id); }} onClick={() => setActiveCity(city.id)}
            onFocus={() => { if (index >= 0) setFocusIndex(index); setActiveCity(city.id); }} onBlur={() => setActiveCity(null)} />;
        })}
      </svg>
      {location && <div className="st-heat-tooltip" role="tooltip" style={{ left: `clamp(90px, ${(location.center[0] + 30) / 580 * 100}%, calc(100% - 90px))`, top: `${(location.center[1] + 15) / 650 * 100}%`, transform: location.center[1] < 220 ? "translate(-50%, 12px)" : "translate(-50%, calc(-100% - 12px))" }}>
        <strong>{location.name}</strong><span>{location.actions ? `${location.actions} ${location.actions === 1 ? "ação" : "ações"}` : "Sem ações registradas"}</span>
      </div>}
    </div>
    <ul className="st-heat-legend" aria-label="Legenda do mapa de calor">
      {legend.filter(item => item.count > 0).map(item => <li key={item.tier}><i className={`st-heat-tier-${item.tier}`} aria-hidden="true" />{item.label}<span>{item.count} {item.count === 1 ? "município" : "municípios"}</span></li>)}
    </ul>
  </div>;
}

type AxisPulseProps = {
  /** Id da seção (âncora). */
  id: string;
  /** Nome do eixo como aparece no texto, por exemplo "Eixo Startups". */
  axisName: string;
  stats: AxisStats;
  period: string;
  /** Blocos do mosaico; por padrão, os tipos de ação do eixo. */
  formats?: { title: string; items: AxisStats["types"] };
};

export function AxisPulse({ id, axisName, stats, period, formats }: AxisPulseProps) {
  const stateTotal = municipalities.length;
  const coverage = Math.round(stats.municipalities / stateTotal * 100);
  const leader = stats.cities[0];
  const mosaic = formats ?? { title: "Formatos das ações", items: stats.types };
  return <section className="st-pulse" id={id} aria-labelledby={`${id}-title`}><div className="container">
    <div className="st-pulse-heading">
      <div><SectionLabel>AÇÕES E RESULTADOS · {period}</SectionLabel><h2 id={`${id}-title`}>O eixo em movimento</h2></div>
      <p>Explore ano a ano, veja como as ações se distribuem e passe pelo mapa para descobrir onde o {axisName} chegou.</p>
    </div>

    <article className="st-pulse-card st-pulse-card-wide"><h3 className="sr-only">Evolução das ações por ano</h3><Timeline stats={stats} period={period} /></article>

    <div className="st-pulse-grid">
      <article className="st-pulse-card">
        <div className="st-pulse-card-head"><h3>{mosaic.title}</h3><p>Cada bloco tem o tamanho da sua participação no total de {stats.actions} ações.</p></div>
        <FormatMosaic types={mosaic.items} total={stats.actions} />
      </article>
      <article className="st-pulse-card st-pulse-card-map">
        <div className="st-pulse-card-head"><h3>Alcance no Maranhão</h3><p><strong className="st-pulse-coverage">{stats.municipalities}</strong> de {stateTotal} municípios ({coverage}%) com ações presenciais ou remotas. {leader.name} lidera, com {acoes(leader.actions)}.</p></div>
        <ReachMap cities={stats.cities} axisName={axisName} />
      </article>
    </div>
  </div></section>;
}
