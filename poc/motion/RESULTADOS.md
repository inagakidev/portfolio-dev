# POC Motion: resultados

Direção, auditoria e referências estão em [DIRECAO.md](./DIRECAO.md).

## Como testar

```bash
npm run dev
```

Abra **http://localhost:5173/poc/motion.html**.

- A barra no rodapé da página tem três botões:
  - **Rever entrada**
  - **Movimento reduzido** (liga e desliga `?reduced=1`)
  - **Ver original**, que abre o site atual para comparar
- O tema escuro e os idiomas usam os mesmos controles da navbar do site.
- Para ver a versão de celular, use o DevTools em ≤860px.

> A página não entra no `npm run build`: a POC nunca chega ao deploy.

## O que foi feito

### A. Hero cinematográfico (prioridade)

| Momento         | O que acontece                                                                                                                                                                                | Por quê                                                                                                                  |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 0–2.0s          | **O ensō é pintado.** Uma máscara cônica gira a partir do topo do anel, no sentido do traço, com borda macia de 40°. Os galhos da esquerda são a última parte alcançada e "florescem" no fim. | Substitui o fade da cena. O anel é a assinatura do site; ele aparecer como um traço é o gesto mais justificado possível. |
| 0.55s           | **A foto abre num círculo** de dentro do anel (clip-path circle 0→78%) e assenta de 1.14 para 1. A cabeça, que sai do anel, é a última a aparecer.                                            | O retrato "atravessa" o ensō, a mesma ideia da composição atual.                                                         |
| 0.45s / 0.72s   | **"Amanda" sobe letra a letra** pela máscara da linha (stagger .035). Depois vem **"Inagaki"**, com um leve skew que se desfaz, como assinatura.                                              | Dois tempos dão hierarquia ao nome e sobrenome, coisa que o original não fazia (as duas linhas subiam juntas).           |
| 1.25s em diante | Kana um a um, depois texto, depois botões (hanko: back.out). Por fim o status, o texto vertical caindo caractere a caractere e a dica de scroll.                                              | Hierarquia clara: ninguém entra junto com o nome.                                                                        |
| contínuo        | **Vento:**<br>• Os três pássaros planam (±6px, ±3°) e batem as asas em rajadas curtas e raras, cada um no seu tempo.<br>• Quatro pétalas soltas balançam.                                     | Dá vida à ilustração sem editar o asset. As peças são recortes da própria imagem, então o traço é o original.            |
| mouse           | **Profundidade em três camadas:**<br>• cena: −9px;<br>• foto dentro do anel: +12px, em sentido oposto, para o anel parecer uma janela;<br>• pássaros: −20px.                                  | Profundidade real em vez de deslocar tudo junto. O texto fica parado.                                                    |
| scroll          | O nome **sai pela mesma máscara** por onde entrou, os blocos sobem e o disco cresce como no original. O título do capítulo **sobe letra a letra**.                                            | Coerência: entra e sai pelo mesmo caminho.                                                                               |

### B. Trabalhos selecionados (galeria)

**Desktop:**

1. **Abertura.** A galeria sobe por cima do capítulo vermelho como uma folha
   de papel com a borda de cima curva, que se aplaina ao chegar ao topo.
   - O primeiro projeto vem **em tela cheia** e **recua até o lugar dele** na
     fila. O título "Projetos selecionados" e o contador chegam no fim desse
     recuo.
2. **Trilho horizontal preso.** O scroll vertical move a fila.
   - Os próximos cards abrem por uma **janela que cresce do centro**
     (clip-path inset).
   - A imagem anda ±2.5% mais devagar que o trilho.
   - A legenda sobe quando o card passa de 70% da tela.
3. **Contador mecânico** "01 / 05": o número rola com um leve excesso, e uma
   barra vermelha mostra o progresso.
4. **Hover** (só com mouse):
   - a imagem cresce 3.5%;
   - um botão vermelho com seta "carimba" (escala com excesso e gira);
   - um sublinhado vermelho corre sob o nome.

**Conteúdo.** Os 2 projetos de dev (Mr Beagles e Sixt) e as 3 marcas de
marketing (He4rt Conf, Pub e Ink), cada uma com a primeira peça sobre a cor da
marca.

**Celular.** Lista vertical, sem trilho e sem scroll lateral. Cada card abre
pela janela (inset 10%→0) e a imagem desce de 1.16 para 1 no scroll.

### C. Transições entre seções

- **Vermelho → papel.** É a folha curva da galeria descrita em B.
- **A frase se escreve.** O texto do About sai de 22% para 100% de tinta,
  palavra por palavra, com o scroll. "design" e "código" terminam em vermelho
  itálico.
  - A frase é legível desde o início; o scroll só a "escreve".
  - O título entra por máscara de linha e o leque (sensu) gira até abrir junto
    com a leitura.
- **Papel → vermelho: o sol nasce.** Um disco vermelho pequeno sobe do pé da
  tela até logo abaixo do título do contato e depois cresce até virar a seção.
  - São duas camadas iguais: tinta no papel embaixo e branco no vermelho em
    cima, recortado pelo círculo. **Onde o sol passa, o título já troca de
    cor.**
  - No fim entram o texto, o e-mail e as redes.
  - No escuro, o sol usa o vinho do disco do capítulo (`--g-red`), seguindo a
    regra de não pintar áreas grandes de vermelho no tema escuro.

## Arquivos

| Arquivo                                       | Papel                                                                     |
| --------------------------------------------- | ------------------------------------------------------------------------- |
| `poc/motion.html`                             | entrada isolada (fontes e script de tema iguais ao `index.html`)          |
| `src/poc/motion/main.jsx`                     | bootstrap: CSS global + i18n do site                                      |
| `src/poc/motion/MotionPoc.jsx`                | sequência das seções; refresh após fontes e `load`                        |
| `src/poc/motion/HeroCine.jsx/.module.css`     | experimento A                                                             |
| `src/poc/motion/SelectedWork.jsx/.module.css` | experimento B                                                             |
| `src/poc/motion/Statement.jsx/.module.css`    | C: frase que se escreve                                                   |
| `src/poc/motion/ContactRise.jsx/.module.css`  | C: o sol do contato                                                       |
| `src/poc/motion/enso.js`                      | caixas medidas dos pássaros e pétalas e a máscara com furos               |
| `src/poc/motion/tokens.js`                    | curvas, durações, staggers e profundidade                                 |
| `src/poc/motion/split.jsx`, `words.js`        | divisão acessível em letras e palavras                                    |
| `src/poc/motion/env.js`                       | movimento reduzido (sistema ou `?reduced=1`), ponteiro fino e breakpoints |
| `src/poc/motion/Toolbar.jsx/.module.css`      | barra da POC                                                              |

**Componentes do site usados como estão:** `Navbar`, `FallingPetals`,
`RevealFolder` e `ResponsiveImage`, além dos dados (`profile`, `projects`,
`marketing`, `images`) e do i18n.

## Decisões técnicas

- **Nenhuma dependência nova.** Tudo é GSAP 3 + ScrollTrigger, que já estavam
  instalados, mais CSS.
- **Limpeza.** Todo efeito vive em `gsap.context` ou `gsap.matchMedia` e é
  revertido no unmount (StrictMode ok). A profundidade do cursor usa
  `quickTo`, sem re-render.
- **Medidas sem transform.** O zoom de abertura mede por `offset*`, não por
  `getBoundingClientRect`. Assim um refresh no meio da cena não lê a imagem já
  ampliada.
- **Refresh sem perder estado.** Estados iniciais de texto ficam em timelines
  sem `invalidateOnRefresh`. Sem isso, um refresh do ScrollTrigger mostrava o
  título antes da hora.
- **Máscaras só na base.** O título do capítulo usa uma máscara que corta só
  embaixo (`clip-path: inset(-1em -2em 0 -1em)`), para não cortar a lateral do
  itálico.
  - As letras são agrupadas por palavra com `nowrap`, porque letras soltas em
    inline-block deixavam a linha quebrar no meio da palavra
    ("SELECIONADO / S.").
- **Peças da ilustração.** Cada pássaro e pétala é uma janela com a imagem
  inteira posicionada dentro. A base leva uma máscara com
  `mask-composite: exclude` que fura os mesmos retângulos.

## Comparação com o original

|                     | Original                             | POC                                                       |
| ------------------- | ------------------------------------ | --------------------------------------------------------- |
| **Entrada da cena** | fade + scale .985 de tudo junto      | o ensō pintado em giro e depois a foto abrindo em círculo |
| **Nome**            | duas linhas sobem juntas             | letra a letra, sobrenome depois                           |
| **Ilustração**      | estática (mais pétalas CSS por cima) | pássaros e pétalas do próprio desenho em movimento        |
| **Mouse**           | cena e foto em `translate`           | três camadas com profundidades diferentes; o texto parado |
| **Saída do hero**   | fade dos blocos                      | o nome sai pela máscara                                   |
| **Projetos**        | abas, grade e pastas                 | folha que sobe, zoom-out e trilho preso                   |
| **Contato**         | entra por scroll normal              | o sol nasce e o título troca de cor onde ele passa        |

**Identidade.**

- O que se manteve:
  - paleta, tipografia, composição e assets;
  - o círculo como linguagem;
  - as regras do tema escuro.
- O que mudou: só o movimento.

**Celular.** Hierarquia igual. Nada depende de cursor e não há scroll lateral.

## Melhorias e próximos passos (se for aprovada)

1. **Exportar pássaros e pétalas como imagens pequenas separadas.**
   - Hoje cada peça é uma cópia da imagem inteira recortada, o que funciona
     mas usa mais memória de GPU.
   - Com assets próprios, o furo na base também deixa de ser necessário.
2. **Levar ao site por partes, nesta ordem:**
   1. entrada do hero (A);
   2. o sol do contato (C);
   3. a frase que se escreve (C);
   4. a galeria (B).

   B é a maior mudança de estrutura: substituiria as abas e pastas da seção
   Projetos. Vale decidir antes se o marketing continua em pastas.

3. **Galeria:** o clique poderia expandir o card até a tela cheia (o caminho
   inverso da abertura) antes de abrir o Dialog do projeto.
4. **Entrada:** se a abertura do site (`portfolio.introShown`) continuar, a
   timeline espera o evento `INTRO_REVEAL_EVENT`, como o original já faz.
5. **Medir no aparelho real:** um Android médio, com a entrada e o pin da
   galeria.
