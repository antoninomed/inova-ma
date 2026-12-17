"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { axes } from "@/content/site";
import { SectionLabel, TextLink } from "./ui";
import { AxisMark } from "./official-mark";

export function Axes() {
  const [selectedAxis, setSelectedAxis] = useState(0);
  const [selectedLocation, setSelectedLocation] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectAxis = useCallback((index: number) => {
    setSelectedAxis(index);
    setSelectedLocation(0);
  }, []);

  useEffect(() => {
    const selectFromHash = () => {
      const index = axes.findIndex((axis) => window.location.hash === `#eixo-${axis.id}`);
      if (index >= 0) selectAxis(index);
    };
    const frame = window.requestAnimationFrame(selectFromHash);
    window.addEventListener("hashchange", selectFromHash);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", selectFromHash);
    };
  }, [selectAxis]);

  return (
    <section className="axes section-space" id="eixos" aria-labelledby="axes-title">
      <div className="container">
        <div className="axes-heading">
          <div>
            <SectionLabel number="03">EIXOS DE ATUAÇÃO</SectionLabel>
            <h2 id="axes-title">Inovação em cada eixo</h2>
          </div>
          <p>Conheça as iniciativas de cada eixo de atuação.</p>
        </div>

        <div className="axes-tabs" role="tablist" aria-label="Eixos de atuação">
          {axes.map((axis, index) => (
            <button
              key={axis.id}
              ref={(element) => { tabRefs.current[index] = element; }}
              id={`eixo-${axis.id}`}
              type="button"
              role="tab"
              className={`axes-tab${selectedAxis === index ? " is-active" : ""}`}
              aria-selected={selectedAxis === index}
              aria-controls={`eixo-painel-${axis.id}`}
              tabIndex={selectedAxis === index ? 0 : -1}
              onClick={() => selectAxis(index)}
              onKeyDown={(event) => {
                let next = index;
                if (event.key === "ArrowRight") next = (index + 1) % axes.length;
                else if (event.key === "ArrowLeft") next = (index - 1 + axes.length) % axes.length;
                else if (event.key === "Home") next = 0;
                else if (event.key === "End") next = axes.length - 1;
                else return;
                event.preventDefault();
                selectAxis(next);
                tabRefs.current[next]?.focus();
              }}
            >
              <span className="axes-tab-mark"><AxisMark axisId={axis.id} /></span>{axis.title}
            </button>
          ))}
        </div>

        {axes.map((axis, axisIndex) => {
          const active = selectedAxis === axisIndex;
          const locationIndex = active ? selectedLocation : 0;
          const location = axis.locations[locationIndex];

          return (
            <div
              key={axis.id}
              id={`eixo-painel-${axis.id}`}
              className="axes-panel"
              role="tabpanel"
              aria-labelledby={`eixo-${axis.id}`}
              hidden={!active}
              tabIndex={0}
            >
              <div className="axis-overview">
                <span className="small-label">SOBRE O EIXO</span>
                <span className="axis-overview-icon"><AxisMark axisId={axis.id} /></span>
                <h3>{axis.title}</h3>
                <p className="axis-tagline">{axis.summary}</p>
                <div className="axis-description">
                  {axis.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
                <TextLink href={axis.id === "ecossistema" ? "/eixos/ecossistema/#mapeamento-ecossistema" : `/eixos/${axis.id}`}>{axis.id === "ecossistema" ? "Explore o mapeamento" : "Conheça o eixo"}</TextLink>
              </div>

              <div className="axis-territory">
                <div className="axis-column-heading">
                  <span className="small-label">ONDE ACONTECE</span>
                </div>
                <figure className="axis-map" aria-label={`Locais das ações de ${axis.title} no Maranhão.`}>
                  <div className="axis-map-stage">
                    <Image src="/images/maranhao.svg" alt="Mapa territorial do Maranhão, com base na malha do IBGE" fill sizes="240px" />
                    {axis.locations.map((point, index) => (
                      <button
                        key={point.city}
                        type="button"
                        className={`axis-map-point${index === locationIndex ? " is-selected" : ""}`}
                        style={{ left: `${point.position[0] / 390 * 100}%`, top: `${point.position[1] / 470 * 100}%` }}
                        aria-label={`${point.city}: ${point.activity}`}
                        aria-pressed={index === locationIndex}
                        title={`${point.city} — ${point.activity}`}
                        onClick={() => setSelectedLocation(index)}
                      >
                        <span className="axis-map-dot" />
                        <span className="axis-map-city">{point.city}</span>
                      </button>
                    ))}
                  </div>
                  <figcaption>Maranhão · {axis.title}</figcaption>
                </figure>
                {location ? (
                  <div className="axis-location" aria-live="polite" aria-atomic="true">
                    <MapPin aria-hidden="true" size={18} strokeWidth={1.5} />
                    <div><strong>{location.city}</strong><p>{location.activity}</p></div>
                  </div>
                ) : (
                  <p className="axis-location-empty">Os locais das ações serão divulgados aqui.</p>
                )}
              </div>

            </div>
          );
        })}
      </div>
    </section>
  );
}
