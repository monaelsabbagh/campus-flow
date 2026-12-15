import { Routes, Route } from "react-router-dom";

import Layout from "../components/Layout";

import Dashboard from "../pages/Dashboard";
import CoursesList from "../pages/CoursesList";
import CourseDetails from "../pages/CourseDetails";
import TasksList from "../pages/TasksList";
import TaskDetails from "../pages/TaskDetails";
import ProfileSettings from "../pages/ProfileSettings";
import NotFound from "../pages/NotFound";

function AppRoutes() {
  return (
    <Routes>

      <Route element={<Layout />}>

        <Route path="/" element={<Dashboard />} />

        <Route path="/courses" element={<CoursesList />} />

        <Route
          path="/courses/:id"
          element={<CourseDetails />}
        />

        <Route path="/tasks" element={<TasksList />} />

        <Route
          path="/tasks/:id"
          element={<TaskDetails />}
        />

        <Route
          path="/profile"
          element={<ProfileSettings />}
        />

      </Route>

      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default AppRoutes;