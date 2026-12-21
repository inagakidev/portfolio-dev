# Comparativo das direções

## Medições

Mesmo ambiente do diagnóstico: build local, Chromium headless sem GPU, uma execução de cada. Diferenças pequenas estão dentro da variação entre execuções; só as grandes devem pesar.

| Medida                                             | Site atual | A · Refino | B · Cinema | C · Híbrida |
| -------------------------------------------------- | ---------- | ---------- | ---------- | ----------- |
| Altura da página, desktop (em telas)               | 7,1        | 7,5        | 10,2       | 8,3         |
| Altura da página, celular (em telas)               | 8,1        | 8,6        | 9,8        | 9,0         |
| Projetos começam em, desktop (telas do topo)       | 3,7        | 3,7        | 3,9        | 2,2         |
| Projetos começam em, celular (telas do topo)       | 4,6        | 4,6        | 4,4        | 1,8         |
| Lighthouse mobile, desempenho                      | 50         | 54         | 55         | 55          |
| Bloqueio da thread (TBT), mobile                   | 970 ms     | 690 ms     | 1100 ms    | 860 ms      |
| Trabalho na thread, mobile                         | 8,7 s      | 7,1 s      | 10,9 s     | 9,2 s       |
| Elementos no DOM                                   | 970        | 963        | 1194       | 1087        |
| Quadros lentos no scroll, desktop                  | 0          | 0          | 0          | 0           |
| Quadros lentos no scroll, celular com CPU 4× lenta | 27%        | 11%        | 55%        | 6%          |
| Lighthouse, acessibilidade                         | 93         | 93         | 93         | 93          |

Leituras:

- **Desempenho de carregamento é igual nas quatro.** As notas de 50 a 55 vêm das fontes e da imagem do ensō, que nenhuma direção mexe. Isso se resolve com os itens D1 a D3 do diagnóstico.
- **A B é a única que piora o scroll no celular**, com o dobro de quadros lentos do site.
- **A C chega aos projetos em metade da rolagem** e foi a mais fluida no celular. A diferença entre site (27%) e A (11%) é maior do que eu esperava para uma troca só na seção de Projetos; parte dela pode ser variação da medição.
- **A nota de acessibilidade é a mesma** porque as falhas apontadas (contraste e link sem nome) são do site e passam para os três protótipos.

## Avaliação por critério

| Critério                 | A · Refinamento                                                       | B · Cinematográfica                                                        | C · Híbrida                                                                  |
| ------------------------ | --------------------------------------------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Identidade visual        | Preservada integralmente; nada muda no que já é reconhecível.         | Preservada e amplificada: o ensō e os pássaros ganham vida.                | Igual à B no Hero; o restante mantém o desenho do site.                      |
| Impacto visual           | O de hoje. A vitrine melhora Projetos, mas a entrada não muda.        | O maior. Há um momento forte em cada seção.                                | Alto na entrada e nas duas transições (folha e sol); calmo entre elas.       |
| Navegação                | Ordem atual. Projetos a 3,7 telas do topo.                            | Ordem atual, página 43% mais longa. Galeria presa exige rolar para passar. | Projetos a 2,2 telas. O capítulo passa a anunciar o que vem.                 |
| Usabilidade              | Duas frentes e três marcas visíveis sem clique.                       | Descrição e tecnologias só dentro do modal; frentes misturadas numa fila.  | Mesma vitrine da A.                                                          |
| Mobile                   | Hero volta a ter apresentação e status. Trilho de marcas por arraste. | A mais pesada: 55% de quadros lentos em CPU lenta.                         | Hero como na A. Projetos a 1,8 tela. 6% de quadros lentos.                   |
| Desempenho               | O mais leve em trabalho de thread (7,1 s).                            | O mais caro (10,9 s); anima `clip-path` e `border-radius` em tela cheia.   | Intermediário (9,2 s); só `transform` e `opacity` no scroll.                 |
| Acessibilidade           | Herda as falhas do site; corrige o nome da pasta.                     | Herda as mesmas; soma contraste baixo no parágrafo escrito pelo scroll.    | Herda as mesmas; corrige o nome da pasta e devolve o foco ao fechar o modal. |
| Manutenção               | Uma peça nova (vitrine).                                              | Sete componentes próprios, com código duplicado do site.                   | Vitrine e sol novos; Hero vindo da B; Sobre e Contato do site.               |
| Valorização dos projetos | Boa: tudo à vista, mas longe do topo.                                 | Imagens grandes, pouco contexto.                                           | A melhor: mesma vitrine, logo após a abertura.                               |

## Recomendação

**Direção C**, com dois ajustes vindos das outras.

**Por quê**

- É a única que encurta o caminho até o trabalho, que é o que recrutador e cliente procuram.
- Mantém o momento mais autoral que o projeto tem hoje, a entrada do Hero da POC.
- Entrega as transições narrativas sem o custo da B no celular.

**Preservar do site atual**

- Sobre e Contato como são, incluindo as pastas, a janela e o relógio de Tóquio.
- A tela de abertura curta.
- Os modais de marketing.

**Incorporar**

- Da B: entrada do Hero, disco com o título subindo junto, modal que nasce do card, recálculo das posições do scroll.
- Da A: apresentação e status no Hero do celular.
- Novo: vitrine de projetos, folha curva por `transform`, sol por `transform`.

**Descartar**

- Galeria horizontal presa.
- Sol em tela cheia com `clip-path` e Contato preso.
- Parágrafo palavra a palavra.
- Abas e pilha de cartas em Projetos.

**Priorizar na implementação**

1. Correções que valem para qualquer direção: preload do ensō, fontes próprias, contraste, nomes acessíveis, `robots.txt`, sitemap, título.
2. Hero e capítulo.
3. Vitrine de projetos com a nova ordem das seções.
4. Sol do Contato, com tom próprio para o tema escuro.
5. Casos dos projetos de desenvolvimento, quando houver conteúdo.

**Se você não quiser mudar a ordem das seções**, a alternativa é a A com o Hero da B. Ela mantém a narrativa atual e ganha a entrada, mas os projetos continuam a quase quatro telas do topo.

Esta recomendação não autoriza implementação. Nada foi alterado no site.
