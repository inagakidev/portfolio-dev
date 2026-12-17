# POC Motion: diagnóstico, referências e direção

POC isolada de motion design para o portfólio da Amanda Inagaki. Ela não substitui
nada no site: é uma página separada (`poc/motion.html`) que só o servidor de
desenvolvimento serve. A versão atual, os componentes, os assets e os estilos
globais continuam como estavam.

---

## 1. Auditoria técnica

**Stack.** React 19, Vite 8, CSS Modules, i18next (pt/en/ja), Radix (Tabs, Dialog,
Collapsible), react-icons. Lint com oxlint, testes com vitest.

**Animação: o que já existe.**

- **GSAP 3 + ScrollTrigger** já estão instalados e registrados em `src/lib/gsap.js`.
  Os padrões usados são `gsap.matchMedia()` com `prefers-reduced-motion`, cleanup
  por `mm.revert()` e funções `init*` que devolvem a limpeza para o `useEffect`.
- **Hero** (`Hero` + `CircleTransition` + `animations/heroAnimation.js`):
  - A seção tem 200vh, com um stage sticky.
  - A entrada é uma timeline: a cena assenta (opacity + scale .985), o nome sobe
    pela máscara da linha e os rótulos e blocos fazem fade.
  - No scroll, com scrub 0.6, o disco vermelho do anel cresce até cobrir a tela
    e abre o capítulo "Projetos selecionados", que traz a pasta (`RevealFolder`).
  - O parallax do mouse usa variáveis CSS `--mx`/`--my` com `translate` e transition.
- **Seções** (`animations/sectionAnimations.js`): títulos entram com
  xPercent -8 + fade, linhas e pins do About usam back.out, há depth em scrub,
  pastas, e o e-mail do contato anima caractere por caractere.
- **Hooks:** `usePointerParallax` (data-depth). Em branches abertas ainda estão
  `useMagnetic`, `Odometer` e `TabRibbon`, que esta POC não usa.
- **Não existe** Motion/Framer Motion e não há necessidade dele: GSAP cobre
  timeline, scrub, pin e stagger, e CSS cobre os hovers.

**Documentação do projeto.** Só existe o `README.md`. Não há `design.md`,
`product.md` nem guideline escrita: as regras de identidade estão nos
comentários do `index.css` e dos módulos (papéis do vermelho, regra do tema
escuro, raio de 2px, tracking .18em) e foram seguidas daqui.

**Assets do hero.**

- `enso-sakura-800/1600.webp` é **um raster único** com a árvore, o anel,
  as montanhas, o torii, três pássaros e pétalas soltas.
  - O anel tem centro em (63.71%, 56.60%) e raio de 28.66% da largura.
- O retrato (`amanda-perfil-512/1024`) aparece em duas cópias: uma recortada no
  círculo e outra que deixa a cabeça sair do anel.

**Pontos de atenção encontrados.**

- O hero inteiro depende de uma única imagem. Para dar vida a partes dela sem
  editar o asset, a POC recorta cópias da imagem nos retângulos dos pássaros e
  das pétalas soltas e faz um furo do mesmo tamanho na base.
  - As caixas foram medidas nos pixels: os pássaros ficam em x166–312 e
    y636–750 (de 800), e não encostam no anel nem nas flores.
  - Uma pétala foi descartada porque encostava num galho.
- O ScrollTrigger mede antes das fontes carregarem. A POC chama
  `ScrollTrigger.refresh()` em `document.fonts.ready` e no `load`.
- Há duas formas de mover elementos no hero: o GSAP nos filhos e o `translate`
  do CSS na `.scene`. A POC usa só GSAP (`quickTo`) e não toca no CSS do site.

## 2. Características visuais a preservar

- **Editorial japonês.** A serifada Zen Old Mincho manda e Archivo e Oswald
  são o apoio.
  - Rótulos em caixa-alta com tracking .18em.
  - Kana e kanji entram como texto, não como enfeite.
- **Vermelho hinomaru** (#bc002d) é tinta de hanko: fica no sobrenome, no
  disco, no botão principal e no contato.
  - Chapado, sem gradiente.
  - No escuro não vira área grande.
- **Composição.** Árvore e ensō à esquerda e nome à direita, no desktop.
  No celular a árvore fica em cima e o texto embaixo.
- **O círculo** é a forma-assinatura: o ensō, o anel da foto e o disco que vira
  capítulo.
- **Papel.** Cantos de 2px e uma sombra só, em papel branco ou papel profundo.

## 3. Referências estudadas

As três foram abertas e capturadas: screenshots em sequência de scroll e
leitura do JS servido. Onde algo não carregou, isso está dito.

| Referência          | O que foi observado de fato                                                                                                                                                                                                                                                                                                                                                                                                                                                             | O que serve para cá                                                                                                                                             |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **tashfix.com**     | **Libs:** GSAP + ScrollTrigger e three.js/vanta.<br><br>**Sequência:**<br>• Loader com contador de % sobre uma grade.<br>• Hero com retrato grande e "face morph".<br>• Seção _zoom-out_ presa: a foto emoldurada encolhe enquanto um texto gigante vazado corre atrás.<br>• Wipe diagonal de navy para branco.<br>• Galeria horizontal presa (pin, scrub 0) com paginação.<br>• A última imagem expande em tela cheia.<br><br>**Durações:** curtas, de 0.15 a 0.8s, com power1/power2. | A ideia de uma **imagem que recua de tela cheia para o lugar dela** e o **trilho horizontal preso** com contador.                                               |
| **linpengwork.com** | **Libs:** sem GSAP, animações em CSS, com Roboto Condensed.<br><br>**Sequência:**<br>• Abertura vermelha em tela cheia, com um mascote num círculo pequeno que cresce no scroll e revela a página.<br>• "Think in systems / Design for outcomes / Build to ship" preenche palavra por palavra no scroll.<br>• Hovers com mola via `linear()` em 0.9s.<br>• Entrada no rodapé vermelho por uma **borda curva**.                                                                          | O **preenchimento de texto palavra a palavra** e a **borda curva** entre áreas de cor. O círculo que cresce já é a linguagem do site, o que confirma o caminho. |
| **jitter.video**    | **Observado:**<br>• Cards empilhando presos no scroll.<br>• Carrossel de templates.<br>• Uma palavra destacada como "adesivo" numa citação.<br><br>**Não carregou:** o hero e os vídeos, nem com os CDNs liberados. Por isso a análise é limitada e nada foi inferido do que não apareceu.                                                                                                                                                                                              | Pouco aplicável: é site de produto, de ritmo comercial. Serviu como contraexemplo de excesso.                                                                   |

**O que não foi copiado:**

- o loader de porcentagem;
- o globo 3D;
- o texto vazado gigante;
- a tipografia condensada;
- o mascote.

Nada disso é da identidade da Amanda.

## 4. Direção de motion: "Sumi & Sakura"

O movimento deve parecer feito com pincel e papel, não com software.
São quatro gestos, cada um com um papel só (`src/poc/motion/tokens.js`):

| Gesto        | Uso                                                 | Curva                                                 | Tempo    |
| ------------ | --------------------------------------------------- | ----------------------------------------------------- | -------- |
| **Pincel**   | algo é desenhado ou descoberto: o ensō, as máscaras | `power2.inOut`                                        | 1.8–2.0s |
| **Assentar** | texto e peças chegando                              | `expo.out` (o mesmo desenho do `--ease-soft` do site) | 0.6–1.3s |
| **Vento**    | o ambiente vivo: pássaros e pétalas                 | `sine.inOut`, períodos de 2.6–6s dessincronizados     | contínuo |
| **Hanko**    | confirmação curta, como o carimbo                   | `back.out(1.6)`                                       | 0.3–0.7s |

**Regras:**

- **O texto nunca se move com o cursor.** Só a ilustração ganha profundidade.
  Ler vem antes de qualquer efeito.
- **Uma coisa por vez.** A entrada tem hierarquia: ensō → foto → nome →
  sobrenome → kana → texto → botões. Nada entra junto "porque sim".
- **Entra e sai pelo mesmo caminho.** O nome sobe pela máscara ao entrar e
  sai para cima pela mesma máscara no scroll.
- **O círculo é a transição.**
  - O disco do anel abre o portfólio.
  - Um sol pequeno nasce embaixo do título do contato e o fecha.
  - Entre os dois, a galeria sobe como uma **folha de papel** com a borda curva.
- **Amplitudes pequenas:**
  - cursor: de 9 a 20px;
  - pássaros: ±6px e ±3°;
  - pétalas: ±14°;
  - o parallax dentro dos cards: ±2.5%.

## 5. Plano técnico

**Bibliotecas.** Só **GSAP + ScrollTrigger**, que já estão no projeto, mais
**CSS** para hovers e transições curtas. Não foi adicionada nenhuma
dependência: Motion (Framer) duplicaria o que o GSAP já faz aqui.

**Isolamento.**

- A entrada é `poc/motion.html`, carregada só pelo `npm run dev`.
  - O `vite.config` não lista essa entrada, então o build e o deploy não mudam.
- O código fica todo em `src/poc/motion/`.
- Os módulos CSS do Hero e do CircleTransition são **importados só para
  leitura**. Isso garante a mesma composição e as mesmas medidas. Nada do site
  foi editado.

**Padrões.**

- `useLayoutEffect` + `gsap.context()` / `gsap.matchMedia()`, com `revert()`
  no cleanup. Isso é compatível com o StrictMode, que monta duas vezes.
- O cursor usa `gsap.quickTo` (um tween reaproveitado por eixo). Não há
  listeners com `setState`.
- Os valores que dependem de medida usam funções com `invalidateOnRefresh`.
  Os estados iniciais ficam em timelines sem invalidate, para um refresh não
  apagá-los.
- O texto partido em letras mantém o texto inteiro em `visually-hidden` e as
  letras ficam `aria-hidden`.

**Responsivo (≤860px).**

- Não há profundidade de cursor e nenhum efeito depende de hover.
- A galeria vira **lista vertical** (sem scroll lateral) com máscara e zoom por
  card.
- O sol do contato e a folha curva continuam, porque são guiados pelo scroll,
  que funciona bem no toque.

**Movimento reduzido.**

- Vale tanto o do sistema quanto `?reduced=1`, que é o botão da barra da POC.
- Não há entrada, pin, nem sol: as seções aparecem inteiras.
- A galeria vira grade e o contato já vem vermelho.
