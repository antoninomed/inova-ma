# Inova Maranhão

Painel informacional de resultados e ações do Inova Maranhão em Next.js (App Router), React e TypeScript. Somente front-end, com exportação estática, fontes locais e conteúdo em arquivos locais. Nenhuma API, banco ou autenticação. Não foi publicada.

## Executar

Requer Node.js 20.9 ou superior e npm.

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

O build gera `out/`, contendo HTML, CSS, JS e fontes. Pode ser hospedado como site estático ou posteriormente na Vercel (framework Next.js; build `npm run build`). Use `npm run dev` para desenvolvimento e um servidor estático para conferir `out/`.

## Publicar no Wix

O Wix está configurado em `wix.config.json` para publicar a pasta `out/`. A opção `trailingSlash: true` em `next.config.ts` gera páginas como `out/eixos/educacao/index.html`, com links para `/eixos/educacao/`. Mantenha essa opção: na release anterior, o Wix retornava 404 para `/eixos/educacao`, embora o arquivo `/eixos/educacao.html` estivesse publicado.

Depois de alterar o projeto, gere o build antes da release:

```sh
npm run build
npx wix release
```

Na URL publicada, confira o botão “Conheça o eixo”, o acesso direto às páginas internas e o recarregamento dessas páginas.

## Atualizar

- **Eixo Universidades:** `/eixos/universidades` usa `UniversitiesPage`, com dados em `src/content/universidades.ts` e estilos em `src/styles/universities.css`. O balanço 2023–2026 reúne 46 ações e 5.661 participações. O alcance de 49 municípios e as 200 ideias aprovadas na Fase 1 pertencem ao Centelha 2 e 3. `UniversityPrograms` apresenta Centelha 1, os primeiros resultados do Centelha 2 e Luminus em abas com teclado, conservando os recortes de cada edição. As iniciativas históricas não são somadas aos participantes do balanço. Inclui EJS-MA, acordo de estágio de junho de 2024, série anual e mentorias em Bacabal, Bacabeira e Balsas. Galeria ampliada para oito fotos dos programas. A Home recebe os resultados e os pontos documentados de Bacabal e Balsas. Fontes em `verification/universidades/source-notes.md`; revisão em `verification/universidades-review.mjs`.

- **Eixo IA:** `/eixos/inteligencia-artificial` usa `ArtificialIntelligencePage`, dados em `src/content/ia.ts` e estilos em `src/styles/artificial-intelligence.css`. Apresenta 866 pessoas capacitadas desde 2025, nove municípios, 207 docentes formados na Região Tocantina em 2026, dois sistemas em operação, oficinas em três cidades, projetos digitais e Hackathon da Saúde (87 inscritos/13 soluções). A série anual de 14 ações em 2025 e sete em 2026 soma 21 ações registradas. O gráfico comparativo de outros eixos no PDF não é tratado como resultado da IA. Galeria com quatro imagens. A Home usa o resumo factual, indicadores com escopo e uma atividade documentada em Açailândia. Fontes em `verification/ia/source-notes.md`; conferência em `verification/ia-review.mjs`.

- **SNCT:** `/snct` reúne a Semana Nacional de Ciência e Tecnologia no Maranhão e aparece no cabeçalho e no rodapé. Dados, temas, indicadores de 2025 e galeria em `src/content/snct.ts`; navegação entre edições em `src/components/snct-editions.tsx`; estilos em `src/styles/snct.css`. A página apresenta somente as edições realizadas de 2023, 2024 e 2025. A edição de 2026 foi retirada por solicitação do usuário porque não aconteceu. Preservar a data final de 2024 (15–17/10). Os R$ 10,5 milhões são valores anunciados em editais, não execução financeira. Fontes em `verification/snct/source-notes.md`; verificação em `verification/snct-review.mjs`.
- **Galeria obrigatória:** todas as páginas internas, exceto `/equipe`, devem incluir `PhotoGallery` com fotos relacionadas à iniciativa. A Home fica fora dessa regra. Atualmente são nove páginas com galeria: cinco eixos, três ambientes e SNCT. Ao adicionar novas rotas, incluir a galeria e atualizar a conferência em `verification/snct-review.mjs`.

- **Textos, navegação e links:** `src/content/site.ts`. Eixos, indicadores, manchetes e canais institucionais ficam neste arquivo. Indicadores sem valor não são exibidos; dados preenchidos devem incluir fonte e período em `source`.
- **Sistema visual:** regras e decisões em `DESIGN_SYSTEM.md`. Cores, espaçamentos e raios em `src/styles/tokens.css`; Manrope variável servida localmente via Fontsource. Estilos e breakpoints em `src/app/globals.css`, `src/styles/hero.css` e `src/styles/axes.css`. A referência visual usa amarelo, preto e branco das marcas, composição clara, resultados em destaque e rodapé institucional escuro.
- **Carrossel do hero:** quatro destaques em `heroSlides`, em `src/content/site.ts`, com fotos, marcas oficiais, títulos, descrições e links. O primeiro destaca o Trilhas 2026 e o segundo, a rede Estação Tech. O terceiro apresenta Educação, com 5.067 pessoas impactadas e foto do catálogo; o quarto apresenta Locomotiva 2023–2026. Ambos levam diretamente aos resultados das páginas internas. Estilos e recortes responsivos em `src/styles/hero.css`. O componente oferece setas, indicadores, teclado e gestos de toque. A rotação acontece a cada 7 segundos, pausa ao interagir e respeita movimento reduzido.
- **Eixos em abas:** `Axes` apresenta os seis eixos com as marcas oficiais, resultados do DATASECTI, locais documentados e fotografias reais. Ecossistema entra no menu e em `/eixos/ecossistema`. Os pontos são posições aproximadas dos municípios, sem representar endereços das atividades.
- **Marcas oficiais:** originais preservados em `public/brand/official/`; aplicações transparentes em `public/brand/refined/`, geradas por `scripts/refine-brand-assets.mjs`. O registro `src/content/refined-brand-assets.json` prevalece em `brands.ts`. Parque, Social e Estação Tech usam originais maiores dos PDFs. Demais marcas recebem reamostragem e ajuste suave do canal alfa, preservando o desenho. Isso não recupera detalhes ausentes dos originais. Sem caixas azuis: preto sobre fundos claros e branco sobre fotos/fundos escuros. As páginas institucionais dos eixos usam os ícones oficiais; Educação conserva a assinatura do catálogo. Favicon transparente. Evidências em `verification/brand-refinement/notes.md`.
- **Contato:** preencha `site.contact`. E-mail, telefone, endereço e redes sociais só aparecem quando configurados. Nenhum envio de formulário é simulado.
- **Estrutura da página:** `src/app/page.tsx` mantém Hero → Inova em números → Sobre o programa → Eixos de atuação → Ambientes de Inovação → Rodapé. `ProgramAbout` mantém o texto principal de apresentação à esquerda e um mosaico de quatro fotografias reais das ações à direita, com legendas. Em telas menores, as colunas são empilhadas. Conteúdo em `site.aboutProgram`; estilos em `src/styles/program-about.css`. A faixa de números continua compacta e contínua. Ambientes usam três capas fotográficas com descrição e link para cada página.
- **Indicadores:** DATASECTI é a referência principal dos números. `impact.ts` e `panorama.ts` usam `datasecti.json`: 748 ações, 60.186 impactos diretos, 211 municípios, seis eixos, 446 ações de formação e 372 oficinas/aulas. Por instrução expressa do usuário, o panorama soma os registros de todas as abas, inclusive atividades compartilhadas entre eixos. Linhas de total ficam fora da contagem.
- **Ambientes:** `innovationEnvironments`, em `src/content/site.ts`, centraliza capas, enquadramentos, descrições, destinos e fontes institucionais das imagens. Componente em `src/components/innovation-environments.tsx` e estilos em `src/styles/innovation-environments.css`.
- **Cabeçalho e páginas internas:** o menu contém Início, Eixos (submenu dos cinco eixos), Parque Tecnológico, Locomotiva HUB, Estação Tech e Equipe. Estação Tech usa `/estacoes-tech`, o mesmo destino do cartão dos ambientes. O submenu inclui os ícones oficiais e suporta mouse, teclado e toque. Parque, Locomotiva, Estação Tech e Educação têm páginas próprias com dados dos documentos da SECTI. Social, Startups e Ecossistema usam `DataAxisPage`, com resultados, tipos de ação, série anual, municípios e galeria; Equipe aguarda conteúdo completo.
- **Estação Tech:** dados em `src/content/estacoes.ts`, página em `src/app/estacoes-tech/page.tsx` e estilos em `src/styles/estacoes-tech.css`. PDF de três páginas em `public/documents/acoes-secti-estacoes-tech-dez-2026.pdf`: 93 estações, 83 municípios e 4.377 pessoas capacitadas no balanço de dezembro de 2026. Ciclo 1: 10 unidades na capital e 10 no interior; ciclo 2: 73 unidades em 2024–2026. Inclui mapa vetorial interativo em `StationNetworkMap`, com 83 municípios associados à malha do IBGE, busca, filtros federal/estadual, seleção, zoom e arraste. Os dados locais são gerados por `scripts/generate-station-map.mjs`; critérios em `verification/estacoes/map/source-notes.md`. Marca colorida extraída do PDF em `station-brand-assets.json`. A home destaca a rede no hero, no carrossel de indicadores e no cartão do ambiente.
- **Galerias das páginas internas:** `PhotoGallery` atende aos seis eixos e aos três ambientes, com 3 a 16 fotos por página. Conteúdo em `src/content/galleries.ts`, tipos em `gallery-types.ts` e estilos em `photo-gallery.css`. Miniaturas abrem diálogo nativo com foto inteira, legenda, contagem, setas, teclado, Escape e gestos horizontais. Mais de seis fotos usam expansão da grade. Fontes ficam nos dados internos; a apresentação pública mostra apenas legendas dos projetos, municípios e espaços. Conferência atual em `verification/brand-refinement-review.mjs` contra a exportação servida na porta 3002.
- **Limpeza editorial:** removidos os créditos repetidos, notas de extração, referências às páginas dos PDFs e blocos de consulta aos documentos. Fontes e proveniência permanecem nos arquivos de conteúdo e em `verification/`. Períodos e unidades úteis à interpretação dos resultados são preservados.
- **Locomotiva HUB:** `/locomotiva-hub` prioriza resultados e impacto: alcance total e anual em 2023–2026, oficinas, conquistas e registros fotográficos originais, seguidos dos espaços, capacidades e informações de visita. Fonte: `public/documents/acoes-secti-locomotiva-dez-2026.pdf` (AÇÕES SECTI - Dez 2026 (1).pdf, três slides). O PDF também define o horário atualizado de 8h às 17h. Endereço, contato e capacidades vêm da página institucional consultada em 14/12/2026. Dados em `src/content/locomotiva.ts`; resultados em `src/components/locomotiva-results.tsx`; estilos em `src/styles/locomotiva-impact.css` e `src/styles/locomotiva-hub.css`. Marcas extraídas com suas máscaras de transparência em `src/content/document-brand-assets.json`, sem redesenho. Há um único acesso ao agendamento oficial na seção de visita. A home destaca os resultados da Locomotiva no carrossel e no card do ambiente.
- **Eixo Educação:** `/eixos/educacao` usa `EducationPage`, dados em `src/content/educacao.ts` e o catálogo de sete páginas em `public/documents/catalogo-secti-eixo-educacao-2023-2026.pdf`. Inclui totais, distribuição por programas, três projetos escolares, oito atividades filtráveis, municípios destacados, série anual e relato de Santa Luzia. Os resultados escolares de PI (21 ações/565 participantes, p. 3) permanecem separados do balanço de PI e formação (61 ações/1.249 pessoas, p. 6). Marcas originais em `src/content/education-brand-assets.json`; fotos em `public/images/educacao/`. Fontes e conferências em `verification/educacao/source-notes.md`.
- **Revisão visual:** decisões e evidências antes/depois em `verification/design-review/review.md`. `verification/design-review-check.mjs` confere nove larguras, os quatro destaques, menu, teclado, mapa e galeria. Os scripts `results-carousel-check.mjs` e `environments-check.mjs` conferem movimento e destinos. Execute os scripts com o servidor local na porta 3000.

## Conteúdo pendente de validação

Validar nomes/descrições dos cinco eixos e textos institucionais; substituir os locais e ações demonstrativos dos eixos por dados oficiais e as fotos ilustrativas pelos registros correspondentes; fornecer indicadores com fonte/período e canais institucionais. O recorde de 1.200 trilheiros foi informado pela equipe. Antes de publicar, revisar conteúdo e alterar `robots` em `src/app/layout.tsx`, atualmente configurado para não indexar o protótipo.

## Cartografia

O contorno em `public/images/maranhao.svg` é derivado da malha do IBGE, UF 21 (Maranhão), API de Malhas v3, qualidade mínima:

https://servicodados.ibge.gov.br/api/v3/malhas/estados/21?formato=application/vnd.geo%2Bjson&qualidade=minima

O GeoJSON de origem está em `src/data/maranhao.geo.json`. O script `scripts/generate-map.mjs` mantém a geometria e projeta as coordenadas em Mercator para o SVG. Execute `node scripts/generate-map.mjs` para regenerar a partir do arquivo local. Os eixos sobrepõem pontos clicáveis nas posições aproximadas dos municípios demonstrativos. Esses pontos representam atividades de exemplo e não comprovam cobertura ou resultados oficiais.

## Acessibilidade

HTML semântico, um único h1, link para pular a navegação, foco visível, menu com `aria-expanded`, fechamento por Escape e ao sair do menu, eixos com `tablist`/`tab`/`tabpanel`, navegação por setas/Home/End e suporte a movimento reduzido. Pontos do mapa são botões nomeados e anunciam a atividade selecionada. As galerias oferecem botões, indicadores, teclado e gestos de toque. O menu e a seção de eixos adaptam-se a celular/tablet.

- **Apresentação institucional:** o painel de panorama e os blocos numerados foram retirados da home a pedido do usuário. A apresentação em `ProgramAbout` preserva os dois parágrafos centrais e os acompanha com registros de prototipagem em Estreito, Centelha em Arari, Caravana Quilombola e Hackathon da Saúde de Imperatriz. As fotos vêm dos álbuns vinculados ao CSV. Os totais consolidados permanecem na faixa de números; os detalhamentos continuam nas páginas dos respectivos eixos. Impactos diretos não representam pessoas únicas.

- **Governança dos dados:** `scripts/import-datasecti.py` importa as seis abas CSV preservadas em `verification/datasecti/sources`, valida totais e gera os resultados por eixo e do panorama. `verification/datasecti/source-notes.md` documenta critérios, divergências corrigidas e a soma de todas as abas definida pelo usuário. Campos de quantidade ausentes não são estimados. Datas com ano explícito entram na série anual sem inventar dia ou mês. `AxisActivityBreakdown` mostra os tipos e municípios de cada eixo. Os dados CSV prevalecem sobre os números anteriormente extraídos dos catálogos.

A aba regional de Imperatriz está integrada: 22 ações e 976 participações em 2026, com seis municípios maranhenses. É uma atuação regional, preservando seis eixos. O panorama agora tem quatro abas e inclui a regional no geral (748/60.186). As páginas de Educação, IA, Ecossistema e Startups mostram os registros regionais em parceria, sem promover Eixos Auxiliares a responsáveis das ações. `RegionalPanorama` e `RegionalAxisContribution` em `regional-results.tsx`; o importador preserva os sete CSVs. Registros regionais com público ausente não mostram zero participações.
