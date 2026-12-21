# Direções visuais — Fase 2

Três protótipos navegáveis, isolados do site. Todos usam a identidade atual (ensō, sakura, pássaros, retrato, papel/tinta/vermelho, serifa com sobrenome em itálico vermelho, kana, pílulas) e os mesmos dados e textos do site.

| Direção             | Página                | Prints                                             |
| ------------------- | --------------------- | -------------------------------------------------- |
| A · Refinamento     | `/poc/direcao-a.html` | `direcoes/a-desktop.png`, `direcoes/a-celular.png` |
| B · Cinematográfica | `/poc/motion.html`    | `direcoes/b-desktop.png`, `direcoes/b-celular.png` |
| C · Híbrida         | `/poc/direcao-c.html` | `direcoes/c-desktop.png`, `direcoes/c-celular.png` |

Uma barra no rodapé de cada protótipo troca entre A, B, C e o site atual. `?reduced=1` força movimento reduzido e `?bar=0` esconde a barra.

Para abrir localmente: `npm run dev` e acessar as páginas acima. Elas também entram nos previews da Vercel desta branch; a produção não as inclui.

Os vídeos (um de desktop e um de celular por direção, cerca de 1 minuto cada) foram entregues na conversa e não estão no repositório, por somarem 42 MB.

## Peça nova, usada em A e C: a vitrine de projetos

O diagnóstico apontou que as marcas de marketing ficam escondidas numa pilha de cartas (U8) e que os projetos demoram a chegar (U2). A vitrine (`src/poc/direcoes/WorkShowcase.jsx`) substitui as abas:

- **As duas frentes aparecem de uma vez**, cada uma com rótulo, kana e contagem.
- **Desenvolvimento:** blocos largos alternados, com a tela do projeto de um lado e número, título, categoria, descrição, tecnologias e "Ver ao vivo" do outro. Nada fica atrás de um clique.
- **Marketing:** as três marcas lado a lado, com nome e papel visíveis. No celular viram um trilho de arrastar com a próxima marca aparecendo na borda.
- **Todo card abre o modal do site**, que nasce do card clicado e devolve o foco a ele ao fechar.
- **Movimento:** a tela do projeto abre por uma cortina vermelha e desliza devagar dentro da moldura; as marcas chegam em leque e assentam. Só `transform` e `opacity`.

## A · Refinamento autoral

**Conceito.** O site como está, corrigido onde o diagnóstico encontrou atrito. Nenhuma mudança de narrativa.

**Problemas que resolve.** U2 em parte (o capítulo deixa de prometer projetos), U3, U8, M1, A1.

**Mudanças por seção**

- **Abertura, Hero, Sobre e Contato:** componentes originais, sem alteração de movimento.
- **Hero no celular:** volta a mostrar a apresentação (até três linhas, em telas a partir de 780 px de altura) e o status "Disponível para trabalho".
- **Capítulo vermelho:** passa a se chamar "O portfólio em capítulos" e assume o papel de índice. A pasta ganha o nome acessível que faltava.
- **Projetos:** a vitrine no lugar das abas.
- **Robustez:** as posições do scroll são recalculadas quando as fontes chegam e quando a altura da página muda.

**Desktop e celular.** Mesma experiência de hoje até o Sobre. A diferença aparece em Projetos.

**Impacto técnico.** O menor dos três. Troca um componente e acrescenta regras pontuais.

**Riscos e limites.** Os projetos continuam a 3,7 telas do topo (4,6 no celular). O trecho vermelho vazio entre o Hero e o capítulo continua. O impacto visual da entrada não muda.

**Para recrutadores e clientes.** Encontram os dois projetos e as três marcas sem precisar descobrir abas nem pilhas. A primeira impressão é a mesma de hoje.

## B · Experiência cinematográfica

**Conceito.** A POC de motion como foi construída: a página inteira é uma sequência de cenas ligadas pelo scroll.

**Problemas que resolve.** U1, M1, M2, M5.

**Mudanças por seção**

- **Hero:** o pincel desenha o ensō, o retrato abre em círculo, o nome entra letra a letra; pássaros planam, pétalas balançam e o mouse dá profundidade. No scroll o disco cresce e o título do capítulo sobe com ele.
- **Sobre:** sobe por cima do capítulo como uma folha de borda curva; o parágrafo se escreve palavra a palavra.
- **Projetos:** galeria horizontal fixada, com zoom de abertura e contador; os cinco trabalhos numa fila só.
- **Contato:** um sol vermelho nasce e cobre a tela.

**Desktop.** É onde ela brilha: fluida, com momentos de impacto em toda seção.

**Celular.** A galeria vira lista vertical. É a mais pesada das três em aparelho lento (ver o comparativo).

**Impacto técnico.** O maior. Anima `clip-path` e `border-radius` em áreas de tela cheia e acrescenta cerca de 220 elementos ao DOM.

**Riscos e limites.** A página fica 43% mais longa. Os projetos continuam longe do topo. A galeria esconde descrição e tecnologias atrás do modal e mistura desenvolvimento e marketing. O parágrafo palavra a palavra reprova em contraste enquanto não é preenchido.

**Para recrutadores e clientes.** Quem tem tempo e um bom computador vê a demonstração mais forte de motion. Quem está com pressa ou no celular rola muito antes de chegar a um projeto.

## C · Experiência híbrida

**Conceito.** A entrada autoral da B, com a página reorganizada para que o capítulo "Projetos selecionados" abra de fato os projetos. Ordem: Hero → Projetos → Sobre → Contato.

**Problemas que resolve.** U1, U2, U3, U8, M1, M2, M5, A1, e o custo de pintura da B.

**Mudanças por seção**

- **Hero:** o da B, com a entrada completa e o disco. No celular, apresentação e status como na A.
- **Capítulo vermelho:** mantém o título "Projetos selecionados", que agora é verdadeiro.
- **Projetos:** a vitrine sobe por cima do capítulo como uma folha de borda curva. A curva é uma elipse que achata com `scaleY`, em vez de animar o `border-radius` da folha inteira.
- **Sobre:** o do site, com o título entrando por máscara. Sem o parágrafo palavra a palavra.
- **Contato:** um sol nasce numa faixa de papel antes da seção e cresce até virar o fundo vermelho do Contato. É um disco em `transform: scale`, sem `clip-path`. O Contato chega logo depois, sem ficar preso.

**Desktop.** Entrada e transição do Hero iguais às da B; depois a página volta a rolar normalmente, com revelações curtas.

**Celular.** Projetos a 1,8 tela do topo. Foi a mais fluida das quatro versões na medição com CPU lenta.

**Impacto técnico.** Intermediário. Reaproveita o Hero da B, o Sobre e o Contato do site e a vitrine.

**Riscos e limites**

- **Mudança de ordem.** O Sobre passa a vir depois dos projetos. É a decisão mais importante desta direção e é sua.
- **Numeração das seções.** No protótipo os projetos ainda aparecem como "02" e o Sobre como "01", porque a numeração vem de `data/sections.js`. Na implementação a ordem seria corrigida.
- **Modal dos projetos de desenvolvimento.** Na vitrine a descrição já está na página, então o modal repete o conteúdo em tamanho maior. Ele só passa a valer a pena se cada projeto ganhar um caso (achado U4).
- **Tema escuro.** O sol tem a mesma cor do Contato, que no escuro é quase preta; o efeito fica discreto. Precisa de um tom próprio.
- **Navbar no fim da página.** O cabeçalho do Contato passa por baixo da navbar, como já acontece no site.

**Para recrutadores e clientes.** Veem a entrada mais forte e, na rolagem seguinte, o trabalho. Quem quiser conhecer a pessoa continua para o Sobre.

## O que nenhuma das três resolve

São itens do diagnóstico que não dependem da direção: carregamento (D1 a D5), contraste e nomes acessíveis (A3, A4), menu como diálogo (A5), SEO (S1 a S6) e o conteúdo dos projetos (U4, U5).
