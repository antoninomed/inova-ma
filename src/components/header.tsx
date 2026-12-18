"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, LayoutGrid, Menu, X } from "lucide-react";
import { axes, navigation } from "@/content/site";
import { Brand } from "./brand";
import { AxisMark } from "./official-mark";

export function Header() {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);
  const [axesOpen, setAxesOpen] = useState(false);
  const [hash, setHash] = useState("");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const axesButtonRef = useRef<HTMLButtonElement>(null);
  const axesFirstLinkRef = useRef<HTMLAnchorElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    const frame = window.requestAnimationFrame(updateHash);
    window.addEventListener("hashchange", updateHash);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", updateHash);
    };
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (axesOpen) {
        setAxesOpen(false);
        axesButtonRef.current?.focus();
      } else if (open) {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const closeOutside = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node) && !buttonRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setAxesOpen(false);
      }
    };
    const desktop = window.matchMedia("(min-width: 961px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
      setAxesOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open, axesOpen]);

  function closeNavigation() {
    setOpen(false);
    setAxesOpen(false);
  }

  function isCurrent(href: string) {
    if (href === "/#inicio") return pathname === "/" && !hash.startsWith("#eixo");
    if (href === "/#eixos") return pathname?.startsWith("/eixos/") || (pathname === "/" && hash.startsWith("#eixo"));
    if (href === "/ambientes-de-inovacao") return ["/ambientes-de-inovacao", "/estacoes-tech", "/locomotiva-hub", "/casarao-tech"].includes(pathname);
    return pathname === href;
  }

  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <button ref={buttonRef} className="menu-toggle" type="button" aria-controls="primary-navigation" aria-expanded={open} aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => { setOpen(!open); setAxesOpen(false); }}>
            {open ? <X aria-hidden="true" size={24} /> : <Menu aria-hidden="true" size={24} />}<span>Menu</span>
          </button>
          <nav ref={navRef} id="primary-navigation" className={`primary-navigation${open ? " is-open" : ""}`} aria-label="Navegação principal" onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== buttonRef.current) closeNavigation();
          }}>
            {navigation.map((item) => item.href === "/#eixos" ? (
              <div key={item.href} className="nav-dropdown" onPointerEnter={(event) => {
                if (event.pointerType === "mouse" && window.matchMedia("(min-width: 961px)").matches) setAxesOpen(true);
              }} onPointerLeave={(event) => {
                if (event.pointerType === "mouse" && window.matchMedia("(min-width: 961px)").matches) setAxesOpen(false);
              }} onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setAxesOpen(false);
              }}>
                <button ref={axesButtonRef} type="button" className={`nav-item nav-axes-trigger${isCurrent(item.href) ? " is-current" : ""}`} aria-expanded={axesOpen} aria-controls="axes-navigation" aria-current={isCurrent(item.href) ? "location" : undefined} onClick={(event) => {
                  const openedByHover = event.detail > 0 && window.matchMedia("(min-width: 961px) and (hover: hover)").matches;
                  setAxesOpen((current) => openedByHover || !current);
                }} onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    setAxesOpen(true);
                    window.requestAnimationFrame(() => axesFirstLinkRef.current?.focus());
                  }
                }}>
                  {item.label}<ChevronDown aria-hidden="true" size={17} strokeWidth={2} />
                </button>
                <div className="nav-dropdown-panel" id="axes-navigation" hidden={!axesOpen}>
                  <Link ref={axesFirstLinkRef} href="/#eixos" className="nav-dropdown-overview" onClick={() => { setHash("#eixos"); closeNavigation(); }}><span className="nav-axis-mark" aria-hidden="true"><LayoutGrid size={18} strokeWidth={1.6} /></span><span>Todos os eixos</span></Link>
                  <ul>{axes.map((axis) => <li key={axis.id}><Link href={`/eixos/${axis.id}`} aria-current={pathname === `/eixos/${axis.id}` ? "page" : undefined} onClick={closeNavigation}><span className="nav-axis-mark" aria-hidden="true"><AxisMark axisId={axis.id} /></span><span>{axis.title}</span></Link></li>)}</ul>
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} className={`nav-item${isCurrent(item.href) ? " is-current" : ""}`} aria-current={isCurrent(item.href) ? "page" : undefined} onClick={() => { setHash(item.href === "/#inicio" ? "#inicio" : ""); closeNavigation(); }}>{item.label}</Link>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
