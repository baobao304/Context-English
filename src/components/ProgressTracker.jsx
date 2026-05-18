function ProgressTracker({ completed, total }) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="progress-tracker">
      <div className="progress-header">
        <h3>Learning Progress</h3>
        <span className="progress-text">
          {completed} / {total} completed
        </span>
      </div>
      <div className="progress-bar-container">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
        <span className="progress-percentage">{percentage}%</span>
      </div>
    </div>
  );
}

export default ProgressTracker;
