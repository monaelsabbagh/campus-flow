import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { coursesApi } from '../api/coursesApi';
import { tasksApi } from '../api/tasksApi';
import { profileApi } from '../api/profileApi';
import { loadLocalStore, saveLocalStore } from '../utils/localStore';

const AppContext = createContext(null);

const DEFAULT_USER = { name: 'Maya Lin', email: '', major: 'CS & HCI · Junior' };

export function AppProvider({ children }) {
  const [courses, setCourses] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(DEFAULT_USER);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [quickSearch, setQuickSearch] = useState('');
  const [quickTaskOpen, setQuickTaskOpen] = useState(false);

  const latestRef = useRef({ courses: [], tasks: [], user: DEFAULT_USER });

  const commitState = useCallback((partial, { persist = true } = {}) => {
    const next = { ...latestRef.current, ...partial };
    latestRef.current = next;
    if (partial.courses !== undefined) setCourses(next.courses);
    if (partial.tasks !== undefined) setTasks(next.tasks);
    if (partial.user !== undefined) setUser(next.user);
    if (persist) {
      saveLocalStore({
        courses: next.courses,
        tasks: next.tasks,
        profile: next.user,
      });
    }
  }, []);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    const localSnapshot = loadLocalStore();

    try {
      const [coursesData, tasksData, userData] = await Promise.all([
        coursesApi.getAll(),
        tasksApi.getAll(),
        profileApi.get().catch(() => DEFAULT_USER),
      ]);

      commitState(
        {
          courses: Array.isArray(coursesData) ? coursesData : [],
          tasks: Array.isArray(tasksData) ? tasksData : [],
          user: { ...DEFAULT_USER, ...(userData || {}) },
        },
        { persist: true }
      );
    } catch (err) {
      if (localSnapshot) {
        commitState(
          {
            courses: localSnapshot.courses,
            tasks: localSnapshot.tasks,
            user: { ...DEFAULT_USER, ...(localSnapshot.profile || {}) },
          },
          { persist: false }
        );
        setError(null);
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  }, [commitState]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const addCourse = async (payload) => {
    const created = await coursesApi.create(payload);
    commitState({ courses: [...latestRef.current.courses, created] });
    return created;
  };

  const updateCourse = async (id, payload) => {
    const current = latestRef.current.courses.find((c) => String(c.id) === String(id)) || {};
    const updated = await coursesApi.update(id, { ...current, ...payload });
    commitState({
      courses: latestRef.current.courses.map((c) => (String(c.id) === String(id) ? updated : c)),
    });
    return updated;
  };

  const deleteCourse = async (id) => {
    await coursesApi.removeWithTasks(id);
    commitState({
      courses: latestRef.current.courses.filter((c) => String(c.id) !== String(id)),
      tasks: latestRef.current.tasks.filter((t) => String(t.courseId) !== String(id)),
    });
  };

  const addTask = async (payload) => {
    const created = await tasksApi.create(payload);
    commitState({ tasks: [...latestRef.current.tasks, created] });
    return created;
  };

  const updateTask = async (id, payload) => {
    const current = latestRef.current.tasks.find((t) => String(t.id) === String(id)) || {};
    const updated = await tasksApi.patch(id, { ...current, ...payload });
    commitState({
      tasks: latestRef.current.tasks.map((t) => (String(t.id) === String(id) ? updated : t)),
    });
    return updated;
  };

  const deleteTask = async (id) => {
    await tasksApi.remove(id);
    commitState({
      tasks: latestRef.current.tasks.filter((t) => String(t.id) !== String(id)),
    });
  };

  const updateUser = async (payload) => {
    const updated = await profileApi.patch(payload);
    commitState({ user: { ...latestRef.current.user, ...updated } });
    return updated;
  };

  return (
    <AppContext.Provider
      value={{
        courses,
        tasks,
        user,
        loading,
        error,
        fetchAll,
        refetch: fetchAll,
        quickSearch,
        setQuickSearch,
        quickTaskOpen,
        setQuickTaskOpen,
        addCourse,
        updateCourse,
        deleteCourse,
        addTask,
        updateTask,
        deleteTask,
        updateUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);