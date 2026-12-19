import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
// لو الملف موجود عندك فعلاً في مساره فكّي الكومنت وعدّلي المسار لو مختلف
// import TaskFormModal from '../tasks/TaskFormModal';

export function Layout() {
  const navigate = useNavigate();
  const {
    courses,
    tasks,
    user,
    quickSearch,
    setQuickSearch,
    quickTaskOpen,
    setQuickTaskOpen,
    addTask,
  } = useApp();
  const { theme, setTheme } = useTheme();

  const userName = user?.name || 'Student';
  const firstName = userName.split(' ')[0].toUpperCase();
  const initials = userName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      navigate('/tasks');
    }
  };

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand-box">
          <div>
            <div className="brand">Campus Flow</div>
            <div className="muted small">Student Planner</div>
          </div>
        </div>

        <nav className="nav">
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/courses">Courses</NavLink>
          <NavLink to="/tasks">Tasks</NavLink>
          <NavLink to="/profile">Profile & Settings</NavLink>
        </nav>

        <div className="sidebar-footer">
          <button
            className="btn ghost full"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          >
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>
        </div>
      </aside>

      <div className="main-col">
        <header className="topbar">
          <div className="row gap wrap">
            <h1 className="greeting">HELLO, {firstName}!</h1>
            <span className="pill-meta">
              {courses.length} Courses · {tasks.length} Tasks
            </span>
          </div>

          <div className="row gap">
            <input
              className="search-pill"
              placeholder="search"
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              onKeyDown={handleSearchKeyDown}
            />
            <button
              className="btn dark-pill"
              onClick={() => {
                setQuickTaskOpen(true);
                navigate('/tasks');
              }}
            >
              + New Task
            </button>
          </div>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>

      {/* لو فكّيتي كومنت TaskFormModal فوق، فكّي الكومنت هنا كمان */}
      {/* <TaskFormModal
        open={quickTaskOpen}
        courses={courses}
        onClose={() => setQuickTaskOpen(false)}
        onSubmit={addTask}
      /> */}
    </div>
  );
}

export default Layout;