const STORAGE_KEY = 'campus_flow_data_v1';

export function loadLocalStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      !Array.isArray(parsed.courses) ||
      !Array.isArray(parsed.tasks)
    ) {
      return null;
    }
    return {
      courses: parsed.courses,
      tasks: parsed.tasks,
      profile:
        parsed.profile && typeof parsed.profile === 'object'
          ? parsed.profile
          : null,
    };
  } catch {
    return null;
  }
}

export function saveLocalStore({ courses, tasks, profile }) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        courses: Array.isArray(courses) ? courses : [],
        tasks: Array.isArray(tasks) ? tasks : [],
        profile: profile && typeof profile === 'object' ? profile : null,
      })
    );
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}
