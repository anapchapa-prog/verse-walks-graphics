export function highlightQuote(text, highlight) {
  if (!highlight) return text;
  const index = text.toLowerCase().indexOf(highlight.toLowerCase());
  if (index < 0) return text;
  return (
    <>
      {text.slice(0, index)}
      <mark>{text.slice(index, index + highlight.length)}</mark>
      {text.slice(index + highlight.length)}
    </>
  );
}

export default function QuoteBlock({ quote, highlight }) {
  return (
    <blockquote className="quote">
      <p>{highlightQuote(quote.text, highlight)}</p>
      <footer>{quote.reference}</footer>
    </blockquote>
  );
}
