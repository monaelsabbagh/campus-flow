import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { coursesApi } from '../api/coursesApi';
import { tasksApi } from '../api/tasksApi';
import { profileApi } from '../api/profileApi';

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

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [coursesData, tasksData, userData] = await Promise.all([
        coursesApi.getAll(),
        tasksApi.getAll(),
        profileApi.get().catch(() => DEFAULT_USER),
      ]);
      setCourses(Array.isArray(coursesData) ? coursesData : []);
      setTasks(Array.isArray(tasksData) ? tasksData : []);
      if (userData) setUser({ ...DEFAULT_USER, ...userData });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const addCourse = async (payload) => {
    const created = await coursesApi.create(payload);
    setCourses((prev) => [...prev, created]);
    return created;
  };

  const updateCourse = async (id, payload) => {
    const current = courses.find((c) => String(c.id) === String(id)) || {};
    const updated = await coursesApi.update(id, { ...current, ...payload });
    setCourses((prev) => prev.map((c) => (String(c.id) === String(id) ? updated : c)));
    return updated;
  };

  const deleteCourse = async (id) => {
    await coursesApi.removeWithTasks(id);
    setCourses((prev) => prev.filter((c) => String(c.id) !== String(id)));
    setTasks((prev) => prev.filter((t) => String(t.courseId) !== String(id)));
  };

  const addTask = async (payload) => {
    const created = await tasksApi.create(payload);
    setTasks((prev) => [...prev, created]);
    return created;
  };

  const updateTask = async (id, payload) => {
    const current = tasks.find((t) => String(t.id) === String(id)) || {};
    const updated = await tasksApi.patch(id, { ...current, ...payload });
    setTasks((prev) => prev.map((t) => (String(t.id) === String(id) ? updated : t)));
    return updated;
  };

  const deleteTask = async (id) => {
    await tasksApi.remove(id);
    setTasks((prev) => prev.filter((t) => String(t.id) !== String(id)));
  };

  const updateUser = async (payload) => {
    const updated = await profileApi.patch(payload);
    setUser((prev) => ({ ...prev, ...updated }));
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