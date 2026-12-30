import MoodBadge from "./MoodBadge.jsx";

function formatTimestamp(value) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export default function FeedbackHistorySection({ history }) {
  return (
    <section
      className="content-section"
      id="history"
      aria-labelledby="history-title"
    >
      <div className="section-heading">
        <div>
          <p className="section-kicker">SESSION RECORD</p>
          <h2 id="history-title">Feedback history</h2>
          <p className="section-description">
            Every feedback item analyzed during this browser session.
          </p>
        </div>
        <span className="session-chip">{history.length} entries</span>
      </div>

      <div className="panel history-panel">
        {history.length > 0 ? (
          <div className="table-scroll">
            <table className="history-table">
              <thead>
                <tr>
                  <th scope="col">Feedback</th>
                  <th scope="col">Predicted mood</th>
                  <th scope="col">Aspect</th>
                  <th scope="col">Date &amp; time</th>
                </tr>
              </thead>
              <tbody>
                {history.map((entry) => (
                  <tr key={entry.id}>
                    <td className="history-feedback" title={entry.feedback}>
                      {entry.feedback}
                    </td>
                    <td><MoodBadge mood={entry.mood} /></td>
                    <td className="history-aspect">{entry.aspect}</td>
                    <td className="history-time">
                      {formatTimestamp(entry.analyzedAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="history-empty">
            <div className="empty-history-icon" aria-hidden="true">↗</div>
            <h3>Your feedback history will appear here</h3>
            <p>Analyze feedback to start building a session-only record.</p>
            <a className="text-link" href="#analyze">Analyze feedback →</a>
          </div>
        )}
      </div>
      <p className="history-note">
        History is held in React state only and clears when this page session ends.
      </p>
    </section>
  );
}
