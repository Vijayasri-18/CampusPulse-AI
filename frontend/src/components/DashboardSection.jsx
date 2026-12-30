import MoodBadge from "./MoodBadge.jsx";

const moodLabels = ["Positive", "Neutral", "Negative"];

function StatCard({ label, value, detail, mood }) {
  return (
    <article className={`stat-card ${mood ? `stat-${mood.toLowerCase()}` : ""}`}>
      <div className="stat-card-top">
        <span className="stat-label">{label}</span>
        {mood && <span className={`stat-indicator indicator-${mood.toLowerCase()}`} />}
      </div>
      <p className="stat-value">{value}</p>
      <p className="stat-detail">{detail}</p>
    </article>
  );
}

function formatTime(value) {
  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

export default function DashboardSection({ history, sentimentCounts }) {
  const total = history.length;
  const recent = history.slice(0, 4);

  return (
    <section
      className="content-section"
      id="dashboard"
      aria-labelledby="dashboard-title"
    >
      <div className="section-heading">
        <div>
          <p className="section-kicker">YOUR CAMPUS PULSE</p>
          <h2 id="dashboard-title">Feedback at a glance</h2>
          <p className="section-description">
            A live snapshot of feedback analyzed in this session.
          </p>
        </div>
        <span className="session-chip">Current session</span>
      </div>

      <div className="stats-grid">
        <StatCard
          label="Total analyzed"
          value={total}
          detail={total === 1 ? "feedback entry" : "feedback entries"}
        />
        <StatCard
          label="Positive"
          value={sentimentCounts.Positive}
          detail={total ? `${Math.round((sentimentCounts.Positive / total) * 100)}% of session` : "No entries yet"}
          mood="Positive"
        />
        <StatCard
          label="Neutral"
          value={sentimentCounts.Neutral}
          detail={total ? `${Math.round((sentimentCounts.Neutral / total) * 100)}% of session` : "No entries yet"}
          mood="Neutral"
        />
        <StatCard
          label="Negative"
          value={sentimentCounts.Negative}
          detail={total ? `${Math.round((sentimentCounts.Negative / total) * 100)}% of session` : "No entries yet"}
          mood="Negative"
        />
      </div>

      <div className="dashboard-grid">
        <article className="panel distribution-panel">
          <div className="panel-heading">
            <div>
              <h3>Sentiment distribution</h3>
              <p>Based on your analyzed feedback</p>
            </div>
            <span className="panel-total">{total} total</span>
          </div>

          {total > 0 ? (
            <>
              <div
                className="distribution-bar"
                role="img"
                aria-label={moodLabels
                  .map((mood) => `${mood}: ${sentimentCounts[mood]}`)
                  .join(", ")}
              >
                {moodLabels.map((mood) => (
                  <span
                    key={mood}
                    className={`distribution-segment segment-${mood.toLowerCase()}`}
                    style={{
                      width: `${(sentimentCounts[mood] / total) * 100}%`,
                    }}
                  />
                ))}
              </div>
              <div className="distribution-legend">
                {moodLabels.map((mood) => (
                  <div className="legend-item" key={mood}>
                    <span className={`legend-dot dot-${mood.toLowerCase()}`} />
                    <span>{mood}</span>
                    <strong>{sentimentCounts[mood]}</strong>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="chart-empty">
              <div className="empty-chart-icon" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <p>Your chart will appear after your first analysis.</p>
            </div>
          )}
        </article>

        <article className="panel activity-panel">
          <div className="panel-heading">
            <div>
              <h3>Recent activity</h3>
              <p>Latest feedback analyzed</p>
            </div>
            <a className="text-link" href="#history">View history</a>
          </div>
          {recent.length > 0 ? (
            <ul className="activity-list">
              {recent.map((entry) => (
                <li className="activity-item" key={entry.id}>
                  <span className="activity-marker" aria-hidden="true" />
                  <div className="activity-copy">
                    <p title={entry.feedback}>{entry.feedback}</p>
                    <span>{formatTime(entry.analyzedAt)}</span>
                  </div>
                  <MoodBadge mood={entry.mood} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="activity-empty">
              <p>No activity yet</p>
              <span>Analyze feedback to see it appear here.</span>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
