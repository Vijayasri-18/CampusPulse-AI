import MoodBadge from "./MoodBadge.jsx";

export default function AnalyzeSection({
  feedback,
  setFeedback,
  analysis,
  error,
  isAnalyzing,
  onSubmit,
}) {
  return (
    <section
      className="content-section"
      id="analyze"
      aria-labelledby="analyze-title"
    >
      <div className="section-heading">
        <div>
          <p className="section-kicker">LISTEN AND UNDERSTAND</p>
          <h2 id="analyze-title">Analyze feedback</h2>
          <p className="section-description">
            Enter a student comment to see its predicted sentiment and key aspect.
          </p>
        </div>
      </div>

      <form className="panel analyze-panel" onSubmit={onSubmit}>
        <div className="analyze-panel-heading">
          <div className="analyze-title-mark" aria-hidden="true">✦</div>
          <div>
            <h3>What are students saying?</h3>
            <p>Your feedback is analyzed privately for this session.</p>
          </div>
        </div>
        <label className="field-label" htmlFor="feedback">
          Student feedback
        </label>
        <textarea
          id="feedback"
          name="feedback"
          className="feedback-input"
          value={feedback}
          onChange={(event) => setFeedback(event.target.value)}
          placeholder="For example: The workshop was useful, but the room was too warm."
          maxLength={2000}
          required
          rows={5}
        />
        <div className="form-bottom">
          <span className="character-count">{feedback.length}/2000 characters</span>
          <button
            type="submit"
            className="primary-button"
            disabled={isAnalyzing || !feedback.trim()}
          >
            {isAnalyzing ? (
              <>
                <span className="button-spinner" aria-hidden="true" />
                Analyzing
              </>
            ) : (
              <>
                Analyze feedback
                <span aria-hidden="true">→</span>
              </>
            )}
          </button>
        </div>
      </form>

      {error && (
        <div className="error-banner" role="alert">
          <span className="error-mark" aria-hidden="true">!</span>
          <div>
            <strong>Analysis unavailable</strong>
            <p>{error}</p>
          </div>
        </div>
      )}

      {analysis && (
        <article className="panel analysis-result" aria-live="polite">
          <div className="result-heading">
            <div>
              <p className="section-kicker">ANALYSIS COMPLETE</p>
              <h3>Feedback insight</h3>
            </div>
            <MoodBadge mood={analysis.mood} />
          </div>
          <div className="result-details-grid">
            <div className="result-detail">
              <span className="result-detail-label">IDENTIFIED ASPECT</span>
              <strong>{analysis.aspect}</strong>
            </div>
            <div className="result-detail">
              <span className="result-detail-label">MAIN INSIGHT</span>
              <p>{analysis.insight}</p>
            </div>
          </div>
        </article>
      )}
    </section>
  );
}
