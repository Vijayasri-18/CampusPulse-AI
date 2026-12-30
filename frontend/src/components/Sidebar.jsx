const navigationItems = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard" },
  { id: "analyze", label: "Analyze feedback", icon: "analyze" },
  { id: "history", label: "Feedback history", icon: "history" },
  { id: "about-model", label: "About the model", icon: "model" },
];

function NavigationIcon({ name }) {
  const paths = {
    dashboard: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="5" rx="1.5" />
        <rect x="14" y="12" width="7" height="9" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
    analyze: (
      <>
        <path d="M12 3v3" />
        <path d="M12 18v3" />
        <path d="M3 12h3" />
        <path d="M18 12h3" />
        <path d="m5.64 5.64 2.12 2.12" />
        <path d="m16.24 16.24 2.12 2.12" />
        <path d="m18.36 5.64-2.12 2.12" />
        <path d="m7.76 16.24-2.12 2.12" />
        <circle cx="12" cy="12" r="4" />
      </>
    ),
    history: (
      <>
        <path d="M3 12a9 9 0 1 0 2.64-6.36L3 8" />
        <path d="M3 3v5h5" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    model: (
      <>
        <path d="M12 3 4.5 7v5c0 4.5 3.2 7.5 7.5 9 4.3-1.5 7.5-4.5 7.5-9V7L12 3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  };

  return (
    <svg
      className="nav-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export default function Sidebar({ activeSection, onNavigate }) {
  return (
    <aside className="sidebar">
      <a className="sidebar-brand" href="#dashboard" aria-label="CampusPulse dashboard">
        <span className="brand-mark">C</span>
        <span className="brand-name">
          Campus<span>Pulse</span>
        </span>
      </a>

      <p className="nav-group-label">WORKSPACE</p>
      <nav className="side-navigation" aria-label="Main navigation">
        {navigationItems.map((item) => (
          <a
            key={item.id}
            className={`nav-link ${activeSection === item.id ? "active" : ""}`}
            href={`#${item.id}`}
            onClick={() => onNavigate(item.id)}
            aria-current={activeSection === item.id ? "page" : undefined}
          >
            <NavigationIcon name={item.icon} />
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-status">
          <span className="session-dot" aria-hidden="true" />
          Private session
        </div>
        <p>Feedback stays in this browser session and is not stored.</p>
      </div>
    </aside>
  );
}
