import Image from "next/image";
import { ArrowDown, Check } from "lucide-react";
import { universityProgramMarks, universityPrograms, type UniversityProgram } from "@/content/universidades";
import { SectionLabel } from "./ui";

function ProgramIdentity({ program }: { program: UniversityProgram }) {
  const mark = universityProgramMarks[program.mark];
  return <span className="uni-program-identity">
    <Image src={mark.src} alt="" width={mark.width} height={mark.height} className="uni-program-mark" />
    <span className="uni-program-name">{program.name}</span>
  </span>;
}

function Status({ program }: { program: UniversityProgram }) {
  return <span className={`uni-status uni-status-${program.status}`}><i aria-hidden="true" />{program.statusLabel}</span>;
}

export function UniversityPrograms() {
  return <>
    <nav className="uni-program-nav" id="programas-universidades" aria-label="Programas do Eixo Universidades"><div className="container">
      <p className="uni-program-nav-label">Programas do eixo</p>
      <div className="uni-program-nav-grid">{universityPrograms.map((program) => <a key={program.id} href={`#${program.id}`} className={`uni-program-nav-card uni-zone-${program.id}`}>
        <span className="uni-program-index"><Status program={program} /><span>{program.period}</span></span>
        <ProgramIdentity program={program} />
        <span className="uni-program-summary">{program.summary}</span>
        <span className="uni-program-nav-cta">Conheça o {program.name}<ArrowDown size={16} aria-hidden="true" /></span>
      </a>)}</div>
    </div></nav>

    {universityPrograms.map((program) => <section key={program.id} id={program.id} className={`uni-program-zone uni-zone-${program.id}`} aria-labelledby={`uni-title-${program.id}`}>
      <div className="uni-program-banner"><div className="container">
        <div className="uni-program-cover">
          <div className="uni-program-meta"><Status program={program} /><span>{program.period}</span><span>{program.category}</span></div>
          <ProgramIdentity program={program} />
        </div>
        <div className="uni-program-intro">
          <div className="uni-program-copy">
            <SectionLabel>{program.name.toLocaleUpperCase("pt-BR")} · EIXO UNIVERSIDADES</SectionLabel>
            <h2 id={`uni-title-${program.id}`}>{program.title}</h2>
            <p>{program.description}</p>
          </div>
          <figure className="uni-program-photo"><Image src={program.image} alt={program.alt} fill sizes="(max-width: 760px) calc(100vw - 40px), 580px" /><figcaption>{program.imageCaption}</figcaption></figure>
        </div>
      </div></div>
      <div className="uni-program-body"><div className="container">
        {program.steps && <ol className={`uni-steps${program.status === "running" ? " uni-steps-running" : ""}`} aria-label={program.status === "running" ? `Etapas do ${program.name}` : `Módulos do ${program.name}`}>
          {program.steps.map((step) => <li key={step.title}><span className="uni-step-dot" aria-hidden="true">{program.status === "running" && <Check size={13} strokeWidth={3} />}</span><strong>{step.title}</strong><span>{step.detail}</span></li>)}
          {program.status === "running" && <li className="uni-step-current"><span className="uni-step-dot" aria-hidden="true" /><strong>Em execução</strong><span>Próximas etapas em andamento</span></li>}
        </ol>}
        <div className="uni-facts">{program.groups.map((group) => <div key={group.title} className="uni-facts-group">
          <h3>{group.title}</h3>
          <dl>{group.facts.map((fact) => <div key={fact.label}><dd>{fact.value}</dd><dt>{fact.label}</dt></div>)}</dl>
        </div>)}</div>
      </div></div>
    </section>)}
  </>;
}
