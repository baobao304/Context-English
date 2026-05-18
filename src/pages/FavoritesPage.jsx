import "../styles/pages/favorites.css";

function FavoritesPage({ favorites, onRemove, onBackToHome }) {
  return (
    <section className="favorites-page">
      <div className="favorites-hero">
        <p className="eyebrow">Your collection</p>
        <h1>Saved phrases</h1>
        <p className="favorites-summary">
          Useful phrases you've bookmarked from different situations.
        </p>

        <button className="back-button" type="button" onClick={onBackToHome}>
          Back to home
        </button>
      </div>

      {favorites.length === 0 ? (
        <section className="favorites-empty">
          <p className="empty-icon">☆</p>
          <h2>No saved phrases yet</h2>
          <p>
            Explore a situation and click the star icon next to useful phrases
            to save them here.
          </p>
        </section>
      ) : (
        <section className="favorites-list">
          {favorites.map((fav) => (
            <article key={fav.id} className="favorite-item">
              <div className="favorite-content">
                <p className="favorite-situation">{fav.situationName}</p>
                <p className="favorite-phrase">{fav.phrase}</p>
                <p className="favorite-meaning">{fav.meaning}</p>
              </div>

              <button
                className="remove-favorite-button"
                onClick={() => onRemove(fav.id)}
                type="button"
                title="Remove from favorites"
              >
                ✕
              </button>
            </article>
          ))}
        </section>
      )}
    </section>
  );
}

export default FavoritesPage;
