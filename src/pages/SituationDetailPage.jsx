import Dialogue from "../components/Dialogue";
import NativesSection from "../components/NativesSection";
import Quiz from "../components/Quiz";
import SavePhraseButton from "../components/SavePhraseButton";
import situations from "../data/situations";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import "../styles/pages/detail.css";

function SituationDetailPage({
  onBackToHome,
  onAddFavorite,
  isFavorited,
  onCompleteSituation,
  isCompleted,
}) {
  const navigate = useNavigate();
  const { situationId } = useParams();
  const detail = situations.find((situation) => situation.id === situationId); // Find the situation detail based on the ID from the URL

  if (!detail) {
    return <Navigate to="/" replace />;
  }

  // Extracting relevant data for the page
  const situationName = detail.title || "Situation";
  const phrases = (detail.usefulPhrases || []).map((text) => ({
    text,
    meaning: `A useful phrase for ${situationName.toLowerCase()}.`,
  }));
  const nativeComparisons = (detail.nativeExpressions || []).map((pair) => ({
    ...pair,
    explanation: `The natural version sounds shorter and more natural in everyday English.`,
  }));
  const dialogueLines = detail.dialogue || [];
  const quizQuestions = detail.miniQuiz || [];
  const completed = isCompleted ? isCompleted(situationId) : false;
  return (
    <section className="detail-page">
      <div className="detail-hero">
        <p className="eyebrow">Situation detail</p>
        <h1>{situationName}</h1>
        <p className="detail-summary">
          {detail.description ||
            "A short, realistic conversation for practicing English in context."}
        </p>

        <button
          className="back-button"
          type="button"
          onClick={() => {
            if (onBackToHome) {
              onBackToHome();
              return;
            }

            navigate("/");
          }}
        >
          Back to situations
        </button>

        <button
          className={`complete-button ${completed ? "completed" : ""}`}
          type="button"
          onClick={() =>
            onCompleteSituation && onCompleteSituation(situationId)
          }
          disabled={completed}
        >
          {completed ? "✓ Completed" : "Mark as completed"}
        </button>
      </div>

      <section className="detail-section" aria-labelledby="context-heading">
        <p className="section-label">Context</p>
        <h2 id="context-heading">Short context description</h2>
        <p>
          {detail.description ||
            "You are in a realistic situation. Keep your language clear and natural."}
        </p>
      </section>

      <section className="detail-section" aria-labelledby="dialogue-heading">
        <p className="section-label">Dialogue</p>
        <h2 id="dialogue-heading">Dialogue viewer</h2>

        <Dialogue lines={dialogueLines} />
      </section>

      <section className="detail-grid">
        <section className="detail-section" aria-labelledby="phrases-heading">
          <p className="section-label">Useful phrases</p>
          <h2 id="phrases-heading">Highlighted phrases</h2>

          <div className="phrase-cards">
            {phrases.map((phrase, index) => (
              <div key={`phrase-${index}`} className="phrase-card">
                <div className="phrase-content">
                  <p className="phrase-text">{phrase.text}</p>
                  <p className="phrase-meaning">{phrase.meaning}</p>
                </div>

                <SavePhraseButton
                  phrase={phrase.text}
                  situationName={situationName}
                  isFavorited={isFavorited(phrase.text, situationName)}
                  onAdd={() =>
                    onAddFavorite(phrase.text, phrase.meaning, situationName)
                  }
                />
              </div>
            ))}
          </div>
        </section>

        <section className="detail-section" aria-labelledby="natives-heading">
          <p className="section-label">Natural usage</p>
          <h2 id="natives-heading">How natives say it</h2>

          <NativesSection pairs={nativeComparisons} />
        </section>
      </section>

      <section className="detail-section" aria-labelledby="notes-heading">
        <p className="section-label">Learner notes</p>
        <h2 id="notes-heading">Tone, formality, and common mistakes</h2>

        <div className="notes-grid">
          {(
            detail.toneNotes || [
              {
                title: "Tone",
                content:
                  "Keep your language polite, calm, and appropriate for the situation.",
              },
            ]
          ).map((note, index) => (
            <article key={`note-${index}`} className="note-card">
              <h3>{note.title}</h3>
              <p>{note.content}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="detail-section" aria-labelledby="quiz-heading">
        <p className="section-label">Practice</p>
        <h2 id="quiz-heading">Quick quiz</h2>

        <Quiz questions={quizQuestions} />
      </section>
    </section>
  );
}

export default SituationDetailPage;
