function SavePhraseButton({ phrase, situationName, isFavorited, onAdd }) {
  return (
    <button
      className={`save-phrase-button ${isFavorited ? "saved" : ""}`}
      onClick={() => onAdd()}
      type="button"
      title={isFavorited ? "Saved to favorites" : "Save to favorites"}
    >
      {isFavorited ? "★" : "☆"}
    </button>
  );
}

export default SavePhraseButton;
