import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ThemeProvider } from './context/ThemeContext';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import  CoursesList  from './pages/CoursesList';
import  CourseDetails  from './pages/CourseDetails';
import  TasksList  from './pages/TasksList';
import  TaskDetails  from './pages/TaskDetails';
import  ProfileSettings  from './pages/ProfileSettings';
import  NotFound  from './pages/NotFound';

export default function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/courses" element={<CoursesList />} />
              <Route path="/courses/:id" element={<CourseDetails />} />
              <Route path="/tasks" element={<TasksList />} />
              <Route path="/tasks/:id" element={<TaskDetails />} />
              <Route path="/profile" element={<ProfileSettings />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </ThemeProvider>
  );
}