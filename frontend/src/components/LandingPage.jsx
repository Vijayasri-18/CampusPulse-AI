function Brand() {
  return (
    <div className="portal-brand">
      <span className="brand-mark" aria-hidden="true">C</span>
      <span className="brand-name">
        Campus<span>Pulse</span>
      </span>
    </div>
  );
}

function PortalIcon({ type }) {
  return (
    <svg
      className="portal-icon"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === "student" ? (
        <>
          <path d="M5 8.5A3.5 3.5 0 0 1 8.5 5h15A3.5 3.5 0 0 1 27 8.5v9a3.5 3.5 0 0 1-3.5 3.5H15l-6.5 5v-5A3.5 3.5 0 0 1 5 17.5v-9Z" />
          <path d="M11 11h10M11 15h7" />
        </>
      ) : (
        <>
          <rect x="5" y="5" width="22" height="22" rx="4" />
          <path d="M10 21v-5M16 21V10M22 21v-8" />
        </>
      )}
    </svg>
  );
}

export default function LandingPage({ onOpenStudent, onOpenAdmin }) {
  return (
    <main className="landing-page">
      <header className="landing-header">
        <Brand />
        <div className="landing-header-note">
          <span className="session-dot" aria-hidden="true" />
          AI-powered campus insights
        </div>
      </header>

      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="landing-copy">
          <p className="landing-eyebrow">STUDENT VOICE PLATFORM</p>
          <h1 id="landing-title">Your Voice.<br /><span>Better Campus.</span></h1>
          <p className="landing-description">
            Share what campus life is really like. CampusPulse uses AI to
            understand feedback and help turn student perspectives into
            meaningful campus insights.
          </p>
          <div className="landing-proof">
            <span className="proof-icon" aria-hidden="true">✦</span>
            Thoughtful feedback. Clearer understanding.
          </div>
        </div>

        <div className="landing-art" aria-hidden="true">
          <div className="art-orbit art-orbit-outer" />
          <div className="art-orbit art-orbit-inner" />
          <div className="art-center">
            <span className="art-pulse">C</span>
            <span className="art-ring art-ring-one" />
            <span className="art-ring art-ring-two" />
          </div>
          <span className="art-spark art-spark-one">✦</span>
          <span className="art-spark art-spark-two">✦</span>
          <span className="art-dot art-dot-one" />
          <span className="art-dot art-dot-two" />
          <span className="art-dot art-dot-three" />
          <div className="art-caption">
            <span className="session-dot" />
            Every perspective matters
          </div>
        </div>
      </section>

      <section className="portal-section" aria-labelledby="portal-title">
        <div className="portal-section-heading">
          <div>
            <p className="landing-eyebrow">GET STARTED</p>
            <h2 id="portal-title">Choose your portal</h2>
          </div>
          <p>Pick the experience that fits what you need today.</p>
        </div>

        <div className="portal-grid">
          <article className="portal-card student-card">
            <div className="portal-card-top">
              <span className="portal-icon-wrap">
                <PortalIcon type="student" />
              </span>
              <span className="portal-label">FOR STUDENTS</span>
            </div>
            <h3>Student Portal</h3>
            <p>
              Share your campus experience and receive instant AI-powered
              feedback analysis.
            </p>
            <button
              className="portal-button portal-button-primary"
              onClick={onOpenStudent}
              type="button"
            >
              Submit Feedback
              <span aria-hidden="true">→</span>
            </button>
          </article>

          <article className="portal-card admin-card">
            <div className="portal-card-top">
              <span className="portal-icon-wrap">
                <PortalIcon type="admin" />
              </span>
              <span className="portal-label">FOR CAMPUS TEAMS</span>
            </div>
            <h3>Admin Portal</h3>
            <p>
              Explore feedback analytics, sentiment distribution and campus
              insights.
            </p>
            <button
              className="portal-button portal-button-secondary"
              onClick={onOpenAdmin}
              type="button"
            >
              View Dashboard
              <span aria-hidden="true">→</span>
            </button>
          </article>
        </div>
      </section>

      <footer className="landing-footer">
        <span>CampusPulse</span>
        <span>Student feedback, thoughtfully understood</span>
      </footer>
    </main>
  );
}
