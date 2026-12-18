import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { coursesApi } from '../api/coursesApi';
import { tasksApi } from '../api/tasksApi';
import { userApi } from '../api/userApi';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [courses, setCourses] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState({ name: 'Student', email: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [coursesData, tasksData, userData] = await Promise.all([
        coursesApi.getAll(),
        tasksApi.getAll(),
        userApi.get().catch(() => ({ name: 'Student', email: '' })),
      ]);
      setCourses(coursesData);
      setTasks(tasksData);
      if (userData) setUser(userData);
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
    const updated = await coursesApi.update(id, payload);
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
    const updated = await tasksApi.patch(id, payload);
    setTasks((prev) => prev.map((t) => (String(t.id) === String(id) ? updated : t)));
    return updated;
  };

  const deleteTask = async (id) => {
    await tasksApi.remove(id);
    setTasks((prev) => prev.filter((t) => String(t.id) !== String(id)));
  };

  const updateUser = async (payload) => {
    const updated = await userApi.patch(payload);
    setUser(updated);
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
        refetch: fetchAll,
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