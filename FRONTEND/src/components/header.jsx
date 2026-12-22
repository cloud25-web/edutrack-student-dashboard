
import { Search, Bell, CalendarDays } from "lucide-react";

function Header({ activePage, searchQuery, setSearchQuery }) {
  return (
    <header className="dashboard-header">
      <div>
        <p className="greeting">EDUTRACK / {activePage.toUpperCase()}</p>
<h1>
  {activePage === "Overview"
    ? "Student Performance Dashboard"
    : activePage === "Students"
    ? "Student Directory"
    : `${activePage} Dashboard`}
</h1>
        <p className="subtitle">
          Track student progress, attendance and academic performance.
        </p>
      </div>

      <div className="header-actions">
        <div className="search-box">
          <Search size={18} />
          <input
  placeholder="Search students..."
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
/>
        </div>

        <button className="icon-button">
          <Bell size={19} />
        </button>

        <div className="date-label">
          <CalendarDays size={17} />
          <span>Academic Year 2026–27</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
