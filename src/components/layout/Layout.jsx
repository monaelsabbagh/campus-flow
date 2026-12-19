import { useRef, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  CheckSquare,
  Home,
  Moon,
  Search,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: Home, end: true },
  { to: '/courses', label: 'Courses', icon: BookOpen },
  { to: '/tasks', label: 'Tasks', icon: CheckSquare },
  { to: '/profile', label: 'Profile', icon: User },
];

function getActiveNavIndex(pathname) {
  if (pathname === '/') return 0;
  if (pathname.startsWith('/courses')) return 1;
  if (pathname.startsWith('/tasks')) return 2;
  if (pathname.startsWith('/profile')) return 3;
  return -1;
}

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    courses,
    tasks,
    user,
    quickSearch,
    setQuickSearch,
    setQuickTaskOpen,
  } = useApp();
  const { theme, setTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInputRef = useRef(null);

  const activeIndex = getActiveNavIndex(location.pathname);
  const userName = user?.name || 'Student';
  const firstName = userName.split(' ')[0];
  const isSearchExpanded = searchOpen || Boolean(quickSearch.trim());
  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  const handleToggleSearch = () => {
    setSearchOpen(true);
    requestAnimationFrame(() => {
      searchInputRef.current?.focus();
    });
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter' && location.pathname !== '/courses' && location.pathname !== '/') {
      navigate('/courses');
    } else if (e.key === 'Escape') {
      if (quickSearch) {
        setQuickSearch('');
      } else {
        setSearchOpen(false);
        searchInputRef.current?.blur();
      }
    }
  };

  const handleSearchBlur = () => {
    if (!quickSearch.trim()) {
      setSearchOpen(false);
    }
  };

  const handleClearOrCloseSearch = () => {
    if (quickSearch) {
      setQuickSearch('');
      searchInputRef.current?.focus();
    } else {
      setSearchOpen(false);
    }
  };

  return (
    <div className="shell">
      {/* Static left sidebar for tablet & desktop */}
      <aside className="sidebar">
        <div className="brand-box">
          <div>
            <div className="sidebar-brand">Campus Flow</div>
            <div className="muted small">Student Planner</div>
          </div>
        </div>

        <nav className="nav" aria-label="Sidebar navigation">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end}>
              <Icon size={18} />
              <span>{label === 'Profile' ? 'Profile & Settings' : label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
            type="button"
            className="btn ghost full row gap"
            style={{ justifyContent: 'center' }}
            onClick={toggleTheme}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
          </button>
        </div>
      </aside>

      <div className="main-col">
        <header className={`topbar ${isSearchExpanded ? 'search-active' : ''}`}>
          <div className="topbar-left">
            <div className="topbar-heading">
              <span className="topbar-brand-title">Campus Flow</span>
              <span className="greeting">
                <span className="greeting-desktop">HELLO, {firstName.toUpperCase()}!</span>
                <span className="greeting-mobile">Hello, {firstName}</span>
              </span>
            </div>
            <span className="pill-meta">
              {courses.length} {courses.length === 1 ? 'Course' : 'Courses'} · {tasks.length}{' '}
              {tasks.length === 1 ? 'Task' : 'Tasks'}
            </span>
          </div>

          <div className="topbar-right">
            <div
              className={`header-search ${isSearchExpanded ? 'is-expanded' : ''} ${
                quickSearch ? 'has-query' : ''
              }`}
            >
              <button
                type="button"
                className="header-search-toggle"
                aria-label="Search"
                title="Search"
                onClick={handleToggleSearch}
              >
                <Search size={17} />
              </button>
              <input
                ref={searchInputRef}
                type="search"
                className="header-search-input"
                placeholder="search"
                aria-label="Search courses and tasks"
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                onBlur={handleSearchBlur}
              />
              <button
                type="button"
                className="header-search-clear"
                aria-label={quickSearch ? 'Clear search' : 'Close search'}
                title={quickSearch ? 'Clear search' : 'Close search'}
                onMouseDown={(e) => e.preventDefault()}
                onClick={handleClearOrCloseSearch}
              >
                <X size={15} />
              </button>
            </div>

            <button
              type="button"
              className="theme-icon-btn"
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
              onClick={toggleTheme}
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            <button
              type="button"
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

      {/* Static curved floating bottom icon nav bar for phone / small screens */}
      <nav className="nav-dock" aria-label="Bottom navigation">
        <div className="nav-dock-surface">
          <div className="nav-dock-pill" aria-hidden="true" />
          <div className="nav-dock-wave-track" aria-hidden="true">
            {activeIndex >= 0 && (
              <div
                className="nav-dock-wave"
                style={{ left: `calc(${activeIndex * 25}% + 12.5%)` }}
              >
                <svg viewBox="0 0 92 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    className="nav-dock-wave-fill"
                    d="M 0 21 C 18 21, 24 2, 46 2 C 68 2, 74 21, 92 21 L 92 24 L 0 24 Z"
                  />
                  <path
                    className="nav-dock-wave-stroke"
                    d="M 0 21 C 18 21, 24 2, 46 2 C 68 2, 74 21, 92 21"
                  />
                </svg>
              </div>
            )}
          </div>
        </div>

        <div className="nav-dock-items">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }, idx) => {
            const isActive = activeIndex === idx;
            return (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={`dock-tab ${isActive ? 'active' : ''}`}
                aria-label={label}
                title={label}
              >
                <span className="dock-icon-wrap">
                  <span className="dock-halo" aria-hidden="true" />
                  <span className="dock-icon-bubble">
                    <Icon size={21} strokeWidth={isActive ? 2.2 : 1.9} />
                  </span>
                </span>
                <span className="dock-dot" aria-hidden="true" />
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default Layout;