import AnalyzeSection from "./AnalyzeSection.jsx";

export default function StudentPortal({ onBackHome, analyzeProps }) {
  return (
    <main className="student-portal">
      <header className="student-header">
        <div className="sidebar-brand">
          <span className="brand-mark">C</span>
          <span className="brand-name">
            Campus<span>Pulse</span>
          </span>
        </div>
        <button
          className="secondary-button"
          onClick={onBackHome}
          type="button"
        >
          <span aria-hidden="true">←</span>
          Back to Home
        </button>
      </header>

      <div className="student-content">
        <section className="student-welcome">
          <p className="landing-eyebrow">STUDENT PORTAL</p>
          <h1>Your feedback matters.</h1>
          <p>
            Tell us about your campus experience and get an instant AI-powered
            analysis of its sentiment and key aspects.
          </p>
        </section>
        <AnalyzeSection {...analyzeProps} />
      </div>

      <footer className="student-footer">
        Your feedback is kept in this browser session only.
      </footer>
    </main>
  );
}
