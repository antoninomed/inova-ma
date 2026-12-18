"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { heroSlides } from "@/content/site";
import { OfficialMark } from "./official-mark";

const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribeToMotionPreference(callback: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

export function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );
  const rotating = !paused && !reducedMotion;

  function goTo(index: number) {
    setActive((index + heroSlides.length) % heroSlides.length);
    setPaused(true);
  }

  useEffect(() => {
    if (!rotating || hovered || focused) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setActive((current) => (current + 1) % heroSlides.length);
      }
    }, 7000);
    return () => window.clearInterval(timer);
  }, [rotating, hovered, focused, active]);

  return (
    <section
      className="hero"
      id="inicio"
      aria-label="Destaques do Inova Maranhão"
      aria-roledescription="carrossel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false);
      }}
      onKeyDown={(event) => {
        if ((event.target as HTMLElement).closest("a")) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          goTo(active + (event.key === "ArrowRight" ? 1 : -1));
        }
      }}
      onTouchStart={(event) => {
        if (
          event.touches.length !== 1 ||
          (event.target as HTMLElement).closest("a, button")
        ) {
          touchStart.current = null;
          return;
        }
        const touch = event.touches[0];
        touchStart.current = { x: touch.clientX, y: touch.clientY };
      }}
      onTouchCancel={() => {
        touchStart.current = null;
      }}
      onTouchEnd={(event) => {
        if (!touchStart.current) return;
        const touch = event.changedTouches[0];
        const deltaX = touch.clientX - touchStart.current.x;
        const deltaY = touch.clientY - touchStart.current.y;
        touchStart.current = null;
        if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY)) {
          goTo(active + (deltaX < 0 ? 1 : -1));
        }
      }}
    >
      <h1 className="sr-only">Inova Maranhão — destaques do programa</h1>
      <div className="hero-slides" aria-live={rotating ? "off" : "polite"}>
        {heroSlides.map((slide, index) => (
          <article
            key={slide.id}
            id={`hero-slide-${slide.id}`}
            className={`hero-slide${active === index ? " is-active" : ""}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} de ${heroSlides.length}: ${slide.label}`}
            aria-hidden={active !== index}
            inert={active !== index}
          >
            <Image
              src={slide.image.src}
              alt={slide.image.alt}
              fill
              sizes="100vw"
              preload={index === 0}
              loading={index === 0 ? undefined : "eager"}
              className={`hero-photo hero-photo-${slide.id}`}
            />
            <div className="container hero-main">
              <div className="hero-copy">
                <OfficialMark
                  asset={slide.brand}
                  className={`hero-program-brand${"brandTone" in slide && slide.brandTone === "white" ? " hero-program-brand-white" : ""}`}
                  decorative
                />
                <h2 className="hero-title">
                  {slide.title.map((line, lineIndex) => (
                    <span key={lineIndex}>{line}</span>
                  ))}
                </h2>
                <div className="hero-body">
                  <p className="hero-description">{slide.description}</p>
                  <div className="hero-actions">
                    <Link href={slide.action.href} className="hero-cta">
                      {slide.action.label}
                      <ChevronRight aria-hidden="true" size={20} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="hero-controls">
        <button
          type="button"
          className="hero-arrow hero-arrow-previous"
          aria-label="Destaque anterior"
          onClick={() => goTo(active - 1)}
        >
          <ChevronLeft aria-hidden="true" size={24} strokeWidth={1.6} />
        </button>
        <button
          type="button"
          className="hero-arrow hero-arrow-next"
          aria-label="Próximo destaque"
          onClick={() => goTo(active + 1)}
        >
          <ChevronRight aria-hidden="true" size={24} strokeWidth={1.6} />
        </button>
        <div
          className="hero-pagination"
          role="group"
          aria-label="Escolher destaque"
        >
          {heroSlides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              className={`hero-dot${active === index ? " is-active" : ""}`}
              aria-label={`Mostrar destaque ${index + 1}: ${slide.label}`}
              aria-current={active === index ? "true" : undefined}
              aria-controls={`hero-slide-${slide.id}`}
              onClick={() => goTo(index)}
            >
              <span />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
