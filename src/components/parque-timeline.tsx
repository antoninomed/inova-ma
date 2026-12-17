"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  LayoutGrid,
  List,
  MoveHorizontal,
} from "lucide-react";
import { parqueTecnologico } from "@/content/parque";

const periods = parqueTecnologico.periods;

export function ParqueTimeline() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const button = tabs.current[active];
    if (button?.parentElement) {
      const rail = button.parentElement;
      const reveal = () =>
        rail.scrollTo({
          left: button.offsetLeft - (rail.clientWidth - button.offsetWidth) / 2,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "instant"
            : "smooth",
        });
      reveal();
      const resizeObserver = new ResizeObserver(reveal);
      resizeObserver.observe(rail);
      return () => resizeObserver.disconnect();
    }
  }, [active, expanded]);

  function select(index: number, focus = false) {
    setActive(index);
    if (focus) tabs.current[index]?.focus({ preventScroll: true });
  }

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight":
        next = (index + 1) % periods.length;
        break;
      case "ArrowLeft":
        next = (index - 1 + periods.length) % periods.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = periods.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    select(next, true);
  }

  return (
    <div className="ptra-timeline">
      <div className="ptra-timeline-toolbar">
        <p>
          <span className="ptra-live-dot" aria-hidden="true" />
          2022 — 2026
          <span className="ptra-toolbar-divider" aria-hidden="true" />
          Uma trajetória em construção
        </p>
        <button
          type="button"
          className="ptra-view-toggle"
          aria-expanded={expanded}
          aria-controls="ptra-timeline-content"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? (
            <List size={16} aria-hidden="true" />
          ) : (
            <LayoutGrid size={16} aria-hidden="true" />
          )}
          {expanded ? "Explorar por período" : "Ver todos os períodos"}
        </button>
      </div>

      {!expanded && (
        <>
          <div
            className="ptra-year-tabs"
            role="tablist"
            aria-label="Períodos da trajetória do Parque Tecnológico"
          >
            {periods.map((period, index) => (
              <button
                key={period.year}
                ref={(element) => {
                  tabs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`ptra-tab-${index}`}
                aria-selected={active === index}
                aria-controls={`ptra-panel-${index}`}
                tabIndex={active === index ? 0 : -1}
                className={`ptra-year-tab${active === index ? " is-active" : ""}${index < active ? " is-past" : ""}`}
                onClick={() => select(index)}
                onKeyDown={(event) => handleKey(event, index)}
              >
                <span className="ptra-year-label">{period.year}</span>
                <span className="ptra-year-track" aria-hidden="true">
                  <span className="ptra-year-dot">
                    {index < active ? <Check size={12} /> : null}
                  </span>
                </span>
                <span className="ptra-year-caption">
                  {index < 4
                    ? `${period.events.length} marcos`
                    : index === 4
                      ? "1º semestre"
                      : "2º semestre"}
                </span>
              </button>
            ))}
          </div>
          <p className="ptra-timeline-hint">
            <MoveHorizontal size={14} aria-hidden="true" />
            Selecione um período para explorar os marcos.
          </p>
        </>
      )}

      <div
        id="ptra-timeline-content"
        className={expanded ? "ptra-timeline-overview" : "ptra-timeline-detail"}
      >
        {periods.map((period, index) => (
          <article
            key={period.year}
            id={`ptra-panel-${index}`}
            role={expanded ? undefined : "tabpanel"}
            aria-labelledby={
              expanded ? `ptra-period-heading-${index}` : `ptra-tab-${index}`
            }
            hidden={!expanded && active !== index}
            tabIndex={expanded ? undefined : 0}
            className="ptra-period"
          >
            <div className="ptra-period-intro">
              <span className="ptra-period-number">
                CAPÍTULO {String(index + 1).padStart(2, "0")}
              </span>
              <p className="ptra-period-year" aria-hidden="true">
                {period.year}
              </p>
              <h3 id={`ptra-period-heading-${index}`}>
                <span className="sr-only">{period.year}: </span>
                {period.title}
              </h3>
            </div>
            <ul className="ptra-events">
              {period.events.map((event, eventIndex) => (
                <li key={event}>
                  <span className="ptra-event-index" aria-hidden="true">
                    {String(eventIndex + 1).padStart(2, "0")}
                  </span>
                  <p>{event}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {!expanded && (
        <div className="ptra-timeline-footer">
          <p role="status" aria-live="polite" aria-atomic="true">
            <strong>{periods[active].year}</strong>
            <span>
              Período {active + 1} de {periods.length}
            </span>
          </p>
          <div
            className="ptra-timeline-controls"
            aria-label="Navegar entre períodos"
          >
            <button
              type="button"
              aria-label="Período anterior"
              disabled={active === 0}
              onClick={() => select(active - 1)}
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Próximo período"
              disabled={active === periods.length - 1}
              onClick={() => select(active + 1)}
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
      <noscript>
        <p className="ptra-no-script">
          Para consultar todos os períodos sem JavaScript,{" "}
          <a href={`${parqueTecnologico.sourceUrl}#page=4`}>
            acesse a linha do tempo no PDF
          </a>
          .
        </p>
      </noscript>
    </div>
  );
}
