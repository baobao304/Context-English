function SituationCard({
  situation,
  onStartLearning,
  isActive = true,
  isCompleted = false,
}) {
  return (
    <article className="situation-card">
      <div className="card-topline">
        <p className="card-label">Situation</p>
        <span className="difficulty-pill">{situation.difficulty}</span>
        {isCompleted && <span className="completed-badge">✓ Completed</span>}
      </div>

      <h3>{situation.title}</h3>
      <p className="situation-description">{situation.description}</p>

      <button
        className="start-button"
        type="button"
        onClick={() => onStartLearning(situation)}
        disabled={!isActive}
      >
        {isActive ? "Start Learning" : "Coming Soon"}
      </button>
    </article>
  );
}

export default SituationCard;
