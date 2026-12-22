import {
  LayoutDashboard,
  ChartNoAxesCombined,
  ClipboardList,
  Trophy,
  Users,
  GraduationCap
} from "lucide-react";

const menuItems = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Performance", icon: ChartNoAxesCombined },
  { name: "Attendance", icon: ClipboardList },
  { name: "Rankings", icon: Trophy },
  { name: "Students", icon: Users }
];

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <GraduationCap size={25} />
        </div>
        <div>
          <h2>EduTrack</h2>
          <span>ACADEMIC ANALYTICS</span>
        </div>
      </div>

      <p className="menu-label">MAIN MENU</p>

      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              className={`nav-item ${
                activePage === item.name ? "active" : ""
              }`}
              key={item.name}
              onClick={() => onNavigate(item.name)}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <span>Student Analytics System</span>
        <small>Academic Year 2026–27</small>
      </div>
    </aside>
  );
}

export default Sidebar;