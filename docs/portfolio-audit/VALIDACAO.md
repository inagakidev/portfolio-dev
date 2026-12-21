# Validação — Fases 1 e 2

## O que foi executado

| Verificação                             | Resultado                                                                                  |
| --------------------------------------- | ------------------------------------------------------------------------------------------ |
| `npm run lint` (oxlint)                 | Sem erros.                                                                                 |
| `npm run format:check` (Prettier)       | Todos os arquivos formatados.                                                              |
| `npm test` (Vitest)                     | 66 testes passam.                                                                          |
| `npm run build`                         | Conclui sem erros. O `dist` não contém nenhum protótipo.                                   |
| `BUILD_POC=1 npm run build`             | Gera `poc/direcao-a.html`, `poc/motion.html` e `poc/direcao-c.html`, como nos previews.    |
| Erros de console nos protótipos         | Nenhum, em 1440 e 390 px, rolando a página inteira (fora a API do GitHub, bloqueada aqui). |
| Modais na C                             | Abrem pelo card de desenvolvimento e pelo de marca, em desktop e celular; Esc fecha.       |
| Foco ao fechar o modal                  | Volta para o card que abriu, na B e na C. Antes da correção ia para o `body`.              |
| Links do índice (`#projects-marketing`) | Levam ao grupo certo na C.                                                                 |
| Movimento reduzido na C (`?reduced=1`)  | Página estática, sem folha, cortina nem sol.                                               |
| Tema escuro na C                        | Renderiza sem quebra. O sol fica pouco visível (ver riscos da direção C).                  |

## O que não foi verificado

- Os protótipos no preview da Vercel: a rede desta sessão não abre o domínio.
- Leitor de tela real.
- Aparelhos físicos. As medições de celular são emulação com CPU 4× mais lenta e sem GPU.
- Os idiomas inglês e japonês nos protótipos A e C foram conferidos só quanto a erros, não quanto a quebras de texto.
- 768 px nos protótipos.

## Alterações no repositório

Tudo está em `docs/portfolio-audit/`, `poc/` e `src/poc/`. Fora dessas pastas, só `vite.config.js` mudou, para incluir as duas páginas novas nos builds de preview.

Nenhum componente, estilo ou dado do site foi alterado.

Dentro da POC existente (`src/poc/motion/`):

- `AboutPoc` ganhou duas opções (`sheet`, `scrubText`) para ser usado na C sem a folha e sem o parágrafo escrito pelo scroll. O comportamento na B é o mesmo.
- `WorkDialog` passou a devolver o foco a quem abriu o modal; `SelectedWork` informa quem foi.
- A barra de controles foi trocada por uma que alterna entre as direções.
