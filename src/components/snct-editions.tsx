"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Bot, CalendarDays, Check, Gamepad2, Images, Landmark, MapPin, Maximize2, Mic, MonitorSmartphone, Rocket, X } from "lucide-react";
import { snctEditions, type SnctPhoto, type SnctSpace } from "@/content/snct";
import "@/styles/photo-gallery.css";

const spaceIcons: Record<SnctSpace["icon"], typeof Rocket> = { startups: Rocket, robotics: Bot, games: Gamepad2, stations: MonitorSmartphone, podcast: Mic };

function PhotoButton({ photo, index, onOpen, sizes, className }: { photo: SnctPhoto; index: number; onOpen: (index: number) => void; sizes: string; className?: string }) {
  return <button type="button" className={`snct-ed-photo${className ? ` ${className}` : ""}`} aria-label={`Ampliar foto: ${photo.caption}`} aria-haspopup="dialog" onClick={() => onOpen(index)}>
    <Image src={photo.src} alt="" fill sizes={sizes} style={{ objectPosition: photo.position }} />
    <span className="snct-ed-photo-caption">{photo.caption}</span>
    <span className="snct-ed-photo-zoom" aria-hidden="true"><Maximize2 size={15} /></span>
  </button>;
}

export function SnctEditions() {
  const [selected, setSelected] = useState(snctEditions.length - 1);
  const [active, setActive] = useState<number | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const edition = snctEditions[selected];
  const photo = active === null ? null : edition.photos[active];

  function select(index: number, focus = false) {
    setSelected(index);
    if (focus) tabs.current[index]?.focus();
  }

  function open(index: number) {
    setActive(index);
    dialog.current?.showModal();
  }

  function move(delta: number) {
    setActive((index) => index === null ? null : (index + delta + edition.photos.length) % edition.photos.length);
  }

  return (
    <div className="snct-editions">
      <div className="snct-edition-tabs" role="tablist" aria-label="Edições da SNCT no Maranhão">
        {snctEditions.map((item, index) => (
          <button key={item.year} type="button" role="tab" className={`snct-edition-tab snct-theme-${item.year}`} id={`snct-tab-${item.year}`} aria-selected={index === selected} aria-controls={`snct-panel-${item.year}`} tabIndex={index === selected ? 0 : -1} ref={(element) => { tabs.current[index] = element; }} onClick={() => select(index)} onKeyDown={(event) => {
            let next = index;
            if (event.key === "ArrowRight") next = (index + 1) % snctEditions.length;
            else if (event.key === "ArrowLeft") next = (index - 1 + snctEditions.length) % snctEditions.length;
            else if (event.key === "Home") next = 0;
            else if (event.key === "End") next = snctEditions.length - 1;
            else return;
            event.preventDefault(); select(next, true);
          }}>
            <span className="snct-tab-top"><span>{item.edition}</span><span className="snct-tab-city"><MapPin size={13} aria-hidden="true" />{item.city}</span></span>
            <span className="snct-tab-year">{item.year}</span>
            <span className="snct-tab-theme">{item.theme}</span>
          </button>
        ))}
      </div>

      {snctEditions.map((item, index) => {
        const cover = item.photos.slice(0, 3);
        const more = item.photos.slice(3);
        return <div key={item.year} role="tabpanel" id={`snct-panel-${item.year}`} aria-labelledby={`snct-tab-${item.year}`} hidden={selected !== index} className={`snct-edition-panel snct-theme-${item.year}`}>
          <div className="snct-ed-banner">
            <span className="snct-ed-watermark" aria-hidden="true">{item.year}</span>
            <div className="snct-ed-banner-grid">
              <div className="snct-ed-copy">
                <div className="snct-ed-meta"><span>{item.edition}</span><span className="snct-ed-status"><Check size={13} strokeWidth={3} aria-hidden="true" />{item.status}</span></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <dl className="snct-ed-where">
                  <div><dt><CalendarDays size={16} aria-hidden="true" /><span className="sr-only">Período</span></dt><dd>{item.date} de {item.year}</dd></div>
                  <div><dt><Landmark size={16} aria-hidden="true" /><span className="sr-only">Local</span></dt><dd>{item.venue}, {item.city}</dd></div>
                </dl>
              </div>
              <div className={`snct-ed-mosaic snct-ed-mosaic-${cover.length}`}>
                {cover.map((photoItem, photoIndex) => <PhotoButton key={photoItem.src} photo={photoItem} index={photoIndex} onOpen={open} sizes={photoIndex === 0 ? "(max-width: 760px) calc(100vw - 40px), 560px" : "(max-width: 760px) 50vw, 280px"} />)}
              </div>
            </div>
          </div>

          <div className="snct-ed-body">
            <dl className={`snct-ed-stats snct-ed-stats-${item.stats.length}`}>{item.stats.map((stat) => <div key={stat.label}><dd>{stat.value}</dd><dt>{stat.label}</dt></div>)}</dl>

            {(item.program || item.funding) && <div className={`snct-ed-row${item.program && item.funding ? "" : " snct-ed-row-single"}`}>
              {item.program && <section className="snct-ed-card" aria-label={item.program.title}><h4>{item.program.title}</h4><dl className="snct-ed-facts">{item.program.facts.map((fact) => <div key={fact.label}><dd>{fact.value}</dd><dt>{fact.label}</dt></div>)}</dl></section>}
              {item.funding && <section className="snct-ed-card snct-ed-funding" aria-label="Fomento à pesquisa"><h4>Fomento à pesquisa</h4><strong>{item.funding.total}</strong><p>{item.funding.description}</p><dl>{item.funding.items.map((fact) => <div key={fact.label}><dd>{fact.value}</dd><dt>{fact.label}</dt></div>)}</dl></section>}
            </div>}

            {item.spaces && <section className="snct-ed-spaces" aria-label={item.spaces.title}><h4>{item.spaces.title}</h4><ul>{item.spaces.items.map((space) => { const Icon = spaceIcons[space.icon]; return <li key={space.title}><Icon size={22} aria-hidden="true" /><strong>{space.value}</strong><span className="snct-ed-space-title">{space.title}</span><span>{space.label}</span></li>; })}</ul></section>}

            {item.stories && <ul className="snct-ed-stories">{item.stories.map((story) => <li key={story.title}><div className="snct-ed-story-photo"><Image src={story.image} alt={story.alt} fill sizes="(max-width: 760px) 40vw, 200px" /></div><div><h4>{story.title}</h4><p>{story.description}</p></div></li>)}</ul>}

            {more.length > 0 && <section className="snct-ed-gallery" aria-label={`Fotos da ${item.edition}`}>
              <div className="snct-ed-gallery-heading"><h4>Fotos da {item.edition}</h4><span><Images size={15} aria-hidden="true" />{item.photos.length} fotos</span></div>
              <div className="snct-ed-gallery-grid">{more.map((photoItem, photoIndex) => <PhotoButton key={photoItem.src} photo={photoItem} index={photoIndex + cover.length} onOpen={open} sizes="(max-width: 760px) 50vw, 300px" />)}</div>
            </section>}
          </div>
        </div>;
      })}

      <dialog ref={dialog} className="photo-gallery-dialog" aria-labelledby="snct-viewer-title" onClose={() => setActive(null)} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }} onKeyDown={(event) => { if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); move(event.key === "ArrowRight" ? 1 : -1); } }}>
        <div className="photo-gallery-viewer"><div className="photo-gallery-viewer-header"><h2 id="snct-viewer-title">SNCT {edition.year} · {edition.theme}</h2><span role="status" aria-live="polite" aria-atomic="true">{active === null ? 0 : active + 1} de {edition.photos.length}</span><button type="button" className="photo-gallery-close" aria-label="Fechar fotos" onClick={() => dialog.current?.close()}><X size={23} aria-hidden="true" /></button></div>
          {photo && <><div className="photo-gallery-stage"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 96vw, 1200px" className="photo-gallery-full-image" />{edition.photos.length > 1 && <><button type="button" className="photo-gallery-arrow photo-gallery-arrow-previous" aria-label="Foto anterior" onClick={() => move(-1)}><ArrowLeft size={21} aria-hidden="true" /></button><button type="button" className="photo-gallery-arrow photo-gallery-arrow-next" aria-label="Próxima foto" onClick={() => move(1)}><ArrowRight size={21} aria-hidden="true" /></button></>}</div><div className="photo-gallery-viewer-caption"><p>{photo.caption}</p></div></>}
        </div>
      </dialog>
    </div>
  );
}
