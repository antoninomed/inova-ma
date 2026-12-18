# Inova Maranhão — sistema visual

## Identidade

Amarelo, carvão e branco. O amarelo marca ações e indicadores; superfícies claras organizam o conteúdo. Sobre fotografias, gradientes escuros garantem o contraste do texto branco. As marcas institucionais são usadas como recebidas, sem redesenho: preto sobre fundos claros e branco sobre fotos e fundos escuros, sem caixas ou fundos aplicados.

## Tokens

Fonte de verdade: `src/styles/tokens.css`.

| Papel | Token | Valor |
| --- | --- | --- |
| Destaque e ação | `--yellow` | `#efbd19` |
| Fundo suave | `--brand-soft` | `#fff2c4` |
| Texto e faixa escura | `--ink` | `#23231f` |
| Texto secundário | `--text` | `#555650` |
| Superfície neutra | `--surface` | `#f7f7f3` |
| Divisórias | `--border-soft` | `#eaeae4` |
| Espaço entre seções | `--section-space` | `64px` |

## Tipografia

Manrope variável, servida localmente.

| Elemento | Tamanho | Observações |
| --- | --- | --- |
| Título de página institucional (`h1`) | `clamp(44px, 4.8vw, 64px)` | peso 800, entrelinha 1,08, espaçamento −2px; 38px no celular |
| Título de página de eixo (`.axis-hero-title`) | `clamp(32px, 3.3vw, 44px)` | ícone do eixo com 44px; `clamp(30px, 8.6vw, 38px)` no celular |
| Subtítulo do topo | `clamp(21px, 2vw, 25px)` | |
| Título de seção (`h2`) | `clamp(30px, 3vw, 38px)` | 16px abaixo do rótulo da seção |
| Título de destaque | `clamp(32px, 3.4vw, 44px)` | |
| Rótulo de seção | 11px | caixa alta |
| Corpo | 14–16px | entrelinha 1,55–1,75 |

Títulos (`h1`, `h2`) não levam ponto final; parágrafos de descrição levam. Frases curtas e chamadas que dizem para onde levam.

## Botões e links

`.button` e `.text-link` usam texto de 12px e 14px entre o texto e o ícone. Links externos abrem em nova aba com `rel="noopener noreferrer"` e aviso "(abre em nova aba)" para leitores de tela.

## Espaços

- Conteúdo com até 1.200px de largura (1.280px em telas grandes).
- Seções com 64px de espaço vertical (48px no celular).
- Topo das páginas institucionais com 48px × 60px de espaço interno.
- Cartões com raio de 16px.

## Padrões de página

- **Páginas de eixo:** topo com ícone oficial → navegação dos destaques → destaques do eixo → painel de resultados (`AxisPulse`) → galeria de fotos.
- **Destaques:** usam as variáveis `--zone`, `--zone-deep`, `--zone-accent` e `--zone-tint` (`src/styles/program-zones.css`) para dar a cada programa sua cor sem fugir da estrutura comum.
- **Resultados:** `AxisPulse` mostra série anual, formatos das ações e mapa de calor dos municípios a partir do `datasecti.json`.
- **Galerias:** toda página interna tem `PhotoGallery`, com até seis miniaturas iniciais, expansão e diálogo com setas, teclado, gesto horizontal e Escape.

## Interações

- Navegação entre páginas abre o destino no topo; âncoras rolam até a seção. Manter `data-scroll-behavior="smooth"` no `<html>`.
- Carrossel do topo: setas, indicadores, teclado e toque; pausa ao interagir e respeita movimento reduzido.
- Faixa de números: movimento contínuo; a cópia usada no loop fica oculta para leitores de tela.
- Menu Eixos: abre por hover no computador e por toque no celular; Escape fecha e devolve o foco.
- Áreas de toque com no mínimo 44px.

## Fotografias

Apenas registros reais das ações e dos ambientes, vindos dos álbuns da SECTI, dos catálogos e de publicações institucionais. Legendas identificam projeto, município ou espaço; fontes ficam nos arquivos de conteúdo, não na interface.
