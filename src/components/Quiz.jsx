import { useState } from "react";

function Quiz({ questions = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState(null);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  function handleAnswerClick(index) {
    if (answered) return;

    setSelectedAnswerIndex(index);
    setAnswered(true);

    if (questions[currentIndex].options[index].correct) {
      setScore(score + 1);
    }
  }

  function handleNextQuestion() {
    if (isLastQuestion) {
      setCurrentIndex(0);
      setAnswered(false);
      setSelectedAnswerIndex(null);
      setScore(0);
    } else {
      setCurrentIndex(currentIndex + 1);
      setAnswered(false);
      setSelectedAnswerIndex(null);
    }
  }

  return (
    <div className="quiz-container">
      <div className="quiz-progress">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${((currentIndex + 1) / questions.length) * 100}%`,
            }}
          />
        </div>
        <p className="progress-text">
          Question {currentIndex + 1} of {questions.length}
        </p>
      </div>

      <div className="quiz-content">
        <h3 className="quiz-question">{currentQuestion.question}</h3>

        <div className="quiz-options">
          {currentQuestion.options.map((option, index) => (
            <button
              key={`option-${index}`}
              className={`quiz-option ${answered ? "disabled" : ""} ${
                selectedAnswerIndex === index
                  ? option.correct
                    ? "correct"
                    : "incorrect"
                  : ""
              }`}
              onClick={() => handleAnswerClick(index)}
              disabled={answered}
              type="button"
            >
              {option.text}
            </button>
          ))}
        </div>

        {answered && (
          <div className="quiz-feedback">
            <p className="feedback-label">
              {selectedAnswerIndex !== null &&
              questions[currentIndex].options[selectedAnswerIndex].correct
                ? "✓ Correct!"
                : "✗ Not quite"}
            </p>
            <p className="feedback-explanation">
              {currentQuestion.explanation}
            </p>

            <button
              className="quiz-next-button"
              onClick={handleNextQuestion}
              type="button"
            >
              {isLastQuestion ? "Start over" : "Next question"}
            </button>
          </div>
        )}
      </div>

      {answered && (
        <div className="quiz-score">
          <p>Score: {score}</p>
        </div>
      )}
    </div>
  );
}

export default Quiz;
