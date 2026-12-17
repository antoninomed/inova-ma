"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { snct } from "@/content/snct";

export function SnctEditions() {
  const [selected, setSelected] = useState(snct.editions.length - 1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const edition = snct.editions[selected];

  function select(index: number, focus = false) {
    setSelected(index);
    if (focus) tabs.current[index]?.focus();
  }

  return (
    <div className="snct-editions">
      <div className="snct-edition-tabs" role="tablist" aria-label="Edições da SNCT no Maranhão">
        {snct.editions.map((item, index) => (
          <button key={item.year} type="button" role="tab" id={`snct-tab-${item.year}`} aria-selected={index === selected} aria-controls={`snct-panel-${item.year}`} tabIndex={index === selected ? 0 : -1} ref={(element) => { tabs.current[index] = element; }} onClick={() => select(index)} onKeyDown={(event) => {
            let next = index;
            if (event.key === "ArrowRight") next = (index + 1) % snct.editions.length;
            else if (event.key === "ArrowLeft") next = (index - 1 + snct.editions.length) % snct.editions.length;
            else if (event.key === "Home") next = 0;
            else if (event.key === "End") next = snct.editions.length - 1;
            else return;
            event.preventDefault(); select(next, true);
          }}><span>{item.year}</span><small>{item.city}</small></button>
        ))}
      </div>
      {snct.editions.map((item, index) => <div key={item.year} role="tabpanel" id={`snct-panel-${item.year}`} aria-labelledby={`snct-tab-${item.year}`} hidden={selected !== index} tabIndex={0} className="snct-edition-panel">
        <div className="snct-edition-year" aria-hidden="true">{item.year}</div>
        <div className="snct-edition-copy"><div className="snct-edition-topline"><span>{item.edition}</span><span className="snct-edition-status">{item.status}</span></div><h3>{item.title}</h3><p>{item.description}</p><dl className="snct-edition-details"><div><dt><CalendarDays size={17} aria-hidden="true" />Período</dt><dd>{item.date}</dd></div><div><dt><MapPin size={17} aria-hidden="true" />{item.city}</dt><dd>{item.venue}</dd></div></dl><ul className="snct-edition-themes" aria-label="Temas da edição">{item.themes.map(theme => <li key={theme}>{theme}</li>)}</ul></div>
      </div>)}
      <div className="snct-edition-navigation"><span role="status" aria-live="polite" aria-atomic="true">{edition.year} · {selected + 1} de {snct.editions.length}</span><div><button type="button" aria-label="Edição anterior" disabled={selected === 0} onClick={() => select(selected - 1)}><ArrowLeft size={19} aria-hidden="true" /></button><button type="button" aria-label="Próxima edição" disabled={selected === snct.editions.length - 1} onClick={() => select(selected + 1)}><ArrowRight size={19} aria-hidden="true" /></button></div></div>
    </div>
  );
}
