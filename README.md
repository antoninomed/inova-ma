# Inova Maranhão

Site de resultados e ações do Inova Maranhão, programa da Secretaria de Estado da Ciência, Tecnologia e Inovação (SECTI-MA). Feito com Next.js (App Router), React e TypeScript, com exportação estática: não há API, banco de dados nem autenticação.

## Executar

Requer Node.js 20.9 ou superior.

```sh
npm install
npm run dev
```

Abra http://127.0.0.1:3000. Para validar:

```sh
npm run lint
npm run typecheck
npm run build
```

O build gera a pasta `out/` (HTML, CSS, JS, fontes e imagens), que pode ser hospedada em qualquer servidor estático.

## Publicar no Wix

O `wix.config.json` publica a pasta `out/` (arquivos estáticos) e o servidor `server/entry.mjs` (o Wix exige esse nome).

A hospedagem do Wix só entrega arquivos pelo caminho exato: `/snct/` é redirecionado para `/snct`, que não encontra `snct/index.html` e responde 404. O servidor recebe essas rotas e entrega o HTML da página; sem ele, links diretos e recarregamentos falham. As páginas ficam em `server/pages.mjs`, gerado por `npm run build`: sempre rode o build antes de publicar. Mantenha `trailingSlash: true` em `next.config.ts`.

```sh
npm run build
npm run check:routes
npx wix preview
npx wix release
```

`check:routes` simula a hospedagem do Wix e confere o acesso direto às páginas, os links internos e as âncoras. Para testar o endereço gerado pelo preview ou o site publicado: `npm run check:routes -- https://endereco-do-site`.

Para links internos, use `Link` de `next/link`; reserve `<a>` para âncoras da própria página e endereços externos.

## Páginas

| Rota | Componente | Conteúdo |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | `src/content/site.ts`, `impact.ts`, `panorama.ts` |
| `/eixos/educacao` | `EducationPage` | `src/content/educacao.ts` |
| `/eixos/inteligencia-artificial` | `ArtificialIntelligencePage` | `src/content/ia.ts` |
| `/eixos/universidades` | `UniversitiesPage` | `src/content/universidades.ts` |
| `/eixos/social` | `SocialPage` | `src/content/social.ts` |
| `/eixos/startups` | `StartupsPage` | `src/content/startups.ts` |
| `/eixos/ecossistema` | `EcosystemPage` | `src/content/ecossistema.ts`, `newsletter.ts` |
| `/eixos/regiao-tocantina` | `TocantinaPage` | `src/content/tocantina.ts` |
| `/parque-tecnologico` | página própria | `src/content/parque.ts` |
| `/locomotiva-hub` | página própria | `src/content/locomotiva.ts` |
| `/estacoes-tech` | página própria | `src/content/estacoes.ts` |
| `/casarao-tech` | página própria | `src/content/casarao.ts` |
| `/ambientes-de-inovacao` | página própria | `src/content/ambientes.ts` |
| `/snct` | página própria | `src/content/snct.ts` |
| `/newsletter` | página própria | `src/content/newsletter.ts` |

Os estilos de cada página ficam em `src/styles/`. Tokens de cor, espaçamento e raio em `src/styles/tokens.css`; regras visuais em `DESIGN_SYSTEM.md`.

## Dados

- **DATASECTI** é a referência dos números de ações, participações e municípios. O script `scripts/import-datasecti.py` lê as planilhas CSV de cada eixo e da regional de Imperatriz e gera `src/content/datasecti.json`. Complementos fora das planilhas ficam em `src/content/datasecti-additions.json`.
- O total geral soma os registros de todas as abas, inclusive ações compartilhadas entre eixos. Linhas de total são ignoradas e quantidades ausentes não são estimadas.
- Indicadores sem medida equivalente nas planilhas (unidades, investimentos, editais, resultados históricos de programas) vêm dos catálogos e relatórios da SECTI em `public/documents/` e mantêm o período de cada fonte.
- Participações não representam pessoas únicas.

## Marcas e fotos

Marcas oficiais originais em `public/brand/official/`; versões com fundo transparente em `public/brand/refined/`, preparadas por `scripts/refine-brand-assets.mjs`. Uso centralizado em `src/content/brands.ts` e no componente `OfficialMark`. As fotos são registros das ações e dos ambientes, vindos dos álbuns da SECTI, dos catálogos e de publicações institucionais.

## Cartografia

O contorno de `public/images/maranhao.svg` e o mapa das Estações Tech usam a malha do IBGE (UF 21). Regenerar com `node scripts/generate-map.mjs` e `node scripts/generate-station-map.mjs`.

## Acessibilidade

HTML semântico, um único `h1` por página, link para pular a navegação, foco visível, menu e abas operáveis por teclado, galerias com diálogo nativo e suporte a movimento reduzido.
