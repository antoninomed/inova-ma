# Revisão visual — Inova Maranhão

final result: passed

## Atualização: cabeçalho e destinos internos

Menu ajustado à referência: Início, Eixos com submenu, Parque Tecnológico, Locomotiva HUB e Equipe. O item ativo recebe sublinhado amarelo. As três novas páginas internas existem e indicam conteúdo em atualização, sem inventar dados institucionais ou nomes da equipe.

Verificação em `verification/header-report.json`: submenu com os cinco eixos, seleção direta e nova seleção do mesmo endereço, retorno de outra página para um eixo, teclado, Escape, menu móvel, três rotas e seis larguras sem rolagem horizontal. Sem erros de console ou recursos ausentes. Build e lint aprovados. Capturas: `verification/header-dropdown-desktop.png`, `verification/header-dropdown-mobile.png` e `verification/header-equipe-desktop.png`.

## Atualização: painel informacional

A composição atual é Hero → Resultados → Eixos e ações → Rodapé institucional. Notícias e acontecimentos, O Programa, Oportunidades, a faixa de assinatura intermediária e o convite promocional ao contato foram removidos. Menu, botões, metadados e documentação foram ajustados ao foco em resultados e ações.

A verificação confirma que `#resultados` é o irmão imediatamente seguinte ao hero, que as seções removidas não existem mais e que todos os links internos têm destino. O total de 1.200 trilheiros permanece em destaque. As abas, os pontos do mapa e as galerias continuam funcionando em 45 combinações de eixo e largura, sem erros de console ou recursos ausentes. Build e lint passaram.

Capturas atuais inspecionadas: `verification/dashboard-desktop.png` e `verification/dashboard-results-mobile.png`; visão completa em `verification/dashboard-full.png`. Viewports: 1440 × 1000 e 390 × 844, densidade 1. Sem pendências visuais bloqueantes.

O restante deste documento registra a revisão visual anterior que estabeleceu o sistema de cores, tipografia e componentes.

## Referência e objetivo

Fonte visual: layout Snapy anexado pelo usuário nesta conversa. O anexo foi inspecionado diretamente no chat. O objetivo solicitado foi adaptar sua linguagem visual ao Inova Maranhão, preservando as cores das logos e as interações existentes. A avaliação considera composição, proporções, tipografia e componentes; não é uma comparação de pixels com uma cópia integral do template SaaS.

Decisões intencionais: fotografias de formação substituem o dashboard financeiro; o amarelo e o preto das marcas substituem as cores do template; não foram incluídos preços, marcas de terceiros, depoimentos, gráficos financeiros ou cadastros fictícios. A barra institucional e as marcas oficiais são mantidas. As fotos continuam ilustrativas; locais e ações dos eixos são demonstrativos, conforme autorizado.

## Evidências

- Estado anterior capturado nesta revisão: `verification/redesign-before-desktop.png`, `verification/redesign-before-full.png` e `verification/redesign-before-axes.png`.
- Estado final: `verification/redesign-desktop.png`, `verification/redesign-full.png`, `verification/redesign-mobile.png`, `verification/redesign-mobile-full.png`, `verification/redesign-about-tablet.png` e `verification/redesign-menu-mobile.png`.
- Comparação normalizada antes/depois: `verification/redesign-before-after.png`. Duas capturas de viewport 1440 × 1000 px, densidade 1, reduzidas proporcionalmente a 720 × 500 px e dispostas juntas em uma imagem de 1440 × 500 px.
- Desktop: 1440 × 1000 CSS px; tablet: 768 × 1000 CSS px; celular: 390 × 844 CSS px; densidade 1. As capturas completas preservam a largura do viewport e a altura real da página.
- Captura focada: bloco escuro em `verification/redesign-about-tablet.png`, usado para avaliar a correção de contraste e a quebra de título em uma coluna mais estreita.
- A referência original continua no anexo da conversa; não foi reconstruída ou substituída por uma imagem gerada para a comparação.

## Auditoria inicial

1. Abertura — diferença grande em relação à referência: fundo fotográfico escuro em vez de composição clara com texto e imagem. Corrigido com hero em duas colunas e fotografia sobre a cor da marca.
2. Oportunidades — divisórias finas e rótulos muito pequenos produziam densidade administrativa. Corrigido com três cartões em superfícies suaves, títulos maiores e hierarquia de ação consistente.
3. Programa — texto repartido em blocos similares ao restante da página. Corrigido com seção escura, fotografia e composição assimétrica baseada na referência.
4. Eixos — boa interação já existente, mas estética excessivamente quadriculada. Corrigido com painel contínuo, abas agrupadas, raios e fundos definidos pelo sistema visual.
5. Resultados e notícias — indicadores vazios e grande bloco de espera dominavam o conteúdo. Substituídos pelo dado real de 1.200 trilheiros informado pela equipe e por seu destaque editorial, sem inventar data ou outros resultados.

## Superfícies avaliadas

- **Tipografia:** Manrope variável carregada localmente; peso 800 no hero, 750 nos títulos e corpo com entrelinha legível. Uma família, escala e pesos definidos em `DESIGN_SYSTEM.md` e `tokens.css`. Sem cortes no hero ou rolagem horizontal nos tamanhos testados.
- **Layout e ritmo:** abertura clara, faixa institucional, três cartões, seção escura com foto, eixos, destaque de resultados, notícia e encerramento. Espaços, larguras, raios e botões seguem o sistema de tokens. As estruturas do hero e do programa empilham no celular.
- **Cores e contraste:** amarelo, preto e branco derivados da identidade Inova; marcas fornecidas preservadas. Texto normal #555650 sobre branco tem contraste aproximado de 7,41:1; texto #23231f sobre botão #efbd19, 8,98:1. Texto secundário foi escurecido para manter leitura nas superfícies claras.
- **Imagens:** arquivos existentes em WebP, sem esticar a proporção, com recortes próprios para os espaços. Fotografias sobre fundos de marca, sem recriação das logos ou gráficos fictícios. As imagens ilustrativas são identificadas no conteúdo e na documentação.
- **Conteúdo:** quatro slides continuam repetindo provisoriamente a notícia do Trilhas. Apenas o indicador preenchido é mostrado. Eixos mantêm mapas demonstrativos e fotos ilustrativas. Os destinos das ações existem na página.

## Histórico da revisão

- Na primeira comparação da nova composição, foi encontrado um problema P2: a regra de cor e tamanho dos parágrafos do bloco escuro também atingia o rótulo “O programa”, deixando texto claro sobre amarelo.
- Correção: os estilos de parágrafo passaram a excluir `.section-label`. O rótulo voltou ao texto #23231f, com tamanho 10 px e fundo amarelo.
- Nova captura e verificação: `verification/redesign-about-tablet.png` mostra a correção; o teste confirma cor `rgb(35, 35, 31)` e tamanho 10 px. Nenhum P0, P1 ou P2 permanece dentro do escopo solicitado.

## Verificações

- Build e lint aprovados.
- `verification/axes-report.json`: 45 combinações dos cinco eixos em nove larguras, sem rolagem horizontal; pontos do mapa, galerias, abas, teclado e toque funcionando.
- `verification/redesign-report.json`: quatro slides do hero, setas e indicadores, botão para o Trilhas, três cartões, menu móvel, Escape com retorno de foco, links internos e um único h1.
- Botão de play/pausa continua ausente, conforme solicitado.
- Sem erros de console ou recursos ausentes no navegador de teste.
- A conexão com o navegador integrado permanece indisponível nesta sessão. As capturas e interações foram verificadas com o Chrome isolado usado no fluxo local do projeto.

## Sistema visual e manutenção

`DESIGN_SYSTEM.md` documenta a direção, a escala de tipografia, os tokens de cores, espaços, raios e os comportamentos. A skill chamada exatamente “design system” não estava disponível entre as instaladas; foram usados os fluxos disponíveis de Product Design para revisão e implementação.

Sem pendências visuais bloqueantes. A troca de fotos e de dados demonstrativos dos eixos por registros oficiais permanece uma etapa editorial posterior já prevista.
