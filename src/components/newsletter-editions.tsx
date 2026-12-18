"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { NewsletterEdition } from "@/content/newsletter";

const filters = ["Todas", "2026", "2025"] as const;

/** Acervo da newsletter com filtro por ano. */
export function NewsletterEditions({ editions }: { editions: NewsletterEdition[] }) {
  const [year, setYear] = useState<(typeof filters)[number]>("Todas");
  const visible = year === "Todas" ? editions : editions.filter(edition => edition.year === year);
  return <>
    <div className="nl-filters" role="group" aria-label="Filtrar edições por ano">
      {filters.map(filter => <button key={filter} type="button" aria-pressed={filter === year} onClick={() => setYear(filter)}>{filter}</button>)}
    </div>
    <p className="sr-only" aria-live="polite">{visible.length} edições exibidas</p>
    <ul className="nl-grid">
      {visible.map(edition => <li key={edition.url}>
        <a className="nl-card" href={edition.url} target="_blank" rel="noopener noreferrer">
          <span className="nl-card-photo">
            <Image src={edition.image.src} alt={edition.image.alt} fill sizes="(max-width: 520px) 124px, (max-width: 1080px) 50vw, 400px" />
          </span>
          <span className="nl-card-body">
            <span className="nl-card-date">{edition.date}</span>
            <span className="nl-card-title">{edition.title}</span>
            <span className="nl-card-topics">{edition.topics}</span>
            <span className="nl-card-cta">Ler edição<ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></span>
          </span>
        </a>
      </li>)}
    </ul>
  </>;
}
