"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { luminusPath, universityPrograms } from "@/content/universidades";

export function UniversityPrograms() {
  const [selected, setSelected] = useState(1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  return <div className="uni-programs">
    <div className="uni-program-tabs" role="tablist" aria-label="Programas do Eixo Universidades">
      {universityPrograms.map((program, index) => <button type="button" role="tab" id={`uni-tab-${program.id}`} aria-selected={selected === index} aria-controls={`uni-panel-${program.id}`} tabIndex={selected === index ? 0 : -1} key={program.id} ref={(element) => { tabs.current[index] = element; }} onClick={() => setSelected(index)} onKeyDown={(event) => {
        let next = index;
        if (event.key === "ArrowRight") next = (index + 1) % universityPrograms.length;
        else if (event.key === "ArrowLeft") next = (index - 1 + universityPrograms.length) % universityPrograms.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = universityPrograms.length - 1;
        else return;
        event.preventDefault(); setSelected(next); tabs.current[next]?.focus();
      }}>{program.name}</button>)}
    </div>
    {universityPrograms.map((program, index) => <div key={program.id} role="tabpanel" tabIndex={0} id={`uni-panel-${program.id}`} aria-labelledby={`uni-tab-${program.id}`} hidden={selected !== index} className="uni-program-panel">
      <div className="uni-program-intro"><figure className="uni-program-photo"><Image src={program.image} alt={program.alt} fill sizes="(max-width: 760px) calc(100vw - 80px), 500px" /><figcaption>{program.imageCaption}</figcaption></figure><div className="uni-program-copy"><span className="uni-program-scope">{program.scope}</span><h3>{program.title}</h3><p>{program.description}</p><a href={program.href} className="text-link" target="_blank" rel="noopener noreferrer" aria-label={`Conheça o ${program.name} (abre em nova aba)`}>Conheça o {program.name}<ArrowUpRight size={16} aria-hidden="true" /></a></div></div>
      <dl className="uni-program-metrics">{program.metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl>
      <div className="uni-program-feature"><div><h4>{program.featureTitle}</h4><p>{program.featureDescription}</p></div><strong>{program.featureValue}</strong></div>
      {program.id === "luminus" && <div className="uni-luminus-path"><h4>Um percurso para transformar ideias em projetos</h4><ol>{luminusPath.map((step, stepIndex) => <li key={step.title}><span aria-hidden="true">0{stepIndex + 1}</span><div><h5>{step.title}</h5><p>{step.description}</p></div></li>)}</ol></div>}
    </div>)}
  </div>;
}
