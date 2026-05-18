function escapeRegExp(value) { // change to normal text
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightText(text, highlights) {
  if (!highlights.length) {
    return text;
  }

  const pattern = highlights
    .map((phrase) => escapeRegExp(phrase))
    .sort((left, right) => right.length - left.length)
    .join("|");

  if (!pattern) {
    return text;
  }

  const parts = text.split(new RegExp(`(${pattern})`, "gi"));

  return parts.map((part) => {
    const matchedPhrase = highlights.find(
      (phrase) => phrase.toLowerCase() === part.toLowerCase(),
    );

    if (matchedPhrase) {
      return (
        <mark className="dialogue-highlight" key={`${matchedPhrase}-${part}`}>
          {part}
        </mark>
      );
    }

    return part;
  });
}

function DialogueLine({ line }) {
  return (
    <article className={`dialogue-line dialogue-line--${line.alignment}`}>
      <span className="dialogue-speaker">{line.speaker}</span>
      <div className="dialogue-bubble">
        <p>{highlightText(line.text, line.highlights ?? [])}</p>
      </div>
    </article>
  );
}

function Dialogue({ lines }) {
  return (
    <div className="dialogue-viewer" role="list" aria-label="Conversation">
      {lines.map((line, index) => (
        <DialogueLine key={`${line.speaker}-${index}`} line={line} />
      ))}
    </div>
  );
}

export default Dialogue;
