"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { axes } from "@/content/site";
import data from "@/content/datasecti.json";
import municipalities from "@/data/station-map.json";
import { SectionLabel, TextLink } from "./ui";
import { AxisMark } from "./official-mark";

const normalize = (name: string) => name.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]/g, "");
const cityStats = new Map(data.overall.cities.map(city => [normalize(city.name), city]));
const mapCities = municipalities.map(city => {
  const stats = cityStats.get(normalize(city.name));
  return { ...city, actions: stats?.actions ?? 0, participations: stats?.municipalParticipations ?? 0, reportedActions: stats?.reportedParticipationActions ?? 0 };
});
const format = new Intl.NumberFormat("pt-BR");
const actionCount = (count: number) => `${format.format(count)} ${count === 1 ? "ação" : "ações"}`;
const intensity = (count: number) => count === 0 ? "none" : count <= 10 ? "low" : count <= 50 ? "medium" : "high";
const participationCount = (city: typeof mapCities[number]) => city.reportedActions > 0 || city.actions === 0
  ? `${format.format(city.participations)} ${city.participations === 1 ? "participação registrada" : "participações registradas"}`
  : null;

export function Axes() {
  const [expandedAxis, setExpandedAxis] = useState<string | null>(null);
  const [activeCity, setActiveCity] = useState<string | null>(null);
  const [focusIndex, setFocusIndex] = useState(mapCities.findIndex(city => city.id === "2111300"));
  const mapRef = useRef<HTMLDivElement>(null);
  const location = mapCities.find(city => city.id === activeCity);

  useEffect(() => {
    if (!activeCity) return;
    const closeOutside = (event: PointerEvent) => {
      if (!mapRef.current?.contains(event.target as Node)) setActiveCity(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveCity(null);
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeCity]);

  useEffect(() => {
    const selectFromHash = () => {
      const axis = axes.find(axis => window.location.hash === `#eixo-${axis.id}`);
      if (axis) setExpandedAxis(axis.id);
    };
    const frame = window.requestAnimationFrame(selectFromHash);
    window.addEventListener("hashchange", selectFromHash);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", selectFromHash);
    };
  }, []);

  return (
    <section className="axes section-space" id="eixos" aria-labelledby="axes-title">
      <div className="container">
        <div className="axes-heading">
          <div><SectionLabel number="03">EIXOS DE ATUAÇÃO</SectionLabel><h2 id="axes-title">Inovação em cada eixo</h2></div>
          <p>Veja onde nossas ações chegaram e conheça as iniciativas de cada eixo.</p>
        </div>
        <div className="axes-panel">
          <div className="axis-territory">
            <h3>Ações pelo Maranhão</h3>
            <p className="axis-map-summary"><strong>{actionCount(data.overall.actions)}</strong> · {data.overall.municipalities} municípios · {data.period}</p>
            <figure className="axis-map">
              <div className="axis-map-stage" ref={mapRef} onPointerLeave={event => { if (event.pointerType === "mouse") setActiveCity(null); }}>
              <svg viewBox="-30 -15 580 650" role="group" aria-label="Ações por município. Passe o mouse, toque ou use as setas do teclado para explorar." onKeyDown={event => {
                let next = focusIndex;
                if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (focusIndex + 1) % mapCities.length;
                else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (focusIndex - 1 + mapCities.length) % mapCities.length;
                else if (event.key === "Home") next = 0;
                else if (event.key === "End") next = mapCities.length - 1;
                else return;
                event.preventDefault();
                event.currentTarget.querySelector<SVGPathElement>(`[data-city-id="${mapCities[next].id}"]`)?.focus();
              }}>
                {mapCities.map((city, index) => (
                  <path key={city.id} d={city.path}
                    className={`axis-municipality intensity-${intensity(city.actions)}${city.id === activeCity ? " is-selected" : ""}`}
                    data-city-id={city.id}
                    role="button" tabIndex={index === focusIndex ? 0 : -1}
                    aria-label={[`${city.name}: ${actionCount(city.actions)}`, participationCount(city)].filter(Boolean).join("; ")} aria-describedby={city.id === activeCity ? "axis-map-tooltip" : undefined}
                    onPointerEnter={event => { if (event.pointerType !== "touch") setActiveCity(city.id); }}
                    onFocus={() => { setFocusIndex(index); setActiveCity(city.id); }}
                    onBlur={() => setActiveCity(null)}
                    onClick={() => setActiveCity(city.id)}
                    onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setActiveCity(city.id); } }}
                  />
                ))}
              </svg>
              {location && <div id="axis-map-tooltip" className="axis-map-tooltip" role="tooltip" style={{ left: `clamp(120px, ${(location.center[0] + 30) / 580 * 100}%, calc(100% - 120px))`, top: `${(location.center[1] + 15) / 650 * 100}%`, transform: location.center[1] < 220 ? "translate(-50%, 12px)" : "translate(-50%, calc(-100% - 12px))" }}>
                <strong>{location.name}</strong><span>{actionCount(location.actions)}</span>
                {participationCount(location) && <span className="axis-map-participations">{participationCount(location)}</span>}
              </div>}
              </div>
              <figcaption className="axis-map-legend"><span><i className="intensity-none" /> 0</span><span><i className="intensity-low" /> 1–10</span><span><i className="intensity-medium" /> 11–50</span><span><i className="intensity-high" /> 51+ ações</span></figcaption>
            </figure>
          </div>
          <div className="axes-accordion" aria-label="Conheça os eixos de atuação">
            <span className="small-label">CONHEÇA CADA EIXO</span>
            {axes.map(axis => {
              const expanded = expandedAxis === axis.id;
              return <div className="axis-accordion-item" key={axis.id}>
                <h3><button id={`eixo-${axis.id}`} type="button" className="axis-accordion-trigger"
                  aria-expanded={expanded} aria-controls={`eixo-painel-${axis.id}`}
                  onClick={() => setExpandedAxis(expanded ? null : axis.id)}>
                  <span className="axis-accordion-mark"><AxisMark axisId={axis.id} /></span>
                  <span>{axis.title}</span><ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" />
                </button></h3>
                <div id={`eixo-painel-${axis.id}`} className="axis-accordion-content" role="region" aria-labelledby={`eixo-${axis.id}`} hidden={!expanded}>
                  <p className="axis-description">{axis.description[0]}</p>
                  <TextLink href={`/eixos/${axis.id}`}>Ver mais sobre o eixo</TextLink>
                </div>
              </div>;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
