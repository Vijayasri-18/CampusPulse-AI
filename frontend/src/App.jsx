import { useEffect, useState } from "react";
import AboutModelSection from "./components/AboutModelSection.jsx";
import AnalyzeSection from "./components/AnalyzeSection.jsx";
import DashboardSection from "./components/DashboardSection.jsx";
import FeedbackHistorySection from "./components/FeedbackHistorySection.jsx";
import LandingPage from "./components/LandingPage.jsx";
import Sidebar from "./components/Sidebar.jsx";
import StudentPortal from "./components/StudentPortal.jsx";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const initialCounts = {
  Positive: 0,
  Neutral: 0,
  Negative: 0,
};

export default function App() {
  const [feedback, setFeedback] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeSection, setActiveSection] = useState("dashboard");
  const [currentPage, setCurrentPage] = useState("home");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const sentimentCounts = history.reduce(
    (counts, entry) => {
      if (Object.hasOwn(counts, entry.mood)) {
        counts[entry.mood] += 1;
      }
      return counts;
    },
    { ...initialCounts },
  );

  async function handleSubmit(event) {
    event.preventDefault();
    setAnalysis(null);
    setError("");
    setIsAnalyzing(true);

    try {
      const response = await fetch(`${API_URL}/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feedback }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Feedback could not be analyzed.");
      }

      const analyzedAt = new Date().toISOString();
      const record = {
        ...result,
        feedback,
        analyzedAt,
        id: `${Date.now()}-${history.length}`,
      };
      setAnalysis(result);
      setHistory((currentHistory) => [record, ...currentHistory]);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to reach the analysis service.",
      );
    } finally {
      setIsAnalyzing(false);
    }
  }

  const analyzeProps = {
    feedback,
    setFeedback,
    analysis,
    error,
    isAnalyzing,
    onSubmit: handleSubmit,
  };

  if (currentPage === "home") {
    return (
      <LandingPage
        onOpenStudent={() => setCurrentPage("student")}
        onOpenAdmin={() => {
          setActiveSection("dashboard");
          setCurrentPage("admin");
        }}
      />
    );
  }

  if (currentPage === "student") {
    return (
      <StudentPortal
        onBackHome={() => setCurrentPage("home")}
        analyzeProps={analyzeProps}
      />
    );
  }

  return (
    <div className="app-shell">
      <Sidebar
        activeSection={activeSection}
        onNavigate={setActiveSection}
      />
      <main className="main-content">
        <header className="page-header">
          <div>
            <p className="page-eyebrow">CAMPUSPULSE ADMIN PORTAL</p>
            <h1>Admin Dashboard</h1>
          </div>
          <div className="admin-header-actions">
            <div className="session-indicator">
              <span className="session-dot" aria-hidden="true" />
              Session-only analytics
            </div>
            <button
              className="secondary-button"
              onClick={() => setCurrentPage("home")}
              type="button"
            >
              <span aria-hidden="true">←</span>
              Back to Home
            </button>
          </div>
        </header>

        <div className="content-stack">
          <DashboardSection
            history={history}
            sentimentCounts={sentimentCounts}
          />
          <AnalyzeSection {...analyzeProps} />
          <FeedbackHistorySection history={history} />
          <AboutModelSection />
        </div>

        <footer className="page-footer">
          CampusPulse · Student feedback, thoughtfully understood
        </footer>
      </main>
    </div>
  );
}
