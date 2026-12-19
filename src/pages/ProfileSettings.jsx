import { useApp } from '../context/AppContext'
function ProfileSettings() {
  const { user } = useApp();
  return <section className="panel"><h1>Profile & Settings</h1><p className="muted">Manage your student profile.</p>
  <div className="white-row">Full Name: {user?.name || '—'}</div>

<div className="white-row">University Email: {user?.email || 'Not set'}</div>

<div className="white-row">Major / Program: {user?.major || 'Not set'}</div>

<div className="white-row">Current Semester: {user?.semester || 'Not set'}</div>

  </section>;
}

export default ProfileSettings;