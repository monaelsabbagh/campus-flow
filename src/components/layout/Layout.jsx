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
                    </div>
                </div>

                <nav className="nav">
                    <NavLink to="/" end>Dashboard</NavLink>
                    <NavLink to="/courses">Courses</NavLink>
                    <NavLink to="/tasks">Tasks</NavLink>
                    <NavLink to="/profile">Profile & Settings</NavLink>
                </nav>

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
                            type="button"
                            className="theme-icon-btn"
                            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                            title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
                        >
                            {theme === 'light' ? (
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                                </svg>
                            ) : (
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="5" />
                                    <line x1="12" y1="1" x2="12" y2="3" />
                                    <line x1="12" y1="21" x2="12" y2="23" />
                                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                                    <line x1="1" y1="12" x2="3" y2="12" />
                                    <line x1="21" y1="12" x2="23" y2="12" />
                                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                                </svg>
                            )}
                        </button>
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