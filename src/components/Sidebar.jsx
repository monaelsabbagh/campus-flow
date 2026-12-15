import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h3>Menu</h3>

      <NavLink to="/" end>
        Dashboard
      </NavLink>

      <NavLink to="/courses">
        Courses
      </NavLink>

      <NavLink to="/tasks">
        Tasks
      </NavLink>

      <NavLink to="/profile">
        Profile & Settings
      </NavLink>
    </aside>
  );
}

export default Sidebar;