export default function AboutModelSection() {
  return (
    <section
      className="content-section"
      id="about-model"
      aria-labelledby="about-title"
    >
      <div className="section-heading">
        <div>
          <p className="section-kicker">BEHIND THE PREDICTION</p>
          <h2 id="about-title">About the model</h2>
          <p className="section-description">
            A simple look at how CampusPulse reads student feedback.
          </p>
        </div>
      </div>

      <div className="model-grid">
        <article className="panel model-explanation">
          <div className="model-step">
            <span className="model-step-number">01</span>
            <div>
              <h3>TF-IDF turns words into signals</h3>
              <p>
                The text is split into words and short phrases. TF-IDF gives
                more weight to terms that help distinguish one comment from
                others, turning each sentence into numbers the model can use.
              </p>
            </div>
          </div>
          <div className="model-divider" />
          <div className="model-step">
            <span className="model-step-number">02</span>
            <div>
              <h3>Logistic Regression predicts a mood</h3>
              <p>
                A classifier learns patterns from labeled examples and uses
                them to choose Positive, Neutral, or Negative for new feedback.
                Aspect identification is a separate step and does not change
                the sentiment prediction.
              </p>
            </div>
          </div>
        </article>

        <article className="panel model-evaluation">
          <p className="section-kicker">HELD-OUT EVALUATION</p>
          <div className="accuracy-value">55.1<span>%</span></div>
          <p className="accuracy-caption">Test accuracy</p>
          <div
            className="accuracy-track"
            role="img"
            aria-label="Held-out test accuracy: 55.1 percent"
          >
            <span />
          </div>
          <p className="evaluation-detail">
            Measured on a stratified test split of 49 examples from a
            195-example dataset.
          </p>
          <div className="limitation-note">
            <span className="limitation-icon" aria-hidden="true">i</span>
            <p>
              This is a small dataset, so predictions can be wrong and may not
              represent every student’s experience. Treat results as guidance,
              not a definitive judgment.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
