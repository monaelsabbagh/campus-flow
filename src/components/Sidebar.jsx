
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-title">
        MENU
      </div>

      <NavLink to="/" end className="sidebar-link">
        <span>🏠</span>
        <span>Dashboard</span>
      </NavLink>

      <NavLink to="/courses" className="sidebar-link">
        <span>📚</span>
        <span>Courses</span>
      </NavLink>

      <NavLink to="/tasks" className="sidebar-link">
        <span>📝</span>
        <span>Tasks</span>
      </NavLink>

      <div className="sidebar-title settings-title">
        ACCOUNT
      </div>

      <NavLink to="/profile" className="sidebar-link">
        <span>⚙️</span>
        <span>Profile & Settings</span>
      </NavLink>

    </aside>
  );
}

export default Sidebar;
