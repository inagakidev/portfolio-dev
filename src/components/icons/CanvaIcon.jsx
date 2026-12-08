// O react-icons não traz o logo do Canva: um monograma simples no mesmo
// estilo dos outros ícones (cor herdada via currentColor).
export default function CanvaIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" {...props}>
      <path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm1.1 6.2c1.6 0 2.9.8 2.9 2 0 .7-.5 1.2-1.1 1.2-.5 0-.8-.3-.8-.8 0-.5.3-.9.3-1.2 0-.4-.5-.7-1.3-.7-1.9 0-4.3 2.6-4.3 6.1 0 2 1 3.2 2.6 3.2 1.4 0 2.6-.9 3.6-2.3.1-.2.3-.2.4 0 .1.1.1.3 0 .5-.9 1.7-2.6 3.1-4.6 3.1-2.5 0-4-1.8-4-4.4 0-3.9 3.2-6.7 6.3-6.7Z" />
    </svg>
  );
}
