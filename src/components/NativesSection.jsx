function ComparisonPair({ pair }) {
  return (
    <article className="comparison-pair">
      <div className="comparison-column comparison-textbook">
        <p className="comparison-label">Textbook</p>
        <p className="comparison-text">{pair.textbook}</p>
      </div>

      <div className="comparison-arrow">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          aria-hidden="true"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </div>

      <div className="comparison-column comparison-natural">
        <p className="comparison-label">Natural</p>
        <p className="comparison-text">{pair.natural}</p>
      </div>

      <div className="comparison-explanation">
        <p>{pair.explanation}</p>
      </div>
    </article>
  );
}

function NativesSection({ pairs }) {
  return (
    <div className="natives-section">
      {pairs.map((pair, index) => (
        <ComparisonPair key={`pair-${index}`} pair={pair} />
      ))}
    </div>
  );
}

export default NativesSection;
