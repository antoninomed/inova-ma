import Image from "next/image";
import { newsletter } from "@/content/newsletter";

/** A mesma composição de capas conecta o Eixo Ecossistema ao acervo. */
export function NewsletterCover({ preload = false }: { preload?: boolean }) {
  const { current, editions } = newsletter;
  const [previous, older] = editions;

  return <div className="nl-teaser-visual">
    <div className="nl-stack">
      <span className="nl-stack-ghost nl-stack-left" aria-hidden="true"><small>{older.date}</small><b>NEWS<br />LETTER</b><em>do ecossistema maranhense</em></span>
      <span className="nl-stack-ghost nl-stack-right" aria-hidden="true"><small>{previous.date}</small><b>NEWS<br />LETTER</b><em>do ecossistema maranhense</em></span>
      <a className="nl-stack-cover" href={current.url} target="_blank" rel="noopener noreferrer" aria-label={`Abrir a edição de ${current.date}: ${current.title} (abre em nova aba)`}>
        <Image src={current.cover.src} alt={current.cover.alt} width={current.cover.width} height={current.cover.height} preload={preload} sizes="(max-width: 760px) 60vw, 300px" />
      </a>
    </div>
    <p className="nl-stack-caption"><strong>{current.title}</strong><span>Edição de {current.date}</span></p>
  </div>;
}
