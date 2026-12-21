# Diagnóstico do portfólio — Fase 1

Auditoria feita sobre a branch `front` (commit `cceec9b`), que já contém a POC de motion isolada em `poc/motion.html`. Nada da aplicação foi alterado nesta fase.

## Resumo

O site está bem construído por dentro: as animações são limpas corretamente, o tema não pisca, o i18n atualiza idioma e metadados, não há arquivo morto nem dependência sobrando. Os problemas que mais pesam não estão na arquitetura. Estão em quatro pontos:

1. **Desempenho no celular.** Nota 50 no Lighthouse mobile, com LCP de 7,2 s e 970 ms de bloqueio. No desktop a nota é 93.
2. **O caminho até os projetos é longo e tem um trecho vazio.** Os projetos começam a 3,7 telas do topo no desktop (4,6 no celular), e entre o Hero e o capítulo a tela fica toda vermelha, sem conteúdo, por cerca de um quarto de tela de rolagem.
3. **O Hero do celular perde o posicionamento.** O texto de apresentação e o status "Disponível para trabalho" são escondidos abaixo de 1100 px e 860 px.
4. **Os projetos de desenvolvimento são poucos e rasos.** São dois, sem link de código, sem contexto de problema, papel ou resultado. Os de marketing têm ficha mais rica que os de desenvolvimento, o que inverte a prioridade para uma vaga de front-end.

A POC resolve bem o impacto visual e corrige alguns defeitos técnicos do site, mas custa mais no celular e alonga a página em 43%. Ela não deve ser adotada inteira. O detalhe está em [Site atual × POC](#site-atual--poc).

## Como medi e o que não consegui medir

- **Ambiente:** build de produção local (`vite build` + `vite preview`), Chromium 1243 headless, sem GPU.
- **Lighthouse 12:** perfil mobile padrão (Moto G Power emulado, CPU 4× mais lenta, 4G lento simulado) e perfil desktop. Uma execução de cada, então trate os números como ordem de grandeza.
- **Quadros no scroll:** rolagem automática a 1200 px/s medindo o intervalo entre quadros; no celular, com CPU 4× mais lenta. Sem GPU, o valor absoluto é pior que num aparelho real. Serve para comparar site e POC entre si.
- **Acessibilidade:** axe-core 4 (WCAG 2.0 a 2.2 AA) nos dois temas, navegação por Tab e inspeção de papéis ARIA.
- **Layout:** 375, 390, 768 e 1440 px, nos três idiomas.

**Limitações:**

- A rede desta sessão não abre o site em produção nem os previews da Vercel. Não há dados de campo (Core Web Vitals reais), nem verifiquei redirects, cache ou o `robots.txt` servidos pela Vercel.
- A API de contribuições do GitHub está bloqueada aqui. O card aparece em estado de erro em todos os prints; só avaliei o layout dele.
- Não testei com leitor de tela real.
- INP não é medido em laboratório. Uso o tempo de bloqueio (TBT) como indicador.

## Achados

Gravidade: **alta** = prejudica a primeira impressão, a compreensão ou o acesso de parte dos visitantes; **média** = atrito real, mas contornável; **baixa** = acabamento.

### Desempenho

| ID  | Achado                                                                                                                                                                                            | Evidência                                                                                                            | Gravidade | Solução sugerida                                                                                                                                   |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | LCP de 7,2 s no celular (1,5 s no desktop). A imagem do ensō é o LCP, mas só é descoberta depois do JS e do carregamento do i18n, e vai sem prioridade. O `fetchpriority="high"` está no retrato. | Lighthouse mobile: "LCP request discovery" reprovado; atraso de renderização de 1,2 s. `CircleTransition.jsx:43-64`. | Alta      | `<link rel="preload">` do ensō no `index.html` e mover a prioridade alta para ele. Ganho estimado pelo Lighthouse: 770 ms.                         |
| D2  | 970 ms de bloqueio da thread no celular. 2,8 s vão em estilo e layout durante a entrada.                                                                                                          | Lighthouse mobile: TBT 970 ms, 20 tarefas longas (a maior com 585 ms), reflow forçado no GSAP e no React.            | Alta      | Adiar para depois da entrada o que não aparece na primeira tela (Sobre, Projetos, Contato, dialogs), e montar as animações das seções sob demanda. |
| D3  | As fontes pesam 613 kB, mais que todas as imagens da primeira carga (357 kB). Só o CSS do Google Fonts tem 171 kB, por causa dos subconjuntos japoneses de duas famílias em cinco pesos.          | Lighthouse: Google Fonts = 613 kB transferidos.                                                                      | Alta      | Hospedar as fontes no próprio site com subconjunto só dos caracteres usados em japonês, e cortar pesos não usados do Zen Old Mincho.               |
| D4  | Imagens da colagem do Sobre servidas maiores que o necessário, e retrato sem AVIF.                                                                                                                | Lighthouse: 210 kB economizáveis em 6 imagens. `amanda-perfil-1024.webp` tem 246 kB; o PNG de fallback tem 572 kB.   | Média     | `srcset` nas peças da colagem e versão AVIF do retrato.                                                                                            |
| D5  | Nada é carregado sob demanda: dialogs, painéis do Sobre e dados de marketing nos três idiomas vão no pacote principal.                                                                            | Pacote principal de 161 kB (52 kB comprimido).                                                                       | Média     | `lazy()` nos dialogs e nos painéis.                                                                                                                |
| D6  | No celular com CPU lenta, o scroll do site perde quadros: 42 de 158 quadros acima de 33 ms.                                                                                                       | Medição própria, ver [tabela](#site-atual--poc).                                                                     | Média     | Pausar pétalas e parallax quando o Hero sai da tela; rever os `will-change` permanentes.                                                           |
| D7  | 6 MB de imagens-fonte não usadas em `src/assets/images` (PNG original do retrato, telas, SVGs originais).                                                                                         | `du`: `original-svg` 3,3 MB, `amandaPerfil.png` 2,2 MB.                                                              | Baixa     | Mover para fora do repositório ou para uma pasta de originais. Não afeta o site.                                                                   |

CLS está ótimo (0,003). Não precisa de ação.

### Experiência e conteúdo

| ID  | Achado                                                                                                                                                                                               | Evidência                                                                                             | Gravidade | Solução sugerida                                                                                                                 |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------- |
| U1  | Entre o Hero e o capítulo a tela fica toda vermelha, sem conteúdo, por cerca de um quarto de tela de rolagem (do disco cobrir a tela até o capítulo aparecer).                                       | Prints "hero-0.35" em `03-percurso-desktop.png` e `05-percurso-celular.png`.                          | Alta      | Encurtar o trecho ou dar conteúdo a ele. A POC faz o título do capítulo subir junto com o disco.                                 |
| U2  | O capítulo vermelho anuncia "Projetos selecionados", mas a seção seguinte é o Sobre. Os projetos só chegam 3,7 telas abaixo do topo (4,6 no celular). O mesmo título reaparece na seção de Projetos. | Posições medidas: Sobre em 1800 px, Projetos em 3366 px (desktop). Dois `h2` com o mesmo texto.       | Alta      | Decidir o papel do capítulo: índice do portfólio (renomear) ou abertura dos projetos (trazer os projetos para logo depois dele). |
| U3  | No celular o Hero não diz o que a Amanda faz além do cargo. O parágrafo de apresentação some abaixo de 1100 px e o status "Disponível para trabalho" abaixo de 860 px.                               | `Hero.module.css:199-226`; print "site-390-top" em `02-secoes-celular.png`.                           | Alta      | Manter uma versão curta do posicionamento e o status no celular.                                                                 |
| U4  | Os projetos de desenvolvimento são dois, sem link de código e sem contexto (problema, papel, decisões, resultado). A ficha das marcas de marketing é mais completa que a dos projetos de código.     | `data/projects.js` só tem `url`; prints "proj-dev" e "mkt-1".                                         | Alta      | Estrutura de estudo de caso curta por projeto e link do repositório. Depende de conteúdo seu.                                    |
| U5  | O portfólio em si, que é o melhor exemplo de front-end dela, não aparece como projeto.                                                                                                               | Lista de projetos.                                                                                    | Média     | Incluir o próprio site como caso, com as decisões de motion e desempenho.                                                        |
| U6  | Visitante brasileiro abre o site em inglês. Não há detecção do idioma do navegador, e no celular o seletor de idioma fica dentro do menu.                                                            | `i18n/index.js:53`; menu do celular em `06-modais-menu-celular.png`.                                  | Média     | Detectar `navigator.language` na primeira visita, mantendo inglês como reserva.                                                  |
| U7  | No modal de marketing do celular, as peças visuais só aparecem depois de uma tela e meia de texto e ficha. As abas de peças cortam na borda sem indicar que rolam.                                   | Prints "mkt-1" e "mkt-2" em `06-modais-menu-celular.png` (conteúdo de 2497 px numa janela de 812 px). | Média     | Imagem primeiro e ficha recolhível no celular; indicar a rolagem das abas.                                                       |
| U8  | Na aba Marketing, as três marcas aparecem como uma pilha de cartas em leque. É preciso clicar para descobrir que são três marcas distintas.                                                          | Print "proj-mkt" em `03-percurso-desktop.png`.                                                        | Média     | Mostrar as marcas lado a lado com nome visível.                                                                                  |
| U9  | No celular a navbar translúcida deixa o conteúdo aparecer por trás e cobre títulos durante o scroll.                                                                                                 | Prints "about-pastas", "proj-dev" e "site-390-fim".                                                   | Média     | Fundo mais opaco no celular ou esconder a navbar ao rolar para baixo.                                                            |
| U10 | As quatro pastas do Sobre ocupam uma faixa pequena no desktop, com muito espaço vazio em volta, e o conteúdo delas (skills, trajetória, processo, estudos) fica todo escondido atrás de um clique.   | Print "about-pastas" em `03-percurso-desktop.png`.                                                    | Média     | Mostrar parte do conteúdo fora do modal, pelo menos as skills.                                                                   |
| U11 | A tela de abertura dura 1,5 s e não pode ser pulada. É curta e só aparece uma vez por sessão.                                                                                                        | Medição: reveal aos 1553 ms; Esc e clique não encurtam.                                               | Baixa     | Manter. Só vale revisar se a entrada do Hero ficar mais longa.                                                                   |

Sem quebras de layout: nenhuma rolagem horizontal em 375, 390, 768 e 1440 px, nos três idiomas.

### Motion

| ID  | Achado                                                                                                                                                                      | Evidência                                                                   | Gravidade | Solução sugerida                                                          |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | --------- | ------------------------------------------------------------------------- |
| M1  | As posições do scroll não são recalculadas quando as fontes chegam ou quando a altura da página muda (o card do GitHub muda de altura ao carregar ou falhar).               | Só há `ScrollTrigger.refresh` em `IntroScreen.jsx:53` e `Projects.jsx:169`. | Média     | Refresh em `document.fonts.ready` e num `ResizeObserver`, como a POC faz. |
| M2  | O disco do Hero não recalcula a escala ao redimensionar ou girar a tela.                                                                                                    | `heroAnimation.js:85-134`, sem `invalidateOnRefresh`.                       | Média     | `invalidateOnRefresh` com valor em função.                                |
| M3  | Rolagens disparadas por JS usam `behavior: 'smooth'` fixo, ignorando movimento reduzido.                                                                                    | `Navbar.jsx:36,238`, `Projects.jsx:148`, `Contact.jsx:25`.                  | Média     | Escolher `auto` quando o usuário pede menos movimento.                    |
| M4  | As pétalas caem em loop infinito mesmo com o Hero fora da tela, e há `will-change` permanente em cinco arquivos.                                                            | `FallingPetals.module.css:16` e outros.                                     | Baixa     | Pausar fora da tela.                                                      |
| M5  | Depois da entrada, as seções Sobre, Projetos e Contato têm pouco movimento com função narrativa. O único momento forte é o disco do Hero, que termina no trecho vazio (U1). | Percurso em `03-percurso-desktop.png`.                                      | Média     | É o espaço que as direções visuais da Fase 2 vão explorar.                |

O que está certo e não precisa mexer: toda animação é desfeita ao desmontar (funciona com StrictMode), só se anima `transform` e `opacity`, e o movimento reduzido é respeitado em todo o GSAP.

### Acessibilidade

| ID  | Achado                                                                                                                                                  | Evidência                                       | Gravidade | Solução sugerida                                                            |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | --------- | --------------------------------------------------------------------------- |
| A1  | O botão da pasta do capítulo é anunciado como "reveal.open": a chave de tradução não existe em nenhum idioma.                                           | `RevealFolder.jsx:49`; aparece na ordem de Tab. | Alta      | Criar a chave nos três idiomas e um teste que cubra chaves usadas.          |
| A2  | Esse mesmo botão recebe foco no topo da página enquanto está invisível (opacidade 0). O foco some da tela.                                              | Tab nº 10 com `scrollY=0` e opacidade 0.        | Alta      | Tirar da ordem de Tab até o capítulo aparecer.                              |
| A3  | Contraste insuficiente em três textos: número e kana do cabeçalho do Contato sobre vermelho (2,97:1 e 3,5:1) e "Copiar e-mail" no tema escuro (2,98:1). | axe-core `color-contrast`.                      | Média     | Clarear os dois tons sobre vermelho; ajustar o vermelho do botão no escuro. |
| A4  | No celular o link da marca na navbar não tem nome acessível (só o logo, com `alt` vazio).                                                               | axe-core `link-name`.                           | Média     | `aria-label` no link.                                                       |
| A5  | O menu da navbar é um modal feito à mão: sem `role="dialog"` e sem tornar o conteúdo de trás inerte.                                                    | `Navbar.jsx:186-290`.                           | Média     | Usar o Radix Dialog, que já está no projeto.                                |
| A6  | 11 de 40 alvos de toque no celular têm menos de 44 px. Nenhum fica abaixo de 24 px, então passa no critério AA da WCAG 2.2.                             | Medição em 390 px.                              | Baixa     | Aumentar as áreas dos links de redes e das abas.                            |
| A7  | Títulos quebrados em linhas são lidos sem espaço ("SELECTEDWORK.", "interfacesthat").                                                                   | Texto dos `h2` extraído do DOM.                 | Baixa     | Espaço entre os `span` das linhas.                                          |

O que está certo: link "pular para o conteúdo", Esc fecha menu e modais, foco volta para a pasta ao fechar a janela do Sobre, anel de foco visível nas pastas (os demais controles não foram conferidos um a um), `alt` vazio só em imagens decorativas, nota 93 a 97 no Lighthouse.

### SEO

| ID  | Achado                                                                                                                                                                                              | Evidência                                              | Gravidade | Solução sugerida                                                                                         |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | --------- | -------------------------------------------------------------------------------------------------------- |
| S1  | Os buscadores só enxergam a versão em inglês. Português e japonês são trocados no navegador, sem URL própria nem `hreflang`. Quem busca em português no Brasil recebe título e descrição em inglês. | `index.html`; `i18n/index.js`.                         | Alta      | Uma URL por idioma (`/pt`, `/ja`) com `hreflang`, gerada no build. É a mudança mais estrutural da lista. |
| S2  | Não há `robots.txt` nem sitemap.                                                                                                                                                                    | `public/`.                                             | Média     | Criar os dois.                                                                                           |
| S3  | A canonical e o Open Graph apontam para `inagakilanding.com.br`, e o site responde em `www.inagakilanding.com.br`. Não há `vercel.json` declarando o redirect.                                      | `index.html:28-50`. Não verifiquei o painel da Vercel. | Média     | Confirmar qual é o domínio principal e alinhar canonical, OG e redirect.                                 |
| S4  | O título é só "Amanda Inagaki — Portfolio". Não traz "Front-end Developer" nem a cidade.                                                                                                            | `index.html`.                                          | Média     | Título com cargo e local.                                                                                |
| S5  | Todo o conteúdo depende de JavaScript: o HTML servido tem só a `div` raiz. O Google renderiza JS, mas outras ferramentas (prévias de link, alguns buscadores) não.                                  | `index.html`.                                          | Média     | Pré-renderizar a página no build. Resolve junto com S1.                                                  |
| S6  | O JSON-LD de `Person` não muda com o idioma e não lista habilidades nem local.                                                                                                                      | `index.html:57-83`.                                    | Baixa     | Acrescentar `knowsAbout` e `address`.                                                                    |

O que está certo: description, Open Graph completo com imagem, Twitter Card, favicons, manifest, `lang` e título atualizados na troca de idioma.

### Técnico

| ID  | Achado                                                                                                                                                   | Evidência                                               | Gravidade | Solução sugerida                               |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | --------- | ---------------------------------------------- |
| T1  | Há dois mecanismos de tradução: i18next para a interface e `useLocalize` para os dados de marketing, cada um com idioma reserva diferente (`en` e `pt`). | `localize.js:7-9`; `data/marketing.js`.                 | Baixa     | Unificar a reserva.                            |
| T2  | Cerca de 60 cores escritas fora dos tokens, incluindo uma tinta fixa que não acompanha o tema escuro.                                                    | `rgba(28, 22, 19, …)` 17 vezes em CSS de componentes.   | Baixa     | Trocar por tokens ao tocar em cada componente. |
| T3  | Textos fora do i18n: nomes da paleta só em português, `og:image:alt` em português, página 404 só em inglês.                                              | `data/marketing.js:79-86`, `index.html:41`, `404.html`. | Baixa     | Traduzir.                                      |
| T4  | Imagens dos modais de marketing sem `width` e `height`.                                                                                                  | `MarketingDrawer.jsx:102,162` e outros.                 | Baixa     | Declarar dimensões.                            |

Dependências, tree-shaking de ícones, organização de pastas e `vite.config.js` estão em ordem. `Navbar.jsx` (367 linhas) diminui sozinho se o menu virar Radix Dialog (A5).

## Site atual × POC

| Critério                                    | Site atual             | POC                    | Leitura                                                                                                       |
| ------------------------------------------- | ---------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------- |
| Altura da página (desktop)                  | 6409 px                | 9183 px                | A POC é 43% mais longa.                                                                                       |
| Distância até os projetos (desktop)         | 3366 px                | 3546 px                | Praticamente igual. A POC não resolve U2.                                                                     |
| Lighthouse mobile (desempenho)              | 50                     | 55                     | Empate dentro da variação de uma execução.                                                                    |
| TBT mobile                                  | 970 ms                 | 1100 ms                | POC um pouco pior.                                                                                            |
| Trabalho na thread (mobile)                 | 8,7 s                  | 10,9 s                 | POC 25% mais cara.                                                                                            |
| Elementos no DOM                            | 970                    | 1194                   | Letras e palavras em `span` na POC.                                                                           |
| Quadros no scroll, desktop                  | 0 acima de 33 ms       | 0 acima de 33 ms       | Ambos fluidos.                                                                                                |
| Quadros no scroll, celular com CPU 4× lenta | 42 de 158 lentos (27%) | 82 de 148 lentos (55%) | A POC perde o dobro de quadros. Causa provável: `clip-path` e `border-radius` animados em área de tela cheia. |

**O que a POC faz melhor**

- A entrada do Hero (pincel, retrato, nome letra a letra) é o momento mais autoral de tudo que existe hoje.
- O título do capítulo sobe junto com o disco, o que resolve o trecho vazio (U1).
- A folha de papel do Sobre subindo sobre o vermelho dá continuidade entre capítulos.
- Os modais nascem do card clicado, o que explica de onde veio o conteúdo.
- Recalcula as posições do scroll em fontes e redimensionamento (resolve M1 e M2).

**O que o site atual faz melhor**

- É mais curto e mais leve no celular.
- A aba Desenvolvimento / Marketing deixa as duas frentes legíveis de imediato. A galeria horizontal da POC mistura as cinco peças numa fila só e exige rolar tudo para ver o conjunto.
- Os projetos de desenvolvimento têm descrição e tecnologias visíveis sem abrir modal.
- O Contato chega sem esperar uma animação longa.

**O que eu descartaria ou refaria da POC**

- **Galeria horizontal fixada como único acesso aos projetos.** Custa muita rolagem para cinco itens e esconde a descrição. Vale como vitrine, não como estrutura.
- **Sol do Contato em tela cheia com `clip-path`.** É o trecho mais caro no celular e atrasa a chegada ao e-mail. A ideia pode ser mantida com um círculo em `transform: scale`, que não repinta.
- **Parágrafo do Sobre palavra a palavra.** Reprova em contraste enquanto não está preenchido, e as letras e palavras em `span` somam cerca de 220 elementos a mais na página.
- **Código duplicado** (escala do disco, abertura de pasta, botão de copiar, corpo dos dialogs): teria de ser unificado antes de ir para o site.

**Terceiro caminho que vale explorar**

- Hero da POC com a duração de scroll reduzida, seguido direto de uma vitrine curta dos projetos, e o Sobre depois. Isso ataca U1 e U2 juntos.
- Transições entre capítulos feitas só com `transform` e `opacity`, para manter o celular no nível do site atual.

## O que vem primeiro

Independem da direção visual e podem ser feitos em qualquer cenário:

1. D1, D3 — preload do ensō e fontes próprias com subconjunto. São os maiores ganhos de carregamento.
2. A1, A2, A3, A4 — correções de acessibilidade pequenas e certas.
3. U3 — posicionamento e status no Hero do celular.
4. S2, S3, S4 — robots, sitemap, canonical e título.
5. M1, M2, M3 — robustez das animações existentes.

Dependem da direção escolhida na Fase 2: U1, U2, U7, U8, U10, M5, D2.

Dependem de conteúdo seu: U4 e U5 (casos dos projetos, links de repositório).

Estrutural, a decidir à parte: S1 e S5 (URL por idioma e pré-renderização).

## Evidências

- `evidencias/01-secoes-desktop.png` e `02-secoes-celular.png`: cada seção em 1440 e 390 px.
- `evidencias/03-percurso-desktop.png` e `05-percurso-celular.png`: transição do Hero, pastas, janela do Sobre, card do GitHub, projetos.
- `evidencias/04-modais-menu-desktop.png` e `06-modais-menu-celular.png`: modal de marketing, menu e tela de abertura.
