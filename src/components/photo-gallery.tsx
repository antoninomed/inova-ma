"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Images, Maximize2, X } from "lucide-react";
import type { GalleryCollection } from "@/content/gallery-types";
import { SectionLabel } from "./ui";
import "@/styles/photo-gallery.css";

export function PhotoGallery({ gallery, id }: { gallery: GalleryCollection; id?: string }) {
  const generatedId = useId();
  const sectionId = id ?? `gallery-${generatedId}`;
  const [active, setActive] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const isOpen = active !== null;
  const photo = active === null ? null : gallery.photos[active];
  const visible = expanded ? gallery.photos : gallery.photos.slice(0, 6);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isOpen]);

  function open(index: number) {
    setActive(index);
    dialog.current?.showModal();
  }

  function move(delta: number) {
    setActive((index) => index === null ? null : (index + delta + gallery.photos.length) % gallery.photos.length);
  }

  return (
    <section className="photo-gallery" id={sectionId} aria-labelledby={`${sectionId}-title`}>
      <div className="container">
        <div className="photo-gallery-heading"><div><SectionLabel>GALERIA DE FOTOS</SectionLabel><h2 id={`${sectionId}-title`}>{gallery.title}</h2><p>{gallery.description}</p></div><span className="photo-gallery-count"><Images size={17} aria-hidden="true" />{gallery.photos.length} fotos</span></div>
        <div className={`photo-gallery-grid${visible.length === 4 ? " photo-gallery-grid-four" : ""}`}>
          {visible.map((item, index) => <figure className="photo-gallery-card" key={item.src}><button type="button" className="photo-gallery-thumbnail" aria-label={`Ampliar foto ${index + 1}: ${item.caption}`} aria-haspopup="dialog" onClick={() => open(index)}><Image src={item.src} alt="" style={{ objectPosition: item.position, objectFit: item.thumbnailFit }} fill sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 960px) 50vw, 400px" /><span className="photo-gallery-expand" aria-hidden="true"><Maximize2 size={18} /></span></button><figcaption><span>{item.caption}</span></figcaption></figure>)}
        </div>
        {gallery.photos.length > 6 && <div className="photo-gallery-more"><button type="button" className="button photo-gallery-more-button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? "Mostrar menos fotos" : `Ver todas as ${gallery.photos.length} fotos`}<Images size={17} aria-hidden="true" /></button></div>}
      </div>
      <dialog ref={dialog} className="photo-gallery-dialog" aria-labelledby={`${sectionId}-viewer-title`} onClose={() => setActive(null)} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }} onKeyDown={(event) => { if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); move(event.key === "ArrowRight" ? 1 : -1); } }}>
        <div className="photo-gallery-viewer"><div className="photo-gallery-viewer-header"><h2 id={`${sectionId}-viewer-title`}>{gallery.title}</h2><span role="status" aria-live="polite" aria-atomic="true">{active === null ? 0 : active + 1} de {gallery.photos.length}</span><button type="button" className="photo-gallery-close" aria-label="Fechar galeria" onClick={() => dialog.current?.close()}><X size={23} aria-hidden="true" /></button></div>
          {photo && <><div className="photo-gallery-stage" onTouchStart={(event) => { if (event.touches.length === 1) touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }} onTouchCancel={() => { touchStart.current = null; }} onTouchEnd={(event) => { if (!touchStart.current || !event.changedTouches.length) return; const deltaX = event.changedTouches[0].clientX - touchStart.current.x; const deltaY = event.changedTouches[0].clientY - touchStart.current.y; touchStart.current = null; if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY)) move(deltaX < 0 ? 1 : -1); }}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 96vw, 1200px" className="photo-gallery-full-image" /><button type="button" className="photo-gallery-arrow photo-gallery-arrow-previous" aria-label="Foto anterior" onClick={() => move(-1)}><ArrowLeft size={21} aria-hidden="true" /></button><button type="button" className="photo-gallery-arrow photo-gallery-arrow-next" aria-label="Próxima foto" onClick={() => move(1)}><ArrowRight size={21} aria-hidden="true" /></button></div><div className="photo-gallery-viewer-caption"><p>{photo.caption}</p></div></>}
        </div>
      </dialog>
    </section>
  );
}
