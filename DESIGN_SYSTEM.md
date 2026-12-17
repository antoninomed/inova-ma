# Inova Maranhão — sistema visual

## Direção

Página institucional com a sequência Hero → Inova em números → Sobre o programa → Eixos de atuação → Ambientes de Inovação → Rodapé. O painel de panorama foi removido a pedido do usuário. A apresentação do programa usa texto principal à esquerda e quatro fotografias reais das ações à direita, em mosaico 2 × 2. Selo, título e subtítulo acompanham a coluna de texto; os parágrafos centrais são preservados. Os antigos blocos numerados e o quadro sobre a rede territorial foram substituídos pela composição fotográfica. Em telas menores, texto e fotos ficam empilhados. Preservar as marcas oficiais e as referências fotográficas dos ambientes.

A identidade usa amarelo, carvão e branco. O amarelo identifica ações e indicadores; superfícies claras organizam o conteúdo. Usar gradientes escuros sobre fotografias para sustentar o contraste de textos brancos. Preservar os desenhos das marcas institucionais.

As primeiras seções do Parque Tecnológico, da Locomotiva Hub, das Estações Tech e da SNCT usam fundo carvão (`--ink`), títulos e marcas brancos, subtítulos e ações em amarelo (`--yellow`) e descrições em cinza claro. Links secundários ficam claros e o foco usa amarelo. As demais seções conservam seus fundos próprios.

As marcas vêm da faixa e dos PDFs oficiais fornecidos pelo usuário. Os originais permanecem em `public/brand/official/`; aplicações transparentes em `public/brand/refined/`, com dimensões em `src/content/refined-brand-assets.json`. Uso centralizado em `src/content/brands.ts` e `OfficialMark`. Sem caixas azuis ou fundos anexados à marca: preto nas áreas claras e branco sobre fotos e fundos escuros. Os quatro eixos com página institucional usam apenas seu ícone oficial junto ao título; Educação conserva a assinatura original do catálogo. Parque, Social e Estação Tech usam fontes maiores dos PDFs. O preparo determinístico em `scripts/refine-brand-assets.mjs` preserva as proporções e o desenho, com recorte, transparência e reamostragem do canal alfa. Reamostragem não acrescenta detalhes ausentes do original. Não redesenhar nem gerar logos.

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

`--navy` é um alias de compatibilidade de `--ink`. A cor do mapa permanece no próprio arquivo cartográfico.

## Tipografia e textos

Manrope variável, servida localmente. Títulos sem ponto final, frases curtas e chamadas que descrevem o destino.

- Hero: 34–54 px no computador e 32–38 px no celular; peso 800 e entrelinha 1,08–1,1. Títulos brancos, descrição branca e botão amarelo com texto escuro.
- Seções: 32–44 px; peso 750, entrelinha 1,15 e espaçamento entre letras moderado.
- Cards dos ambientes: nome com 22–25 px; descrição com 19–21 px e menor peso. Descrição não compete com o nome.
- Corpo: 14–16 px, entrelinha entre 1,55 e 1,75. Texto auxiliar entre 11 e 13 px.
- Faixa de números: valores com 34–36 px; rótulos com 11–12 px; título fixo discreto com 10–11 px.
- Não acrescentar avisos de demonstração ao layout de apresentação; a natureza provisória dos dados é documentada no conteúdo e no README.

## Espaços e composição

- Conteúdo de até 1.200 px, chegando a 1.280 px em telas grandes.
- Seções comuns: 88 px no computador, 72 px no tablet e 56 px no celular.
- Eixos: topo entre 32 e 56 px para manter proximidade com os indicadores; base entre 48 e 72 px.
- Ambientes: 64 px no computador e 48 px no celular; fundo neutro com divisória sutil.
- Indicadores: faixa de aproximadamente 112–118 px, sem cards altos e sem cabeçalho destacado fora da faixa.
- Eixos mantêm mapa, descrição e galeria. No celular, abas deslizam horizontalmente sem a barra nativa visível.
- Ambientes: três cards fotográficos no computador, empilhados no celular, com CTA no mesmo alinhamento inferior. Raios de 16 px.
- Rodapé: marca e navegação em duas colunas no computador; blocos empilhados no celular, com links em duas colunas.

## Interações

- Navegação entre páginas abre o destino no topo; âncoras como “Todos os eixos” levam à seção correspondente. Como o CSS global usa rolagem suave, manter `data-scroll-behavior="smooth"` no `<html>` para o Next.js 16 suspender a animação durante a troca de página e evitar herdar a posição anterior.
- Hero: quatro destaques com setas, indicadores, teclado e toque. Pausa após interação e respeita movimento reduzido. Áreas de toque dos controles de 44 px.
- Indicadores: movimento contínuo, sem botão de pausa e sem parar por hover/foco, conforme preferência explícita do usuário. Respeitar movimento reduzido. A cópia visual usada no loop não é anunciada por leitores de tela.
- Menu Eixos: abre por hover no computador; clique após hover mantém o submenu aberto. Teclado e toque continuam disponíveis. Escape fecha e devolve foco ao acionador; no celular o segundo Escape fecha a navegação.
- Abas: setas, Home e End. Pontos do mapa atualizam município e atividade. Galerias têm setas, indicadores e gestos de toque.
- Cada card de ambiente é um único link, sem botão aninhado. Destinos: `/locomotiva-hub`, `/parque-tecnologico` e `/estacoes-tech`.
- Redes sociais: ícones nomeados, área de 44 px e abertura em nova aba com aviso no nome acessível.

## Conteúdo e validação

Universidades tem página própria em `/eixos/universidades`: hero com fotografia real do Centelha 2, balanço 2023–2026, programas em abas, alcance territorial do Centelha 2 e 3, articulações institucionais, série anual e galeria de oito imagens. Abas Centelha 1, Centelha 2 e Luminus suportam setas, Home/End e foco visível. Preservar os escopos: 5.661 participações/46 ações no balanço; 49 municípios/200 ideias na Fase 1 para Centelha 2 e 3; indicadores históricos próprios de cada programa. Não somar inscritos, capacitados, participantes e ideias nem interpretar ideias aprovadas como startups contratadas. Os resultados da primeira edição do Luminus na UEMASUL não recebem data recente inferida. Proveniência nos arquivos internos, sem blocos públicos de fonte.

Eixo IA tem página própria em `/eixos/inteligencia-artificial`, com ícone oficial transparente, fotografia do catálogo, indicadores, formação de docentes, soluções digitais, Hackathon da Saúde, território e galeria. Dados em `src/content/ia.ts`. Preservar os recortes: 866 capacitados desde 2025; 207 docentes da Região Tocantina em 2026, sem somar esse recorte ao total; 87 inscritos e 13 soluções no hackathon de 2026. Os nove municípios representam o alcance geral, enquanto os seis nomes citados no documento são exemplos de atuação. Série anual 14+7=21 ações em 2025–2026. Os registros de 2023 e 2024 são zero. Não usar o gráfico de outros eixos como resultado da IA nem afirmar implantação das soluções do hackathon no SUS. A galeria mantém as legendas que distinguem a imersão do Eixo IA dos espaços compartilhados da Locomotiva.

SNCT tem página própria em `/snct`, com item “SNCT” no cabeçalho compartilhado. Segue os tokens e os espaçamentos dos ambientes: hero fotográfico, indicadores de 2025, atividades, navegação por edições, fomento, projetos e galeria. Abas de 2023, 2024 e 2025 suportam setas, Home/End e botões anterior/próximo, com 2025 selecionado inicialmente. A edição de 2026 foi retirada por solicitação do usuário porque não aconteceu; não reinseri-la como programação ou edição cancelada. Preservar as datas de 2024 em 15–17/10. Não apresentar previsão de público como alcance real nem editais anunciados como gasto executado.

Toda página interna, exceto Equipe, precisa de uma galeria com fotos da iniciativa. A Home é a outra exceção. A regra inclui as cinco páginas de eixos, os três ambientes e a SNCT; usar `PhotoGallery`, com legendas úteis e proveniência mantida nos arquivos internos.

Estação Tech segue a identidade dos ambientes: marca oficial transparente extraída do PDF, fotografia de Gonçalves Dias, indicadores, ciclos, estrutura e mapa interativo. `StationNetworkMap` substitui a imagem do documento: malha municipal do IBGE, 83 cidades, busca sem acentos e pelo nome anterior de Ribeirãozinho do Maranhão, filtros dos ciclos, lista com teclado, zoom e arraste. Preservar os 10 municípios federais e 73 estaduais; não atribuir quantidade de unidades ou endereços aos polígonos. Dados e proveniência ficam no projeto; não há chamadas externas para visitar o mapa. O cabeçalho e o cartão levam à mesma rota `/estacoes-tech`. Os totais 93/83/4.377 usam o balanço SECTI de dezembro de 2026; 2024–2026 é o período exclusivo do ciclo 2.

Todas as oito páginas de eixos e ambientes incluem `PhotoGallery`. Grade de três colunas (quatro quando há exatamente quatro imagens), adaptada para duas e uma; máximo inicial de seis miniaturas, com expansão. Ampliação em diálogo nativo com fundo escuro, foto inteira sem corte, legenda, setas e contagem. Navegação por setas do teclado e gesto horizontal; Escape fecha, devolvendo o foco. Sem reprodução automática. Fotos reais dos PDFs e de publicações institucionais, sem atribuir datas de publicação às fotos nem tratar imagens de ambientes compartilhados como eventos específicos.

Textos públicos priorizam projetos, resultados e serviços. Não exibir créditos repetidos, fontes, notas sobre extração ou consulta aos PDFs. Fontes e proveniência permanecem nos arquivos de conteúdo e em `verification/`. Preservar períodos e unidades necessários para interpretar os números. Galerias mostram apenas legendas úteis que identificam projetos, municípios e espaços.

Fotografias devem representar registros das ações e dos ambientes, com origem documentada nos álbuns, no acervo fornecido pela equipe ou em publicações institucionais. O usuário determinou a retirada das imagens geradas por IA. A imagem de formação de educadores do catálogo e as antigas capas ilustrativas foram retiradas da pasta pública; não reutilizá-las. A presença de uma imagem em um catálogo não comprova, por si só, que seja fotografia de uma atividade. O destaque de Educação usa um registro da oficina de LEGO para professores do CSV. Auditoria em `verification/photo-authenticity/review.md`.

O carrossel e o panorama usam o DATASECTI como fonte principal: 60.186 impactos diretos, 748 ações, 211 municípios, seis eixos, 446 ações de formação e 372 oficinas/aulas. Conforme instrução do usuário, somar os registros das seis abas, incluindo ações compartilhadas entre eixos; excluir linhas de total. Não deduplicar pessoas. Proveniência em `verification/datasecti/source-notes.md`, sem notas de fonte na interface. Educação tem página própria em `/eixos/educacao`, com dados em `src/content/educacao.ts`, oito atividades filtráveis e marcas originais em `src/content/education-brand-assets.json`. Preservar a distinção entre o recorte escolar de PI (21 ações/565 participantes, p. 3) e o balanço de PI e formação (61 ações/1.249 pessoas, p. 6). O mapa de Educação na home usa os resultados documentados de São Luís e Imperatriz nas posições aproximadas preexistentes; os pontos dos demais eixos continuam demonstrativos. A Locomotiva HUB tem conteúdo em `src/content/locomotiva.ts`, com 16.200 pessoas alcançadas e mais de 630 ações em 2023–2026, detalhamento anual, oficinas, conquistas e fontes. Seu horário de 8h às 17h segue a apresentação de dezembro de 2026. As logos e fotos foram extraídas dos documentos originais. Fontes das capas dos ambientes ficam em `innovationEnvironments` em `src/content/site.ts`.

Não afirmar conformidade integral de acessibilidade a partir de capturas. Evidências, limitações e comparações desta revisão estão em `verification/design-review/review.md`. Rotinas de verificação ficam em `verification/` e requerem o servidor local na porta 3000.

O DATASECTI prevalece sobre todos os números anteriores dos eixos. Dados em `datasecti.json`; importador em `scripts/import-datasecti.py`. Educação: 212 ações, 5.067 participações, 16 municípios e 203 oficinas; Inova, Galera! 3/273, Maratoninha 5/92; retirar totais não comprovados de PI. Universidades: 46/5.661 e 59 municípios do eixo, com 49 no recorte de ações do Centelha. Social 206/10.491; Startups 185/34.082; Ecossistema 56/3.043. IA 21/866. Social, Startups e Ecossistema têm `DataAxisPage`, com série anual, tipos, municípios e galeria. A home possui seis eixos com atividades documentadas. Dados institucionais sem medida equivalente nos CSVs (unidades, vagas, sistemas, investimentos e resultados históricos específicos) conservam os recortes de suas fontes.

A aba regional de Imperatriz está integrada: 22 ações e 976 participações em 2026, com seis municípios maranhenses. É uma atuação regional, preservando seis eixos. O panorama agora tem quatro abas e inclui a regional no geral (748/60.186). As páginas de Educação, IA, Ecossistema e Startups mostram os registros regionais em parceria, sem promover Eixos Auxiliares a responsáveis das ações. `RegionalPanorama` e `RegionalAxisContribution` em `regional-results.tsx`; o importador preserva os sete CSVs. Registros regionais com público ausente não mostram zero participações.
