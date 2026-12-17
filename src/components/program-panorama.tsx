"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, GraduationCap, Layers3, MapPin, TrendingUp } from "lucide-react";
import { panorama } from "@/content/panorama";
import { SectionLabel } from "./ui";
import { RegionalPanorama } from "./regional-results";
import "@/styles/program-panorama.css";

const number = new Intl.NumberFormat("pt-BR");
const decimal = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });
const tabs = ["Alcance no Maranhão", "Evolução por ano", "Tipos de ação", "Atuação regional"];
const trainingShare = panorama.trainingActions / panorama.totals.actions * 100;

export function ProgramPanorama() {
  const [tab, setTab] = useState(0);
  const [yearIndex, setYearIndex] = useState(panorama.annual.length - 1);
  const [measure, setMeasure] = useState<"actions" | "directImpacts">("actions");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const yearRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const year = panorama.annual[yearIndex];
  const maxValue = Math.max(...panorama.annual.map((item) => item[measure]));
  const measureLabel = measure === "actions" ? "ações realizadas" : "impactos diretos";

  return (
    <section className="program-panorama" id="panorama-inova" aria-labelledby="panorama-title">
      <div className="container">
        <div className="panorama-heading"><SectionLabel>PANORAMA · {panorama.period}</SectionLabel><h2 id="panorama-title">Inovação que alcança o Maranhão</h2><p>Quatro anos de ações que conectam formação, tecnologia e desenvolvimento na capital e no interior.</p></div>
        <div className="panorama-tabs" role="tablist" aria-label="Panorama do Inova Maranhão">{tabs.map((label, index) => <button key={label} type="button" role="tab" id={`panorama-tab-${index}`} aria-controls={`panorama-panel-${index}`} aria-selected={tab === index} tabIndex={tab === index ? 0 : -1} ref={(element) => { tabRefs.current[index] = element; }} onClick={() => setTab(index)} onKeyDown={(event) => { let next = index; if (event.key === "ArrowRight") next = (index + 1) % tabs.length; else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length; else if (event.key === "Home") next = 0; else if (event.key === "End") next = tabs.length - 1; else return; event.preventDefault(); setTab(next); tabRefs.current[next]?.focus(); }}>{label}</button>)}</div>

        <div className="panorama-panel panorama-reach" id="panorama-panel-0" role="tabpanel" aria-labelledby="panorama-tab-0" hidden={tab !== 0} tabIndex={0}>
          <div className="panorama-reach-feature"><MapPin size={30} strokeWidth={1.5} aria-hidden="true" /><span className="panorama-eyebrow">DA CAPITAL AO INTERIOR</span><strong>{panorama.totals.municipalities}</strong><h3>municípios alcançados</h3><p>Ações presenciais e remotas aproximam pessoas, ideias e oportunidades em todo o estado.</p><a href="#eixos">Explore os eixos de atuação<ArrowUpRight size={18} aria-hidden="true" /></a></div>
          <div className="panorama-reach-details"><div className="panorama-coverage"><span className="panorama-eyebrow">ABRANGÊNCIA ESTADUAL</span><strong>{decimal.format(panorama.coveragePercent)}<span>%</span></strong><h3>dos municípios do Maranhão</h3><div className="panorama-progress" role="meter" aria-label="Municípios alcançados no Maranhão" aria-valuemin={0} aria-valuemax={panorama.totals.stateMunicipalities} aria-valuenow={panorama.totals.municipalities} aria-valuetext={`${panorama.totals.municipalities} de ${panorama.totals.stateMunicipalities} municípios, ${decimal.format(panorama.coveragePercent)} por cento`}><span style={{ width: `${panorama.coveragePercent}%` }} /></div><p>{panorama.totals.municipalities} de {panorama.totals.stateMunicipalities} municípios</p></div><dl className="panorama-reach-facts"><div><dt><MapPin size={18} aria-hidden="true" />Municípios do interior</dt><dd>{panorama.totals.interiorMunicipalities}</dd></div><div><dt><Layers3 size={18} aria-hidden="true" />Eixos estratégicos</dt><dd>{panorama.totals.axes}</dd></div></dl></div>
        </div>

        <div className="panorama-panel panorama-evolution" id="panorama-panel-1" role="tabpanel" aria-labelledby="panorama-tab-1" hidden={tab !== 1} tabIndex={0}>
          <div className="panorama-chart-card"><div className="panorama-chart-heading"><h3>Evolução de resultados</h3><div className="panorama-measures" role="group" aria-label="Indicador do gráfico"><button type="button" aria-pressed={measure === "actions"} onClick={() => setMeasure("actions")}>Ações</button><button type="button" aria-pressed={measure === "directImpacts"} onClick={() => setMeasure("directImpacts")}>Impactos diretos</button></div></div><figure className="panorama-annual-chart"><figcaption>{measure === "actions" ? "Ações realizadas" : "Impactos diretos"} em cada ano</figcaption><div className="panorama-year-bars" role="group" aria-label="Selecione um ano para ver os resultados">{panorama.annual.map((item, index) => <button key={item.year} type="button" aria-pressed={index === yearIndex} aria-label={`${item.year}: ${number.format(item[measure])} ${measureLabel}. Ver resultados do ano.`} ref={(element) => { yearRefs.current[index] = element; }} onClick={() => setYearIndex(index)} onKeyDown={(event) => { let next = index; if (event.key === "ArrowRight") next = (index + 1) % panorama.annual.length; else if (event.key === "ArrowLeft") next = (index - 1 + panorama.annual.length) % panorama.annual.length; else if (event.key === "Home") next = 0; else if (event.key === "End") next = panorama.annual.length - 1; else return; event.preventDefault(); setYearIndex(next); yearRefs.current[next]?.focus(); }}><span className="panorama-bar-track"><span className="panorama-year-bar" style={{ height: `${item[measure] / maxValue * 100}%` }}><span>{number.format(item[measure])}</span></span></span><span className="panorama-year-label">{item.year}</span></button>)}</div></figure><div className="panorama-growth"><TrendingUp size={22} aria-hidden="true" /><p><strong>+{decimal.format(panorama.actionsGrowthPercent)}%</strong> em ações entre 2023 e 2026.<span>O pico foi em {panorama.peakYear.year}, com {panorama.peakYear.actions} ações realizadas.</span></p></div></div>
          <div className="panorama-year-detail" aria-live="polite" aria-atomic="true"><span className="panorama-eyebrow">RESULTADOS DO ANO</span><h3>{year.year}</h3><dl className="panorama-year-totals"><div><dt>Ações realizadas</dt><dd>{number.format(year.actions)}</dd></div><div><dt>Impactos diretos</dt><dd>{number.format(year.directImpacts)}</dd></div></dl><div className="panorama-cumulative"><h4>Acumulado até {year.year}</h4><dl><div><dt>Ações</dt><dd>{number.format(year.cumulativeActions)}</dd></div><div><dt>Impactos diretos</dt><dd>{number.format(year.cumulativeImpacts)}</dd></div></dl></div></div>
        </div>

        <div className="panorama-panel panorama-activities" id="panorama-panel-2" role="tabpanel" aria-labelledby="panorama-tab-2" hidden={tab !== 2} tabIndex={0}>
          <div className="panorama-types"><div className="panorama-chart-heading"><h3>Como as ações acontecem</h3><span>{panorama.totals.actions} ações</span></div><dl>{panorama.actionTypes.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd><span className={`panorama-type-track${item.training ? " is-training" : ""}`} aria-hidden="true"><span style={{ width: `${item.value / panorama.actionTypes[0].value * 100}%` }} /></span></div>)}</dl></div>
          <div className="panorama-training"><GraduationCap size={32} strokeWidth={1.5} aria-hidden="true" /><span className="panorama-eyebrow">APRENDER PARA TRANSFORMAR</span><strong>{panorama.trainingActions}</strong><h3>ações de formação</h3><p>Oficinas, aulas e cursos de capacitação representam {decimal.format(trainingShare)}% de todas as ações do período.</p><dl><div><dt>Oficinas e aulas</dt><dd>{panorama.actionTypes[0].value}</dd></div><div><dt>Cursos ou capacitações</dt><dd>{panorama.actionTypes[1].value}</dd></div></dl><div className="panorama-workshop-share"><strong>{decimal.format(panorama.workshopSharePercent)}%</strong><p>das ações foram oficinas ou aulas</p><div aria-hidden="true"><span style={{ width: `${panorama.workshopSharePercent}%` }} /></div><span>{panorama.actionTypes[0].value} oficinas e aulas · {panorama.totals.actions - panorama.actionTypes[0].value} ações de outros tipos</span></div></div>
        </div>
        <div className="panorama-panel" id="panorama-panel-3" role="tabpanel" aria-labelledby="panorama-tab-3" hidden={tab !== 3} tabIndex={0}><RegionalPanorama /></div>
      </div>
    </section>
  );
}
