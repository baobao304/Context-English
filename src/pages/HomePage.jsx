import { HeroVisual } from "../components/HeroVisual";
import SituationCard from "../components/SituationCard";
import ProgressTracker from "../components/ProgressTracker";
import situations from "../data/situations";
import "../styles/pages/home.css";

function HomePage({
  onStartLearning,
  completed,
  isCompleted,
  difficultyFilter,
  onDifficultyFilterChange,
}) {
  const difficultyOptions = [
    "All",
    ...new Set(situations.map((situation) => situation.difficulty)),
  ];

  const filteredSituations =
    difficultyFilter === "All"
      ? situations
      : situations.filter(
          (situation) => situation.difficulty === difficultyFilter,
        );

  return (
    <section className="home-page">
      <div className="hero-panel">
        <div className="hero-content">
          <p className="eyebrow">Context English</p>
          <h1>
            Learn English through <br />
            real-life situations.
          </h1>
          <p className="hero-copy">
            Build practical English for the moments that matter most, from
            coffee shops and airports to meetings and messages.
          </p>
          <p className="hero-note">
            Short lessons, realistic contexts, and simple practice that feels
            useful right away.
          </p>
        </div>

        <HeroVisual />
      </div>

      <section className="intro-panel" aria-labelledby="what-it-does">
        <div>
          <p className="section-label">What this app does</p>
          <h2 id="what-it-does">
            Practice the words and responses people actually use.
          </h2>
        </div>
        <p>
          Context English focuses on everyday scenarios instead of grammar
          lists, helping learners understand how English sounds in real
          conversations.
        </p>
      </section>

      <section
        className="situations-section"
        aria-labelledby="situations-heading"
      >
        <div className="situations-toolbar">
          <div className="section-heading">
            <p className="section-label">Start here</p>
            <h2 id="situations-heading">Choose a situation to explore</h2>
          </div>

          <label className="difficulty-filter" htmlFor="difficulty-filter">
            <span>Filter by difficulty</span>
            <select
              id="difficulty-filter"
              value={difficultyFilter}
              onChange={(event) => onDifficultyFilterChange(event.target.value)}
            >
              {difficultyOptions.map((difficulty) => (
                <option key={difficulty} value={difficulty}>
                  {difficulty}
                </option>
              ))}
            </select>
          </label>
        </div>

        <ProgressTracker
          completed={completed.length}
          total={situations.length}
        />

        <div className="content-grid" id="situation">
          {filteredSituations.length > 0 ? (
            filteredSituations.map((situation) => (
              <SituationCard
                key={situation.id}
                situation={situation}
                onStartLearning={onStartLearning}
                isCompleted={isCompleted && isCompleted(situation.id)}
              />
            ))
          ) : (
            <p className="empty-filter-state">
              No situations match this difficulty level.
            </p>
          )}
        </div>
      </section>
    </section>
  );
}

export default HomePage;
