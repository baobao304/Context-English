import NavigationBar from "./components/NavigationBar";
import HomePage from "./pages/HomePage";
import SituationDetailPage from "./pages/SituationDetailPage";
import FavoritesPage from "./pages/FavoritesPage";
import { useState, useEffect } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";

function App() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("contextEnglishFavorites");
    return saved ? JSON.parse(saved) : [];
  });

  const [completed, setCompleted] = useState(() => {
    const saved = localStorage.getItem("contextEnglishCompleted");
    return saved ? JSON.parse(saved) : [];
  });

  const [difficultyFilter, setDifficultyFilter] = useState("All");

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem("contextEnglishDarkMode");
    return saved ? JSON.parse(saved) : false;
  });

  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem("contextEnglishFavorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("contextEnglishCompleted", JSON.stringify(completed));
  }, [completed]);

  useEffect(() => {
    localStorage.setItem("contextEnglishDarkMode", JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  function addFavorite(phrase, meaning, situationName) {
    const id = `${situationName}-${phrase}`.replace(/\s+/g, "-");
    if (!favorites.find((fav) => fav.id === id)) {
      // check for duplicates
      setFavorites([
        ...favorites,
        { id, phrase, meaning, situationName, addedAt: new Date().getTime() },
      ]);
    }
  }

  function removeFavorite(id) {
    setFavorites(favorites.filter((fav) => fav.id !== id)); // filter out the favorite with the matching id
  }

  function isFavorited(phrase, situationName) {
    const id = `${situationName}-${phrase}`.replace(/\s+/g, "-");
    return favorites.some((fav) => fav.id === id); // check if the favorite exists
  }

  function completeSituation(situationId) {
    if (!completed.includes(situationId)) {
      setCompleted([...completed, situationId]);
    }
  }

  function isCompleted(situationId) {
    return completed.includes(situationId);
  }

  function getProgressPercentage() {
    // This will be calculated based on total situations
    // For now, we'll update this once we know the total count
    return completed.length;
  }

  function goHome() {
    navigate("/");
  }

  function goFavorites() {
    navigate("/favorites");
  }

  function startLearning(situation) {
    navigate(`/situations/${situation.id}`);
  }

  return (
    <div className={`app-shell ${isDarkMode ? "dark-mode" : ""}`}>
      <NavigationBar
        onNavigateFavorites={goFavorites}
        onNavigateHome={goHome}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      />
      <main className="app-main">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onStartLearning={startLearning}
                completed={completed}
                isCompleted={isCompleted}
                difficultyFilter={difficultyFilter}
                onDifficultyFilterChange={setDifficultyFilter}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <FavoritesPage
                favorites={favorites}
                onRemove={removeFavorite}
                onBackToHome={goHome}
              />
            }
          />
          <Route
            path="/situations/:situationId"
            element={
              <SituationDetailPage
                onAddFavorite={addFavorite}
                isFavorited={isFavorited}
                onBackToHome={goHome}
                onCompleteSituation={completeSituation}
                isCompleted={isCompleted}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
