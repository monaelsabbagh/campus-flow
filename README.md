## Implemented Modules (API & Dashboard)

### API Integration & State Management (MockAPI)
- Configured a centralized **Axios** client (`src/api/axiosClient.js`) using `VITE_API_URL` with timeout handling and normalized error responses (404, 5xx, network errors).
- Implemented full CRUD API modules for **Courses** (`src/api/coursesApi.js`), **Tasks** (`src/api/tasksApi.js`), and **Profile** (`src/api/profileApi.js`), including automatic `updatedAt` timestamps and cascade task cleanup on course deletion (`removeWithTasks`).
- Integrated global state and API synchronization via `AppContext` (`src/context/AppContext.jsx`) with loading, error, and refetch handling, plus quick-search and quick-task triggers.
- Implemented persistent theme management (`ThemeContext` + `localStorage` + API sync) with a header toggle icon in `Layout.jsx`.

### Dashboard & Responsive Layout
- Built the **Dashboard** (`src/pages/Dashboard.jsx`) matching the Campus Flow layout:
  - **Linked Courses** preview with navigation to `/courses/:id`.
  - **Upcoming Deadlines** sorted by due date for incomplete tasks.
  - **Interactive Calendar & Schedule** (`My Schedule`) highlighting due dates with month navigation.
  - **Recently Updated Tasks** ordered by `updatedAt`.
  - **Status Donut Breakdown** (`To Do`, `In Progress`, `Completed`) calculated dynamically from live API data.
- Added responsive breakpoints and a mobile drawer sidebar in `Layout.jsx` and `App.css`.
