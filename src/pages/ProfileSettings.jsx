import { useState } from 'react';
import { useApp } from '../context/AppContext'
function ProfileSettings() {
  const { user, updateUser } = useApp();
  const [draftName, setDraftName] = useState(null);

const [draftEmail, setDraftEmail] = useState(null);

const [draftMajor, setDraftMajor] = useState(null);

const [draftSemester, setDraftSemester] = useState(null);
async function handleSave() {
  const name = (draftName ?? user?.name ?? '').trim();
    if (!name) return;
    try {
      await updateUser({ name, email: draftEmail ?? user?.email ?? '', major: draftMajor ?? user?.major ?? '', semester: draftSemester ?? user?.semester ?? '' });
        } catch { window.alert('Could not save changes. Please try again.'); }
        }

  return <section className="panel"><h1>Profile & Settings</h1><p className="muted">Manage your student profile.</p>
  <label className="white-row">Full Name <input value={draftName ?? user?.name ?? ''} onChange={(e) => setDraftName(e.target.value)} /></label>
<label className="white-row">University Email <input type="email" value={draftEmail ?? user?.email ?? ''} onChange={(e) => setDraftEmail(e.target.value)} /></label>

<label className="white-row">Major / Program <input value={draftMajor ?? user?.major ?? ''} onChange={(e) => setDraftMajor(e.target.value)} /></label>

<label className="white-row">Current Semester <input value={draftSemester ?? user?.semester ?? ''} onChange={(e) => setDraftSemester(e.target.value)} /></label>

<button type="button" className="btn" onClick={handleSave}>Save Changes</button>

  </section>;
}

export default ProfileSettings;