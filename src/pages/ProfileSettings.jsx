
import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext'
import { useTheme } from '../context/ThemeContext';
import { LoadingState, ErrorState } from '../components/ui/StateViews';
function ProfileSettings() {
  const { theme, setTheme } = useTheme();
  const { user, updateUser, loading, error, fetchAll } = useApp();
  const [draftName, setDraftName] = useState(null);
  const [draftEmail, setDraftEmail] = useState(null);
  const [draftMajor, setDraftMajor] = useState(null);
  const [draftSemester, setDraftSemester] = useState(null);
  const [saveMessage, setSaveMessage] = useState('');
  const nameInputRef = useRef(null);

  useEffect(() => { if (!loading && !error) nameInputRef.current?.focus({ preventScroll: true }); }, [loading, error]);

  useEffect(() => {
    if (!saveMessage) return;
    const timer = setTimeout(() => setSaveMessage(''), 3000);
    return () => clearTimeout(timer);
  }, [saveMessage]);

  async function handleSave() {
    const name = (draftName ?? user?.name ?? '').trim();
    if (!name) return;
    setSaveMessage('');
    try {
      await updateUser({
        name,
        email: draftEmail ?? user?.email ?? '',
        major: draftMajor ?? user?.major ?? '',
        semester: draftSemester ?? user?.semester ?? '',
      });
      setSaveMessage('✓ Changes saved.');
    } catch {
      window.alert('Could not save changes. Please try again.');
    }
  }

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} onRetry={fetchAll} />;
  if (!user) return <p className="panel">No profile data yet.</p>;

  const initials = (user?.name || '?')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase();

  return (
    <div className="stack lg">
     <h1 style={{ fontSize: '1.9rem', fontWeight: 800, margin: 0 }}>Profile & Settings</h1>
      <p className="muted">Manage your student profile.</p>

      <div className="white-row" style={{ gap: '14px', alignItems: 'center' }}>
        <div
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: 'var(--plum)',
            color: '#fff',
            display: 'grid',
            placeItems: 'center',
            fontWeight: 700,
            fontSize: '1.1rem',
            flexShrink: 0,
          }}
        >
          {initials}
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{user?.name || 'Student'}</div>
          <div className="muted small">{[user?.major, user?.semester].filter(Boolean).join(' · ')}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <label className="white-row">Full Name <input ref={nameInputRef} value={draftName ?? ''} placeholder={user?.name ?? ''} onChange={(e) => setDraftName(e.target.value)} /></label>
        <label className="white-row">University Email <input type="email" value={draftEmail ?? ''} placeholder={user?.email ?? ''} onChange={(e) => setDraftEmail(e.target.value)} /></label>
        <label className="white-row">Major / Program <input value={draftMajor ?? ''} placeholder={user?.major ?? ''} onChange={(e) => setDraftMajor(e.target.value)} /></label>
        <label className="white-row">Current Semester <input value={draftSemester ?? ''} placeholder={user?.semester ?? ''} onChange={(e) => setDraftSemester(e.target.value)} /></label>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-end gap-3">
        <button type="button" className="btn" onClick={handleSave}>Save Changes</button>
        <span role="status" className="teal">{saveMessage}</span>
      </div>

      <section className="panel">
        <h2>Theme & Workspace Preferences</h2>
        <p className="muted">Choose how your workspace looks.</p>
        <button type="button" className="btn ghost" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        </button>
      </section>
    </div>
  );
}

export default ProfileSettings;
