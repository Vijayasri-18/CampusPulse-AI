const moodClasses = {
  Positive: "mood-positive",
  Neutral: "mood-neutral",
  Negative: "mood-negative",
};

export default function MoodBadge({ mood }) {
  return (
    <span className={`mood-badge ${moodClasses[mood] || ""}`}>
      <span className="mood-dot" aria-hidden="true" />
      {mood}
    </span>
  );
}
