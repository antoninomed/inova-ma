"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import {
  GraduationCap,
  Layers3,
  ListChecks,
  MapPin,
  UsersRound,
  Wrench,
} from "lucide-react";
import type { ImpactMetric } from "@/content/impact";

const icons = {
  municipalities: MapPin,
  impacts: UsersRound,
  actions: ListChecks,
  axes: Layers3,
  workshops: Wrench,
  training: GraduationCap,
};
const number = new Intl.NumberFormat("pt-BR");
const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(callback: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

export function ResultsCarousel({
  metrics,
  period,
}: {
  metrics: ImpactMetric[];
  period: string;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDListElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );

  useEffect(() => {
    const viewport = viewportRef.current;
    const group = groupRef.current;
    if (!viewport || !group || reducedMotion || metrics.length < 2) return;
    const scrollViewport = viewport;
    let frame = 0;
    let previous = 0;
    let position = viewport.scrollLeft;
    let lastWritten = viewport.scrollLeft;
    let width = group.getBoundingClientRect().width;
    const observer = new ResizeObserver(() => {
      width = group.getBoundingClientRect().width;
      position = scrollViewport.scrollLeft;
      lastWritten = scrollViewport.scrollLeft;
    });
    observer.observe(group);
    function animate(time: number) {
      const elapsed = previous ? Math.min(time - previous, 64) : 0;
      previous = time;
      if (width > 0) {
        if (Math.abs(scrollViewport.scrollLeft - lastWritten) > 1)
          position = scrollViewport.scrollLeft;
        position = (position + elapsed * 0.035) % width;
        scrollViewport.scrollLeft = position;
        lastWritten = scrollViewport.scrollLeft;
      }
      frame = window.requestAnimationFrame(animate);
    }
    frame = window.requestAnimationFrame(animate);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [reducedMotion, metrics.length]);

  return (
    <section
      className="results"
      id="resultados"
      aria-labelledby="results-title"
    >
      <div className="results-band">
        <div className="container results-inner">
          <h2 id="results-title">
            <span>Inova</span> <span>em números</span>
            <span className="results-period">{period}</span>
          </h2>
          <div
            ref={viewportRef}
            id="results-viewport"
            className="results-viewport"
            role="region"
            aria-label={`Resultados gerais do Inova Maranhão de ${period}. Use as setas para navegar.`}
            tabIndex={0}
            onKeyDown={(event) => {
              const viewport = viewportRef.current;
              if (!viewport) return;
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                viewport.scrollBy({
                  left:
                    (event.key === "ArrowRight" ? 1 : -1) *
                    Math.min(viewport.clientWidth * 0.8, 320),
                  behavior: "instant",
                });
              } else if (event.key === "Home" || event.key === "End") {
                event.preventDefault();
                viewport.scrollTo({
                  left:
                    event.key === "Home"
                      ? 0
                      : Math.max(
                          0,
                          (groupRef.current?.offsetWidth ?? 0) -
                            viewport.clientWidth,
                        ),
                  behavior: "instant",
                });
              }
            }}
          >
            <div className="results-track">
              {[false, true].map((duplicate) => (
                <dl
                  key={String(duplicate)}
                  ref={duplicate ? undefined : groupRef}
                  className={`results-metrics${duplicate ? " results-metrics-copy" : ""}`}
                  aria-hidden={duplicate ? true : undefined}
                >
                  {metrics.map((metric) => {
                    const Icon = icons[metric.icon];
                    return (
                      <div className="results-metric" key={metric.id}>
                        <dt>
                          <Icon
                            aria-hidden="true"
                            className="results-metric-icon"
                            strokeWidth={1.4}
                          />
                          <span>
                            {metric.label}
                          </span>
                        </dt>
                        <dd>
                          {number.format(metric.value)}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
