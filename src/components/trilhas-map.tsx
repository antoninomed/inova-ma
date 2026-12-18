"use client";

import { useEffect, useRef, useState } from "react";
import municipalities from "@/data/station-map.json";
import { trilhas } from "@/content/startups";

const normalize = (name: string) => name.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]/g, "");
const participants = new Set(trilhas.municipalities.map(normalize));
const mapCities = municipalities.map(city => ({ ...city, enrolled: [city.name, ...city.aliases].some(name => participants.has(normalize(name))) }));
const enrolledCities = mapCities.filter(city => city.enrolled);

export function TrilhasMap() {
  const [activeCity, setActiveCity] = useState<string | null>(null);
  const [focusIndex, setFocusIndex] = useState(Math.max(0, enrolledCities.findIndex(city => city.id === "2111300")));
  const stageRef = useRef<HTMLDivElement>(null);
  const location = mapCities.find(city => city.id === activeCity);

  useEffect(() => {
    if (!activeCity) return;
    const closeOutside = (event: PointerEvent) => { if (!stageRef.current?.contains(event.target as Node)) setActiveCity(null); };
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setActiveCity(null); };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => { document.removeEventListener("pointerdown", closeOutside); document.removeEventListener("keydown", closeOnEscape); };
  }, [activeCity]);

  return <figure className="st-trilhas-map" aria-labelledby="st-reach-title">
    <div className="st-trilhas-map-stage" ref={stageRef} onPointerLeave={event => { if (event.pointerType === "mouse") setActiveCity(null); }}>
      <svg viewBox="-30 -15 580 650" role="group" aria-label={`Municípios com alunos no Programa Trilhas em 2026: ${enrolledCities.length}. Passe o mouse, toque ou use as setas do teclado para explorar.`} onKeyDown={event => {
        let next = focusIndex;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (focusIndex + 1) % enrolledCities.length;
        else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (focusIndex - 1 + enrolledCities.length) % enrolledCities.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = enrolledCities.length - 1;
        else return;
        event.preventDefault();
        event.currentTarget.querySelector<SVGPathElement>(`[data-city-id="${enrolledCities[next].id}"]`)?.focus();
      }}>
        {mapCities.map(city => {
          const index = city.enrolled ? enrolledCities.indexOf(city) : -1;
          return <path key={city.id} d={city.path} data-city-id={city.id}
            className={`st-trilhas-municipality${city.enrolled ? " is-enrolled" : ""}${city.id === activeCity ? " is-selected" : ""}`}
            role={city.enrolled ? "button" : undefined} tabIndex={city.enrolled ? (index === focusIndex ? 0 : -1) : undefined}
            aria-label={city.enrolled ? `${city.name}: município com alunos no Trilhas 2026` : undefined}
            aria-hidden={city.enrolled ? undefined : true}
            aria-describedby={city.id === activeCity ? "st-trilhas-map-tooltip" : undefined}
            onPointerEnter={event => { if (event.pointerType !== "touch") setActiveCity(city.id); }}
            onFocus={() => { if (city.enrolled) setFocusIndex(index); setActiveCity(city.id); }}
            onBlur={() => setActiveCity(null)}
            onClick={() => setActiveCity(city.id)} />;
        })}
      </svg>
      {location && <div id="st-trilhas-map-tooltip" className="st-trilhas-map-tooltip" role="tooltip" style={{ left: `clamp(110px, ${(location.center[0] + 30) / 580 * 100}%, calc(100% - 110px))`, top: `${(location.center[1] + 15) / 650 * 100}%`, transform: location.center[1] < 220 ? "translate(-50%, 12px)" : "translate(-50%, calc(-100% - 12px))" }}>
        <strong>{location.name}</strong><span>{location.enrolled ? "Com alunos no Trilhas 2026" : "Sem alunos inscritos em 2026"}</span>
      </div>}
    </div>
  </figure>;
}
