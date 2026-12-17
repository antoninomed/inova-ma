"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, Building2, Check, MapPin, Minus, Plus, RotateCcw, Search, X } from "lucide-react";
import mapData from "@/data/station-map.json";
import { SectionLabel } from "./ui";
import "@/styles/station-network-map.css";

type Cycle = "federal" | "state";
type Municipality = { id: string; name: string; aliases: string[]; cycle: Cycle | null; center: number[]; path: string };
type View = { zoom: number; x: number; y: number };
const municipalities = mapData as Municipality[];
const network = municipalities.filter((city) => city.cycle);
const initialView: View = { zoom: 1, x: 260, y: 310 };
const filters = [
  { id: "all", label: "Toda a rede", count: network.length },
  { id: "federal", label: "Ciclo federal", count: network.filter((city) => city.cycle === "federal").length },
  { id: "state", label: "Ciclo estadual", count: network.filter((city) => city.cycle === "state").length },
] as const;
const normalize = (value: string) => value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]/g, "");
const constrain = (zoom: number, x: number, y: number): View => ({ zoom, x: Math.max(260 / zoom, Math.min(520 - 260 / zoom, x)), y: Math.max(310 / zoom, Math.min(620 - 310 / zoom, y)) });

export function StationNetworkMap() {
  const [filter, setFilter] = useState<"all" | Cycle>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("2111300");
  const [view, setView] = useState(initialView);
  const [dragging, setDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; y: number; view: View; scale: number; moved: boolean } | null>(null);
  const term = normalize(query);
  const filtered = network.filter((city) => (filter === "all" || city.cycle === filter) && (!term || [city.name, ...city.aliases].some((name) => normalize(name).includes(term))));
  const visibleIds = new Set(filtered.map((city) => city.id));
  const selected = filtered.find((city) => city.id === selectedId) ?? filtered[0] ?? null;
  const cycleLabel = selected?.cycle === "federal" ? "Ciclo federal · MCTI" : "Ciclo estadual · Prefeituras";

  function select(city: Municipality) {
    setSelectedId(city.id);
    if (view.zoom > 1) setView(constrain(view.zoom, city.center[0], city.center[1]));
  }

  function navigate(event: KeyboardEvent, target: "map" | "list") {
    if (!filtered.length) return;
    const current = filtered.findIndex((city) => city.id === selected?.id);
    let index = current;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") index = (current + 1) % filtered.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") index = (current - 1 + filtered.length) % filtered.length;
    else if (event.key === "Home") index = 0;
    else if (event.key === "End") index = filtered.length - 1;
    else if (event.key === " " || event.key === "Enter") { event.preventDefault(); return; }
    else return;
    event.preventDefault();
    const city = filtered[index];
    select(city);
    requestAnimationFrame(() => {
      if (target === "map") svgRef.current?.querySelector<SVGPathElement>(`[data-city="${city.id}"]`)?.focus();
      else {
        const button = listRef.current?.querySelector<HTMLButtonElement>(`[data-city="${city.id}"]`);
        button?.focus({ preventScroll: true });
        button?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
      }
    });
  }

  function zoom(delta: number) {
    const level = Math.max(1, Math.min(4, view.zoom + delta));
    setView(constrain(level, selected?.center[0] ?? view.x, selected?.center[1] ?? view.y));
  }

  return (
    <section className="stations-coverage" id="rede-estacoes" aria-labelledby="stations-coverage-title">
      <div className="container">
        <div className="station-map-heading"><div><SectionLabel>PRESENÇA NO TERRITÓRIO</SectionLabel><h2 id="stations-coverage-title">Conexões pelo Maranhão</h2><p>Encontre os municípios da rede Estação Tech e explore como a inclusão digital se espalha pelo estado.</p></div><a className="text-link" href="#galeria-estacoes">Conheça os espaços<ArrowUpRight size={18} aria-hidden="true" /></a></div>
        <div className="station-map-card">
          <div className="station-map-toolbar">
            <div className="station-map-filters" role="group" aria-label="Filtrar municípios por ciclo de implantação">{filters.map((item) => <button key={item.id} type="button" aria-pressed={filter === item.id} className={`station-map-filter${filter === item.id ? " is-active" : ""}`} data-cycle={item.id} onClick={() => { setFilter(item.id); setView(initialView); }}><span>{item.label}</span><span>{item.count}</span></button>)}</div>
            <label className="station-map-search"><Search size={18} aria-hidden="true" /><span className="sr-only">Buscar município da rede Estação Tech</span><input type="search" placeholder="Buscar município" value={query} onChange={(event) => { setQuery(event.target.value); setView(initialView); }} />{query && <button type="button" aria-label="Limpar busca" onClick={() => { setQuery(""); setView(initialView); }}><X size={17} aria-hidden="true" /></button>}</label>
          </div>
          <div className="station-map-layout">
            <div className={`station-map-canvas${dragging ? " is-dragging" : ""}`}>
              <span className="station-map-place">MARANHÃO<span>Rede Estação Tech</span></span>
              <div className="station-map-controls" role="group" aria-label="Controles do mapa"><button type="button" aria-label="Aumentar zoom do mapa" disabled={view.zoom >= 4} onClick={() => zoom(0.5)}><Plus size={18} aria-hidden="true" /></button><button type="button" aria-label="Diminuir zoom do mapa" disabled={view.zoom <= 1} onClick={() => zoom(-0.5)}><Minus size={18} aria-hidden="true" /></button><button type="button" aria-label="Mostrar mapa completo" onClick={() => setView(initialView)}><RotateCcw size={17} aria-hidden="true" /></button></div>
              <p className="sr-only" id="station-map-help">Selecione um município no mapa ou na lista. No mapa, use as setas para percorrer os municípios. Aumente o zoom para explorar os detalhes e arraste para mover.</p>
              <svg ref={svgRef} className="station-map-svg" viewBox={`${view.x - 260 / view.zoom} ${view.y - 310 / view.zoom} ${520 / view.zoom} ${620 / view.zoom}`} role="group" aria-labelledby="station-map-title" aria-describedby="station-map-help" onPointerDown={(event) => { if (view.zoom > 1 && event.isPrimary && event.button === 0) drag.current = { x: event.clientX, y: event.clientY, view, scale: event.currentTarget.getScreenCTM()?.a ?? 1, moved: false }; }} onPointerMove={(event) => {
                const start = drag.current;
                if (!start) return;
                const dx = event.clientX - start.x, dy = event.clientY - start.y;
                if (!start.moved && Math.hypot(dx, dy) < 6) return;
                start.moved = true;
                setDragging(true);
                if (!event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.setPointerCapture(event.pointerId);
                setView(constrain(start.view.zoom, start.view.x - dx / start.scale, start.view.y - dy / start.scale));
              }} onPointerUp={(event) => { const moved = drag.current?.moved; if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId); setDragging(false); if (moved) requestAnimationFrame(() => { drag.current = null; }); else drag.current = null; }} onPointerCancel={() => { drag.current = null; setDragging(false); }} style={{ touchAction: view.zoom > 1 ? "none" : "pan-y" }}>
                <title id="station-map-title">Municípios da rede Estação Tech no Maranhão</title>
                {municipalities.map((city) => { const visible = visibleIds.has(city.id); return <path key={city.id} data-city={city.id} d={city.path} fillRule="evenodd" vectorEffect="non-scaling-stroke" className={`station-map-municipality${city.cycle ? ` is-${city.cycle}` : ""}${city.cycle && !visible ? " is-muted" : ""}${selected?.id === city.id ? " is-selected" : ""}`} role={visible ? "button" : undefined} aria-label={visible ? `${city.name}, ${city.cycle === "federal" ? "ciclo federal" : "ciclo estadual"}` : undefined} aria-pressed={visible ? selected?.id === city.id : undefined} aria-hidden={!visible} tabIndex={visible && selected?.id === city.id ? 0 : -1} onKeyDown={visible ? (event) => navigate(event, "map") : undefined} onClick={visible ? () => { if (!drag.current?.moved) select(city); } : undefined}>{visible && <title>{city.name}</title>}</path>; })}
                {selected && <path className="station-map-selection-outline" d={selected.path} fill="none" fillRule="evenodd" vectorEffect="non-scaling-stroke" aria-hidden="true" />}
              </svg>
              <div className="station-map-legend" aria-label="Legenda do mapa"><span><i className="is-federal" />Ciclo federal</span><span><i className="is-state" />Ciclo estadual</span><span><i />Demais municípios</span></div>
            </div>
            <div className="station-map-sidebar">
              <div className="station-map-detail" aria-live="polite" aria-atomic="true">{selected ? <><span className="station-map-detail-icon"><MapPin size={23} aria-hidden="true" /></span><span className="station-map-detail-label">MUNICÍPIO SELECIONADO</span><h3>{selected.name}</h3>{selected.aliases.length > 0 && <p className="station-map-alias">Também conhecido como {selected.aliases[0]}</p>}<span className="station-map-cycle" data-cycle={selected.cycle}>{cycleLabel}</span><p><Building2 size={16} aria-hidden="true" />Integra a rede Estação Tech</p></> : <><Search size={24} aria-hidden="true" /><h3>Nenhum município encontrado</h3><p>Tente outro nome ou limpe a busca.</p><button className="text-link" type="button" onClick={() => { setQuery(""); setFilter("all"); setView(initialView); }}>Ver toda a rede<ArrowUpRight size={17} aria-hidden="true" /></button></>}</div>
              <div className="station-map-list-heading"><h3 id="station-map-list-title">Explore a rede</h3><span role="status">{filtered.length} {filtered.length === 1 ? "município" : "municípios"}</span></div>
              <ul ref={listRef} className="station-map-list" role="listbox" aria-labelledby="station-map-list-title" aria-label="Municípios da rede" onKeyDown={(event) => navigate(event, "list")}>{filtered.map((city) => <li key={city.id} role="none"><button type="button" role="option" data-city={city.id} aria-selected={selected?.id === city.id} tabIndex={selected?.id === city.id ? 0 : -1} onClick={() => select(city)}><span className="station-map-list-dot" data-cycle={city.cycle} /><span>{city.name}</span>{selected?.id === city.id ? <Check size={17} aria-hidden="true" /> : <ArrowUpRight size={15} aria-hidden="true" />}</button></li>)}</ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
