// Divide um texto em caracteres animáveis sem quebrar a leitura: o texto
// inteiro fica para leitores de tela e os pedaços ficam aria-hidden. Cada
// palavra é um bloco que não quebra, para a linha nunca partir uma palavra.

export function Chars({ text, className, charClass, wordClass = 'poc-word' }) {
  const words = text.split(' ');
  return (
    <>
      <span className="visually-hidden">{text}</span>
      <span className={className} aria-hidden="true">
        {words.map((word, w) => (
          <span key={w}>
            <span className={wordClass} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
              {Array.from(word).map((char, i) => (
                <span key={i} className={charClass} data-char="">
                  {char}
                </span>
              ))}
            </span>
            {w < words.length - 1 ? ' ' : null}
          </span>
        ))}
      </span>
    </>
  );
}
