# Pesquisa de motion: bibliotecas, referências e linguagem

Pesquisa feita em 21/12/2026. Nada aqui foi incorporado ao site. As
demonstrações ficam numa página isolada (`/poc/motion-lab.html`), que só entra
nos builds de preview.

## Resumo

- **Nenhuma dependência nova é necessária.** O pacote `gsap` que o projeto já
  usa inclui SplitText, DrawSVG, MorphSVG, Flip e CustomEase, gratuitos desde a
  versão 3.13. Eles cobrem o catálogo inteiro de técnicas.
- **Motion, Anime.js, Theatre.js e Lottie não são recomendados.** Os três
  primeiros duplicam o que o GSAP já faz; o Lottie exige animações feitas no
  After Effects, que o projeto não tem.
- **Lenis é a única biblioteca que acrescentaria algo novo** (rolagem suave),
  mas tem riscos de acessibilidade e não resolve nenhum problema do
  diagnóstico. Fica como opção, sem recomendação.
- **CSS nativo guiado por scroll** já funciona nos três motores de navegador e
  serve para efeitos simples, sempre com conteúdo visível como padrão.
- A proposta de linguagem é "tinta e papel": seis regras na seção 5 e oito
  demonstrações na seção 6.

## Limites desta pesquisa

- A rede desta sessão bloqueia gsap.com, motion.dev, tympanus.net (Codrops),
  awwwards.com, caniuse.com e bundlephobia.com. **Os links de referência vieram
  de resultados de busca e não foram abertos.** As descrições vêm dos trechos
  da busca. Vale abrir cada um antes de usá-lo como modelo.
- Versões, licenças e datas vêm do registro npm. Suporte de navegador vem do
  `@mdn/browser-compat-data` 8.1.14, a base das tabelas do MDN.
- Os tamanhos são medições locais (arquivo minificado com gzip), não números
  oficiais.
- O texto da licença do GSAP foi lido por trecho de busca e pelo README do
  pacote, não na página oficial.

## 1. Avaliação das bibliotecas

### O que o projeto já tem

O `package.json` pede `gsap ^3.15.0`. O site registra só o núcleo e o
ScrollTrigger (`src/lib/gsap.js`). O mesmo pacote traz os plugins abaixo, sem
instalação adicional:

| Plugin                    | Para que serve                                           | Tamanho (min + gzip) |
| ------------------------- | -------------------------------------------------------- | -------------------- |
| SplitText                 | Quebra o texto em linhas, palavras e letras, com máscara | 3,7 kB               |
| DrawSVG                   | Desenha o traço de um SVG                                | 2,2 kB               |
| MorphSVG                  | Transforma uma forma em outra                            | 9,6 kB               |
| Flip                      | Anima a mudança de layout (cartão vira detalhe)          | 9,7 kB               |
| CustomEase                | Curva de aceleração própria                              | 3,7 kB               |
| ScrollTrigger (já em uso) | Animação guiada por scroll                               | 18,0 kB              |

Licença: "Standard no charge license" do GSAP. É gratuita, inclusive para uso
comercial, mas não é open source. A proibição central é usar o GSAP em
ferramentas de criação de animação sem código que concorram com o Webflow, o
que não se aplica a um portfólio
([anúncio do Webflow](https://webflow.com/blog/gsap-becomes-free),
[licença](https://gsap.com/community/standard-license/)).

O npm já tem o GSAP 3.15.1 e um 4.0 beta. Não há motivo para mudar de versão
agora.

### Comparativo

| Biblioteca                                                                                  | Versão e licença                   | Manutenção                           | Tamanho (gzip)                                       | O que traria                                                                           | Veredito                                                                                         |
| ------------------------------------------------------------------------------------------- | ---------------------------------- | ------------------------------------ | ---------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| [Motion](https://www.npmjs.com/package/motion) (ex-Framer Motion)                           | 15.0.3, MIT, aceita React 18 e 19  | Ativa                                | 38 a 59 kB                                           | Animação de layout declarativa (`layoutId`) e saída de componentes (`AnimatePresence`) | **Não adicionar.** O Flip cobre cartão → detalhe. Seriam dois motores de animação no mesmo site. |
| [Theatre.js](https://www.npmjs.com/package/@theatre/core)                                   | 0.7.2, Apache-2.0 (editor em AGPL) | Sem versão desde maio de 2024        | cerca de 50 kB                                       | Editor visual de linha do tempo                                                        | **Não adicionar.** Projeto parado há mais de dois anos e meio.                                   |
| [Anime.js](https://www.npmjs.com/package/animejs)                                           | 5.1.0, MIT                         | Ativa; a versão 5 saiu em 01/12/2026 | 14,5 a 45 kB                                         | Nada que o GSAP não faça                                                               | **Não adicionar.** Duplica o GSAP.                                                               |
| [Lenis](https://www.npmjs.com/package/lenis)                                                | 1.3.32, MIT                        | Ativa                                | cerca de 7 kB                                        | Rolagem suave com inércia                                                              | **Opcional, sem recomendação.** Ver abaixo.                                                      |
| ScrollSmoother (GSAP)                                                                       | No pacote atual                    | Ativa                                | 5,5 kB                                               | Rolagem suave                                                                          | **Não usar.** Move a página por `transform` e quebra `position: sticky`, que o site usa.         |
| [CSS guiado por scroll](https://developer.mozilla.org/docs/Web/CSS/animation-timeline)      | Nativo                             | —                                    | 0                                                    | Barra de progresso e entradas simples sem JavaScript                                   | **Usar como realce**, com conteúdo visível por padrão.                                           |
| [View Transitions](https://developer.mozilla.org/docs/Web/API/Document/startViewTransition) | Nativo                             | —                                    | 0                                                    | Transição entre dois estados da página                                                 | **Alternativa ao Flip**, com fallback. Menos controle fino.                                      |
| [Web Animations API](https://developer.mozilla.org/docs/Web/API/Element/animate)            | Nativo                             | —                                    | 0                                                    | Animações pontuais                                                                     | **Sem ganho**, já que o GSAP está carregado.                                                     |
| [Lottie](https://www.npmjs.com/package/lottie-web)                                          | 5.13.0, MIT                        | Lenta                                | 46 a 76 kB; o dotLottie soma cerca de 492 kB de WASM | Tocar animações exportadas do After Effects                                            | **Não adicionar.** Não há esse tipo de arquivo no projeto.                                       |

React 19 e Vite 8: Motion declara suporte a React 19. As demais são bibliotecas
sem vínculo com o React e funcionam com qualquer bundler. Nenhuma foi
instalada, então não houve teste de compatibilidade real.

Suporte de navegador dos recursos nativos:

| Recurso                              | Chrome e Edge  | Safari        | Firefox        |
| ------------------------------------ | -------------- | ------------- | -------------- |
| `animation-timeline` (scroll e view) | 115 (jul/2023) | 26 (set/2025) | 159 (out/2026) |
| View Transitions na mesma página     | 111            | 18 (set/2024) | 144 (out/2025) |

O suporte do Firefox a `animation-timeline` tem menos de dois meses. Por isso o
padrão deve ser "conteúdo visível", com a animação aplicada dentro de
`@supports`.

### Sobre o Lenis

- **Problema que resolveria:** nenhum do diagnóstico. Daria só uma sensação de
  rolagem mais suave no desktop.
- **Por que o que existe basta:** o scrub do ScrollTrigger já suaviza as
  animações ligadas ao scroll.
- **Impacto:** cerca de 7 kB, uma integração com o ScrollTrigger para manter, e
  os links de âncora da Navbar param de funcionar sem a opção `anchors: true`.
- **Riscos declarados pelo próprio projeto:** não convive com CSS scroll-snap
  (usado no trilho de marcas da direção C), cai para 30 fps no modo de baixo
  consumo do Safari e para sobre iframes. O
  [Thoughtworks Radar](https://thoughtworks.com/radar/languages-and-frameworks/lenis)
  aponta riscos de acessibilidade.

Só vale testar se você quiser essa sensação de rolagem, e num protótipo antes.

## 2. Catálogo de técnicas e referências

Complexidade e prioridade são avaliações minhas para este projeto. "Lab" indica
a demonstração correspondente na seção 6.

| Referência                                                                                                                                                     | Técnica                                                  | Seção indicada                        | Complexidade | Prioridade    |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------- | ------------ | ------------- |
| [GSAP SplitText (docs)](https://gsap.com/docs/v3/Plugins/SplitText/) · Lab 01                                                                                  | Título que sobe de trás de uma máscara, linha por linha  | Hero, títulos de seção                | Baixa        | Alta          |
| [Osmo, Masked Text Reveal](https://www.osmo.supply/resource/masked-text-reveal)                                                                                | Mesma receita aplicada a parágrafos                      | Sobre                                 | Baixa        | Média         |
| [Codrops, On-Scroll Letter Animations](https://tympanus.net/codrops/2021/01/20/on-scroll-letter-animations)                                                    | Letras animadas pelo scroll                              | Nome no Hero                          | Média        | Baixa         |
| [Codrops, Kinetic Typography on Scroll](https://tympanus.net/codrops/2026/11/10/kinetic-typography-gsap/)                                                      | Frase presa ao scroll, rápida nas pontas e lenta no meio | Frase entre Sobre e Projetos          | Média        | Baixa         |
| [GSAP DrawSVG (docs)](https://gsap.com/docs/v3/Plugins/DrawSVGPlugin/) · Lab 02                                                                                | Traço desenhado                                          | Tela de entrada, marcador de capítulo | Baixa        | Alta          |
| [GSAP MorphSVG (docs)](https://gsap.com/docs/v3/Plugins/MorphSVGPlugin) · Lab 05                                                                               | Uma forma vira outra                                     | Transição de capítulo, Contato        | Média        | Média         |
| [Codrops, SVG Mask Transitions on Scroll](https://tympanus.net/codrops/2026/03/11/svg-mask-transitions-on-scroll-with-gsap-and-scrolltrigger/)                 | Imagem revelada por tiras ou grade                       | Transição entre seções                | Média        | Baixa         |
| [Smashing, SVG Displacement Filtering](https://www.smashingmagazine.com/2021/09/deep-dive-wonderful-world-svg-displacement-filtering/) · Lab 03                | Borda irregular de tinta com ruído                       | Retrato do Sobre, capas               | Média        | Média         |
| [Codrops, On-Scroll SVG Filter Effect](https://tympanus.net/codrops/2023/07/05/on-scroll-svg-filter-effect)                                                    | Distorção que vai a zero quando a imagem assenta         | Capas de projeto                      | Média        | Baixa         |
| [GSAP ScrollTrigger (docs)](https://gsap.com/docs/v3/Plugins/ScrollTrigger)                                                                                    | Parallax em camadas e seção fixa                         | Hero, Projetos                        | Baixa        | Já em uso     |
| [Codrops, Magnetic Buttons](https://tympanus.net/codrops/2020/08/05/magnetic-buttons) · Lab 06                                                                 | Botão que cede ao ponteiro                               | CTAs do Hero e do Contato             | Baixa        | Média         |
| [Codrops, Animated Custom Cursor](https://tympanus.net/codrops/2020/03/24/animated-custom-cursor-effects)                                                      | Cursor personalizado                                     | Nenhuma                               | Média        | Não recomendo |
| [GSAP Flip (docs)](https://gsap.com/docs/v3/Plugins/Flip) · Lab 04                                                                                             | O cartão vira o detalhe                                  | Projetos e marcas (modal)             | Média        | Alta          |
| [Codrops, GSAP Scroll Gallery with Flip](https://tympanus.net/codrops/2026/07/30/building-an-infinite-gsap-scroll-gallery-with-parallax-and-flip-transitions/) | Galeria em que o item clicado vira a tela de detalhe     | Projetos                              | Alta         | Baixa         |
| [Motion, layout animations](https://motion.dev/docs/react-layout-animations)                                                                                   | `layoutId`: referência de comportamento para o Flip      | Projetos                              | Média        | Só referência |
| [Chrome, View Transitions](https://developer.chrome.com/docs/web-platform/view-transitions/same-document)                                                      | Transição nativa entre estados                           | Modal, troca de tema                  | Média        | Baixa         |
| [GSAP containerAnimation](https://gsap.com/blog/3-8/)                                                                                                          | Galeria horizontal presa ao scroll                       | Projetos                              | Média        | Não recomendo |
| [Codrops, Sticky Grid Scroll](https://tympanus.net/codrops/2026/03/02/sticky-grid-scroll-building-a-scroll-driven-animated-grid/)                              | Grade que se monta com a seção fixa                      | Colagem do Sobre                      | Média        | Baixa         |
| [Chrome, Scroll-driven animations](https://developer.chrome.com/docs/css-ui/scroll-driven-animations) · Lab 07                                                 | Progresso e entradas só com CSS                          | Navbar, textos                        | Baixa        | Média         |
| [Frontend Masters, Grainy Gradients](https://frontendmasters.com/blog/grainy-gradients/) · Lab 08                                                              | Grão de papel com ruído SVG                              | Fundo das seções de papel             | Baixa        | Média         |
| [GSAP CustomEase (docs)](https://gsap.com/docs/v3/Eases)                                                                                                       | Uma curva própria para o site inteiro                    | Todas                                 | Baixa        | Alta          |
| [sakura-js](https://github.com/jhammann/sakura)                                                                                                                | Pétalas caindo                                           | Hero (já existe)                      | Baixa        | Não instalar  |
| [Codrops, Still: From Akira to Ink Wash](https://tympanus.net/codrops/2026/09/09/still-from-akira-to-ink-wash-building-a-generative-garden-in-webgpu/)         | Aguada e jardim generativo em WebGPU                     | Inspiração                            | Alta         | Só inspiração |
| [4C's AD, "Brush to Digital"](https://www.awwwards.com/sites/4cs-ad-brush-to-digital)                                                                          | Narrativa em WebGL de um estúdio de Yokohama             | Inspiração                            | Alta         | Só inspiração |

Sobre as linhas que não recomendo:

- **Cursor personalizado:** não existe no toque, atrapalha quem usa ampliação
  de tela e concorre com o conteúdo.
- **Galeria horizontal presa ao scroll:** o diagnóstico já aponta que os
  projetos demoram a aparecer (U2). Prender o scroll aumentaria esse caminho.
- **WebGL e WebGPU:** exigiriam three.js ou equivalente (centenas de kB) num
  site cujo LCP no celular já é de 7,2 s.

## 3. Técnicas por seção

| Seção     | Hoje                                        | Proposta                                                                                                                    | Achado do diagnóstico |
| --------- | ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| Entrada   | Tela de 1,5 s sem como pular                | Ensō desenhado em cerca de 1,5 s, que some ao primeiro scroll ou toque (Lab 02)                                             | U11                   |
| Hero      | Disco que cresce no scroll, pétalas em loop | Título por máscara de linha, uma vez (Lab 01). Pétalas param depois de alguns segundos. CTA magnético só com mouse (Lab 06) | M4                    |
| Navbar    | Some e reaparece                            | Traço fino de progresso de leitura, em CSS (Lab 07)                                                                         | M5                    |
| Capítulos | Texto estático                              | Ensō pequeno com o número do capítulo; a forma muda entre seções (Lab 02 e 05)                                              | M5                    |
| Sobre     | Colagem estática                            | Retrato revelado por círculo. A máscara de tinta fica só para o retrato, se você gostar (Lab 03)                            | M5                    |
| Projetos  | Pastas que escondem o conteúdo              | Capa que viaja do cartão para o modal (Lab 04), com foco devolvido ao cartão                                                | U10, U4               |
| Contato   | Estático                                    | Título por máscara, grão de papel parado, botão com resposta de carimbo (Lab 01, 06, 08)                                    | M5                    |

Regras para qualquer uma delas:

- Com movimento reduzido, mostrar o estado final, sem animação.
- No toque, nenhuma informação pode depender de hover.
- Limpar timelines e listeners ao desmontar (`gsap.context().revert()`).
- Animar `transform` e `opacity`. Filtros e `clip-path` só em áreas pequenas e
  por pouco tempo.

## 4. O que eu não faria

- **Animar tudo.** Um gesto forte por seção basta. O risco desta pesquisa é
  virar uma coleção de efeitos.
- **Texto que só aparece com scroll preso.** Atrasa a leitura e piora o que o
  diagnóstico já mediu.
- **Filtro de tinta em tela cheia.** No laboratório ele roda numa área de
  300 × 450 px. Em tela cheia, no celular, o custo cresce com a área.
- **Grão animado sempre ligado.** O grão parado dá a textura sem custo. O vivo
  é um loop contínuo, como as pétalas que o diagnóstico já critica (M4).

## 5. Linguagem de motion: tinta e papel

Seis regras para o movimento parecer de um autor só:

1. **O traço acontece uma vez.** Desenha, assenta e fica. Sem loop.
2. **Uma curva só: o pincel.** Encosta devagar, corre e solta. No laboratório
   são três nomes (`BRUSH`, `SETTLE`, `HANKO`); no site viraria uma CustomEase
   compartilhada.
3. **O papel revela por máscara, a tinta por traço.** Texto e imagem saem de
   trás de um recorte. Nada surge só com fade.
4. **A tinta assenta.** Borrão e distorção existem só durante a transição e
   chegam a zero no repouso.
5. **Três tempos.** Resposta ao toque em cerca de 0,2 s; texto entre 0,6 e
   0,9 s; traço e troca de capítulo entre 1,2 e 2 s.
6. **O objeto continua.** O cartão vira o detalhe. O carimbo vermelho (hanko)
   marca a confirmação: fim de um desenho, clique num botão.

As faixas de tempo da regra 5 são sugestão minha, ainda não testadas com
pessoas.

## 6. Laboratório

Página: `/poc/motion-lab.html` (código em `src/poc/lab/`). Com `?reduced=1`
ela simula o movimento reduzido. Cada demonstração tem um botão "Repetir".

| Nº  | Demonstração                                 | Feita com                          | Custo                              |
| --- | -------------------------------------------- | ---------------------------------- | ---------------------------------- |
| 01  | Título por máscara, em três variações        | SplitText                          | Baixo; a variação "tinta" usa blur |
| 02  | Ensō desenhado e carimbo                     | DrawSVG e filtro SVG               | Baixo a médio                      |
| 03  | Imagem revelada: círculo e tinta lado a lado | `clip-path`; máscara SVG com ruído | Círculo baixo, tinta alto          |
| 04  | O cartão vira o detalhe                      | Flip                               | Baixo                              |
| 05  | Gota, sol, pétala                            | MorphSVG                           | Médio                              |
| 06  | Botão magnético com carimbo                  | `gsap.quickTo`                     | Baixo                              |
| 07  | Scroll só com CSS                            | `animation-timeline`               | Muito baixo                        |
| 08  | Grão de papel: sem, parado e vivo            | Ruído SVG e `steps()`              | Desprezível a baixo                |

Os custos são estimativas pelo tipo de propriedade animada, não medições.

Capturas: [desktop](motion-lab/desktop.jpg), [celular](motion-lab/celular.jpg)
e [movimento reduzido](motion-lab/movimento-reduzido.jpg).

### O que foi verificado

- Sem erros no console e sem rolagem horizontal em 1440 px e 390 px.
- Com `?reduced=1`, as demonstrações mostram o estado final.
- Na demonstração 04, pelo teclado, o foco vai para "Fechar" ao abrir e volta
  ao cartão ao fechar.
- `npm run lint`, `npm run format:check` e `npm test` (66 testes) passam.
- O build de produção não inclui o laboratório nem os plugins: o arquivo do
  GSAP continua com 44 kB (gzip).

### O que não foi verificado

- 768 px, tema escuro e os idiomas en/ja no laboratório (os textos estão só em
  português).
- Fluidez em aparelho real. O Chromium daqui roda sem GPU.
- Safari e Firefox, inclusive a demonstração 07, que depende de recurso recente.
- Leitores de tela com o texto quebrado pelo SplitText.

### Um efeito colateral a saber

Nos builds de preview, o arquivo do GSAP sobe de 44 kB para 67 kB (gzip),
porque os plugins do laboratório entram no mesmo arquivo que o site usa. Isso
não afeta a produção. Se alguma técnica for adotada, cada plugin deve ser
importado só pelo componente que o usa, para não pesar no carregamento inicial.

## 7. Recomendação

Ordem que eu seguiria, se você aprovar:

1. **Título por máscara de linha** (Lab 01) nos títulos de seção. Maior efeito
   pelo menor custo: 3,7 kB.
2. **Cartão que vira o detalhe** (Lab 04) nos projetos. Dá continuidade entre o
   cartão e o modal.
3. **Ensō desenhado** (Lab 02) como marcador de capítulo e entrada mais curta.
4. **Grão parado e progresso em CSS** (Lab 08 e 07), sem JavaScript novo.

Deixaria de fora por enquanto a máscara de tinta (Lab 03), o morph (Lab 05) e o
grão vivo, até haver um lugar em que façam falta.

As quatro primeiras somam cerca de 16 kB de plugins (gzip) e nenhuma
dependência nova.
