import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { EmptyState, ErrorState, LoadingState } from '../components/ui/StateViews';

function DonutStat({ label, count, total, color }) {
  const pct = total ? Math.round((count / total) * 100) : 0;
  const deg = Math.round((pct / 100) * 360);

  return (
    <div className="donut-card">
      <div className="donut-title">{label}</div>
      <div
        className="donut-ring"
        style={{ background: `conic-gradient(${color} ${deg}deg, rgba(255,255,255,0.22) 0deg)` }}
      >
        <div className="donut-hole">{pct}%</div>
      </div>
      <div className="donut-sub">{count} of {total} tasks</div>
    </div>
  );
}

function parseDateParts(dateStr) {
  if (!dateStr) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(dateStr));
  if (match) {
    return {
      year: Number(match[1]),
      month: Number(match[2]) - 1,
      day: Number(match[3]),
    };
  }
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return null;
  return { year: d.getFullYear(), month: d.getMonth(), day: d.getDate() };
}

export default function DashboardPage() {
  const { courses, tasks, loading, error, fetchAll, quickSearch } = useApp();
  const [monthOffset, setMonthOffset] = useState(0);
  const [selectedDay, setSelectedDay] = useState(null);

  const courseMap = useMemo(
    () => Object.fromEntries(courses.map((c) => [String(c.id), c])),
    [courses]
  );

  const filteredTasks = useMemo(() => {
    const q = quickSearch.trim().toLowerCase();
    if (!q) return tasks;
    return tasks.filter((t) => (t.title || '').toLowerCase().includes(q));
  }, [tasks, quickSearch]);

  const baseDate = new Date(2026, 11 + monthOffset, 1);
  const year = baseDate.getFullYear();
  const month = baseDate.getMonth();
  const monthLabel = baseDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const firstDay = baseDate.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthTasks = useMemo(() => {
    return filteredTasks.filter((t) => {
      const parts = parseDateParts(t.dueDate);
      return parts && parts.year === year && parts.month === month;
    });
  }, [filteredTasks, year, month]);

  const dueDays = useMemo(() => {
    return new Set(monthTasks.map((t) => parseDateParts(t.dueDate)?.day).filter(Boolean));
  }, [monthTasks]);

  const scheduleTasks = useMemo(() => {
    if (!selectedDay) return monthTasks.length ? monthTasks : filteredTasks.slice(0, 3);
    return filteredTasks.filter((t) => {
      const parts = parseDateParts(t.dueDate);
      return parts && parts.year === year && parts.month === month && parts.day === selectedDay;
    });
  }, [selectedDay, monthTasks, filteredTasks, year, month]);

  if (loading) return <LoadingState message="Loading dashboard..." />;
  if (error) return <ErrorState message={error} onRetry={fetchAll} />;

  const total = filteredTasks.length;
  const todoCount = filteredTasks.filter((t) => t.status === 'To Do').length;
  const progressCount = filteredTasks.filter((t) => t.status === 'In Progress').length;
  const doneCount = filteredTasks.filter((t) => t.status === 'Completed').length;

  const upcoming = [...filteredTasks]
    .filter((t) => t.dueDate && t.status !== 'Completed')
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 3);

  const recent = [...filteredTasks]
    .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''))
    .slice(0, 2);

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push({ day: '', empty: true });
  for (let d = 1; d <= daysInMonth; d++) cells.push({ day: d, empty: false });

  return (
    <div className="dash-grid">
      <div className="dash-main stack lg">
        <div className="grid-2">
          <section className="panel stack">
            <h3>Linked Courses</h3>
            {courses.length === 0 ? (
              <EmptyState title="No courses yet" />
            ) : (
              courses.slice(0, 3).map((c) => (
                <Link key={c.id} to={`/courses/${c.id}`} className="white-row">
                  <div className="course-avatar">{c.code?.slice(0, 2) || 'C'}</div>
                  <div className="grow">
                    <div className="row-title">{c.name}</div>
                    <div className="muted small">
                      {c.code} · {c.instructor || 'Instructor TBA'}
                    </div>
                  </div>
                  <span className="arrow-circle">→</span>
                </Link>
              ))
            )}
            <Link to="/courses" className="see-more">See more ›</Link>
          </section>

          <section className="panel stack">
            <h3>Upcoming Deadlines</h3>
            {upcoming.length === 0 ? (
              <EmptyState title="No upcoming deadlines" />
            ) : (
              upcoming.map((t) => {
                const c = courseMap[String(t.courseId)];
                const dayNum = parseDateParts(t.dueDate)?.day ?? '--';
                return (
                  <Link key={t.id} to={`/tasks/${t.id}`} className="white-row">
                    <div className="date-badge">{dayNum}</div>
                    <div className="grow">
                      <div className="row-title">{t.title}</div>
                      <div className="muted small">
                        {c?.code || 'Course'} · {t.priority} Priority · {t.dueDate}
                      </div>
                    </div>
                  </Link>
                );
              })
            )}
            <Link to="/tasks" className="see-more">See more ›</Link>
          </section>
        </div>

        <section className="panel stack">
          <div className="row between">
            <h3>My Schedule {selectedDay ? `· Day ${selectedDay}` : ''}</h3>
            {selectedDay && (
              <button
                type="button"
                className="icon-btn small"
                onClick={() => setSelectedDay(null)}
              >
                Show all
              </button>
            )}
          </div>

          <div className="schedule-grid">
            <div className="calendar-box">
              <div className="cal-head">
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => {
                    setMonthOffset((m) => m - 1);
                    setSelectedDay(null);
                  }}
                >
                  ‹
                </button>
                <strong>{monthLabel}</strong>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => {
                    setMonthOffset((m) => m + 1);
                    setSelectedDay(null);
                  }}
                >
                  ›
                </button>
              </div>

              <div className="cal-weekdays">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                  <span key={i}>{d}</span>
                ))}
              </div>

              <div className="cal-days">
                {cells.map((cell, idx) => {
                  const isSelected = !cell.empty && selectedDay === cell.day;
                  const hasDue = !cell.empty && dueDays.has(cell.day);
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={cell.empty}
                      onClick={() => setSelectedDay((prev) => (prev === cell.day ? null : cell.day))}
                      className={`cal-day ${cell.empty ? 'empty' : ''} ${hasDue ? 'has-due' : ''} ${
                        isSelected ? 'is-selected' : ''
                      }`}
                    >
                      {cell.day}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="stack">
              {scheduleTasks.length === 0 ? (
                <EmptyState title="No tasks on this day" />
              ) : (
                scheduleTasks.map((t) => {
                  const c = courseMap[String(t.courseId)];
                  const dayNum = parseDateParts(t.dueDate)?.day ?? '--';
                  return (
                    <Link key={t.id} to={`/tasks/${t.id}`} className="white-row">
                      <div className="date-badge soft">{dayNum}</div>
                      <div className="grow">
                        <div className="row-title">{t.title}</div>
                        <div className="muted small">
                          {t.status} · {c?.code || 'General'}
                        </div>
                      </div>
                    </Link>
                  );
                })
              )}
            </div>
          </div>
        </section>

        <section className="panel stack">
          <div className="row between">
            <h3>Recently Updated Tasks</h3>
            <span className="muted small">Updated Today</span>
          </div>
          <div className="grid-2">
            {recent.length === 0 ? (
              <EmptyState title="No recent tasks" />
            ) : (
              recent.map((t) => {
                const c = courseMap[String(t.courseId)];
                return (
                  <Link key={t.id} to={`/tasks/${t.id}`} className="white-row">
                    <div className="course-avatar soft">{c?.code?.slice(0, 3) || 'TSK'}</div>
                    <div className="grow">
                      <div className="muted small">{c?.code || 'TASK'}</div>
                      <div className="row-title">{t.title}</div>
                      <div className="teal small">{t.status}</div>
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </section>
      </div>

      <aside className="dash-side stack">
        <DonutStat label="To Do" count={todoCount} total={total} color="#d97a8a" />
        <DonutStat label="In Progress" count={progressCount} total={total} color="#76c5b8" />
        <DonutStat label="Completed" count={doneCount} total={total} color="#e5b84b" />
        <Link to="/tasks" className="see-more center-link">See more →</Link>
      </aside>
    </div>
  );
}