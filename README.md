# 🎓 Campus Flow – Student Productivity Platform

## 1. About The Project

**Campus Flow** is a student productivity platform designed to help university students organize their academic activities, manage courses, track assignments, and stay updated with upcoming deadlines.

The platform provides a centralized dashboard where students can monitor their progress, manage their academic workload, and organize their daily study activities.

This project is developed as part of the **Human-Computer Interaction (HCI) course**.

---

## 2. Project Objectives

- Organize university courses in one place.
- Manage assignments and academic tasks.
- Track task progress and completion status.
- Monitor upcoming deadlines.
- Help students prioritize their workload.
- Improve time management and productivity.
- Provide a simple, intuitive, and responsive user interface.

---

## 3. Main Application Sections

The application consists of the following main sections:

### A. Dashboard

The Dashboard gives students a quick overview of their academic activities.

**Required Features:**

- Display the total number of courses.
- Display the total number of tasks.
- Show task statistics by status:
  - To Do
  - In Progress
  - Completed
- Display task progress using progress bars or statistics.
- Display upcoming deadlines.
- Display recently updated tasks.
- Provide navigation to the main application sections.

**Current Implementation:**
- Dashboard UI.
- Statistics cards.
- Task overview and progress bars.
- Upcoming deadlines section.
- Recent tasks table.
- Responsive styling.

**Remaining Work:**
- Connect dashboard data to the backend API.
- Calculate statistics dynamically.
- Retrieve actual upcoming deadlines.
- Retrieve recently updated tasks.
- Add loading, error, and empty states.

### B. Courses Management

This section allows students to manage their university courses.

#### 1. Courses List Page

**Required Features:**

- Display all available courses.
- Show basic course information, such as:
  - Course name.
  - Course code.
  - Instructor name.
  - Course description.
- Add a new course.
- Edit an existing course.
- Delete a course.
- Navigate to course details.

#### 2. Course Details Page

**Required Features:**

- Display complete course information.
- Display tasks associated with the selected course.
- Navigate to related task details.
- Provide access to course editing.

**CRUD Operations:**

| Operation | Description |
|---|---|
| Create | Add a new course |
| Read | Display courses and course details |
| Update | Edit course information |
| Delete | Remove a course |

**Remaining Work:**
- Build the courses list UI.
- Implement the add course form.
- Implement edit and delete functionality.
- Create the course details page.
- Connect all course operations to the API.
- Handle validation and API responses.

### C. Tasks Management

This section allows students to manage assignments and academic activities.

#### 1. Tasks List Page

**Required Features:**

- Display all tasks.
- Show task information:
  - Task title.
  - Description.
  - Associated course.
  - Due date.
  - Priority.
  - Status.
- Add a new task.
- Edit an existing task.
- Delete a task.
- Navigate to task details.

#### 2. Search and Filtering

Students should be able to find tasks easily.

**Search:**
- Search tasks by title.

**Filters:**
- Filter by task status:
  - To Do
  - In Progress
  - Completed
- Filter by priority.
- Filter by course.
- Support combining multiple filters.

**Sorting:**
- Sort tasks by due date.
- Sort tasks by priority.

#### 3. Task Details Page

**Required Features:**

- Display complete task information.
- Display task title and description.
- Display the associated course.
- Display due date.
- Display priority.
- Display current status.
- Allow editing task information.
- Allow changing task status.
- Allow deleting the task.

**CRUD Operations:**

| Operation | Description |
|---|---|
| Create | Add a new task |
| Read | Display tasks and task details |
| Update | Edit task information and status |
| Delete | Remove a task |

**Remaining Work:**
- Build the tasks list UI.
- Implement task creation.
- Implement task editing and deletion.
- Implement task details.
- Add search functionality.
- Add status, priority, and course filters.
- Add sorting functionality.
- Connect all operations to the backend API.

### D. Profile & Settings

This section allows students to view and manage their profile settings.

**Required Features:**

- Display student profile information.
- Edit basic profile information.
- Provide application settings.
- Allow selecting the application theme.

**Remaining Work:**
- Build the profile UI.
- Implement profile editing.
- Implement theme selection.
- Save settings where required.

### E. Application Layout & Navigation

The application uses a shared layout across its main pages.

**Required Features:**

- Shared Navbar.
- Sidebar navigation.
- Active navigation links.
- Shared page layout.
- Responsive navigation.
- React Router navigation.
- Dynamic routes for course and task details.
- Not Found page for invalid routes.

**Current Implementation:**
- Layout component.
- Navbar component.
- Sidebar component.
- React Router setup.
- Main application routes.
- Not Found route.
- Active sidebar links.

**Remaining Work:**
- Test all navigation links.
- Improve mobile navigation.
- Verify all dynamic routes.
- Test the Not Found page.

---

## 4. Technical Requirements

### React Fundamentals

The application should use:

- Functional Components.
- JSX.
- Props.
- State.
- Conditional Rendering.
- Lists and Keys.
- Event Handling.

### React Hooks

The project should demonstrate the use of:

- `useState`
- `useEffect`
- `useContext`
- `useRef`

### State Management

Use React Context API to share application data or state where appropriate.

### API Integration

Use Axios to communicate with the backend.

Required HTTP methods:

| Method | Purpose |
|---|---|
| GET | Retrieve data |
| POST | Create new data |
| PUT | Update complete resources |
| PATCH | Update specific fields |
| DELETE | Remove resources |

The application should handle:

- Loading states.
- Error states.
- Successful operations.
- Form validation.
- Empty data states.

### Routing

Use React Router DOM for:

- Main application navigation.
- Course details routes.
- Task details routes.
- Not Found route.

**Dynamic Routes:**

```jsx
/courses/:id
/tasks/:id
```

Use `useParams()` to retrieve the ID from the URL.

### Additional Requirements

- Reusable confirmation modal using `createPortal`.
- Use `useRef` to automatically focus an input when needed.
- Reusable UI components where appropriate.
- Responsive design for different screen sizes.

---

## 5. Suggested API Structure

The following endpoints are proposed as an integration reference. They are not confirmed backend endpoints and must be agreed upon with the backend team.

### Courses

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/courses` | Get all courses |
| GET | `/api/courses/:id` | Get course details |
| POST | `/api/courses` | Create course |
| PUT | `/api/courses/:id` | Update course |
| DELETE | `/api/courses/:id` | Delete course |

### Tasks

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task details |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| PATCH | `/api/tasks/:id/status` | Update task status |
| DELETE | `/api/tasks/:id` | Delete task |

### Dashboard

The Dashboard can retrieve courses and tasks and calculate its statistics from the returned data.

Possible endpoint:

`GET /api/dashboard`

The final API structure depends on the backend implementation and team agreement.

---

## 6. Suggested Data Models

The following are proposed data structures to help frontend and backend members agree on a consistent data format.

### Course

```json
{
  "id": 1,
  "name": "Web Development",
  "code": "CS301",
  "instructor": "Ahmed",
  "description": "Learn web development fundamentals"
}
```

### Task

```json
{
  "id": 1,
  "title": "Complete React Assignment",
  "description": "Build the required React components",
  "courseId": 1,
  "dueDate": "2026-12-20",
  "priority": "High",
  "status": "In Progress",
  "updatedAt": "2026-12-16T10:00:00"
}
```

**Important:** The frontend and backend teams must agree on field names, data types, status values, and priority values before integration.

---

## 7. Project Structure

```text
campus-flow/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── ConfirmModal.jsx
│   │   └── ...
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── CoursesList.jsx
│   │   ├── CourseDetails.jsx
│   │   ├── TasksList.jsx
│   │   ├── TaskDetails.jsx
│   │   ├── ProfileSettings.jsx
│   │   └── NotFound.jsx
│   │
│   ├── routes/
│   │   └── AppRoutes.jsx
│   │
│   ├── context/
│   │   └── ...
│   │
│   ├── services/
│   │   ├── api.js
│   │   ├── courseService.js
│   │   └── taskService.js
│   │
│   ├── styles/
│   │   ├── Dashboard.css
│   │   ├── Layout.css
│   │   ├── Courses.css
│   │   ├── Tasks.css
│   │   └── ...
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
├── index.html
└── README.md
```

The structure may be adjusted as development progresses.

---

## 8. Team Distribution

The project is developed by a team of five members.

| Member | Responsibility |
|---|---|
| Member 1 | Dashboard |
| Member 2 | Courses List and Course Details |
| Member 3 | Tasks List |
| Member 4 | Task Details and Profile & Settings |
| Member 5 | Application Layout, Navbar, Sidebar, Routing, and Not Found |

Each member is responsible for implementing and testing their assigned section, including its UI and API integration.

Shared responsibilities include:
- Agreeing on API contracts.
- Maintaining consistent design.
- Reviewing code.
- Integrating all sections.
- Testing the complete application.

---

## 9. Git & GitHub Collaboration

Each team member should work on a separate feature branch.

Suggested branches:

```text
main
│
├── feature/dashboard
├── feature/courses
├── feature/tasks-list
├── feature/task-details-profile
└── feature/layout-routing
```

### Basic Git Workflow

1. Update the local main branch.
2. Create or switch to your feature branch.
3. Implement your assigned feature.
4. Test your changes.
5. Commit your work.
6. Push your branch to GitHub.
7. Create a Pull Request.
8. Review and merge changes into the main branch.

Example:

```bash
git switch main
git pull origin main

git switch -c feature/your-feature

git add .
git commit -m "Implement your feature"

git push -u origin feature/your-feature
```

---

## 10. Testing Checklist

### Dashboard
- [ ] Correct total courses count.
- [ ] Correct total tasks count.
- [ ] Correct task status statistics.
- [ ] Correct upcoming deadlines.
- [ ] Correct recently updated tasks.
- [ ] Navigation links work correctly.

### Courses
- [ ] Display all courses.
- [ ] Add a course.
- [ ] View course details.
- [ ] Edit a course.
- [ ] Delete a course.
- [ ] Handle invalid course IDs.

### Tasks
- [ ] Display all tasks.
- [ ] Add a task.
- [ ] View task details.
- [ ] Edit a task.
- [ ] Delete a task.
- [ ] Change task status.
- [ ] Search tasks.
- [ ] Filter by status.
- [ ] Filter by priority.
- [ ] Filter by course.
- [ ] Combine filters.
- [ ] Sort by due date.
- [ ] Sort by priority.

### Profile & Settings
- [ ] Display profile information.
- [ ] Edit profile information.
- [ ] Change theme.
- [ ] Save settings where required.

### General Application
- [ ] Navbar works correctly.
- [ ] Sidebar navigation works.
- [ ] Dynamic routes work.
- [ ] Not Found page works.
- [ ] Confirmation modal works.
- [ ] Loading states appear correctly.
- [ ] Error messages are handled.
- [ ] Empty states are displayed.
- [ ] Responsive design works on different screen sizes.

---

## 11. Development Roadmap

The project will be completed through the following phases:

### Phase 1 – Project Setup
- [x] Create React project using Vite.
- [x] Set up the project structure.
- [x] Install and configure React Router.
- [x] Create the main application routes.

### Phase 2 – Shared Layout
- [x] Create Layout component.
- [x] Create Navbar.
- [x] Create Sidebar.
- [x] Add active navigation styles.
- [x] Create Not Found route.

### Phase 3 – Dashboard
- [x] Create Dashboard UI.
- [x] Add statistics cards.
- [x] Add task overview.
- [x] Add upcoming deadlines.
- [x] Add recent tasks section.
- [x] Add responsive styling.
- [ ] Connect Dashboard to API.
- [ ] Add dynamic statistics and API states.

### Phase 4 – Courses Management
- [ ] Build Courses List page.
- [ ] Implement Add Course.
- [ ] Implement Edit Course.
- [ ] Implement Delete Course.
- [ ] Build Course Details page.
- [ ] Integrate Courses API.
- [ ] Test all course operations.

### Phase 5 – Tasks Management
- [ ] Build Tasks List page.
- [ ] Implement Add Task.
- [ ] Implement Edit Task.
- [ ] Implement Delete Task.
- [ ] Build Task Details page.
- [ ] Implement Search.
- [ ] Implement Filters.
- [ ] Implement Sorting.
- [ ] Integrate Tasks API.
- [ ] Test all task operations.

### Phase 6 – Profile & Settings
- [ ] Build Profile page.
- [ ] Implement profile editing.
- [ ] Implement theme selection.
- [ ] Test settings.

### Phase 7 – Shared Functionality
- [ ] Set up Axios services.
- [ ] Configure Context API where needed.
- [ ] Add reusable confirmation modal.
- [ ] Implement useRef autofocus.
- [ ] Add loading, error, success, and empty states.

### Phase 8 – Integration & Testing
- [ ] Merge all feature branches.
- [ ] Resolve integration conflicts.
- [ ] Test all routes.
- [ ] Test CRUD operations.
- [ ] Test search, filters, and sorting.
- [ ] Test API integration.
- [ ] Test responsive layouts.
- [ ] Fix bugs and improve usability.

### Phase 9 – Final Delivery
- [ ] Review the complete application.
- [ ] Update project documentation.
- [ ] Verify GitHub repository.
- [ ] Prepare the final project presentation.
- [ ] Submit source code and project deliverables.

---

## 12. Installation & Running the Project

### Prerequisites

- Node.js
- npm
- Visual Studio Code (recommended)

### Installation

Clone the repository:

```bash
git clone https://github.com/monaelsabbagh/campus-flow.git
```

Navigate to the project directory:

```bash
cd campus-flow
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

---

## 13. Current Project Status

The project is currently under development.

The Dashboard and shared application layout have been implemented using React components and CSS. Other sections are planned for implementation according to the development roadmap.

**Note:** Some displayed Dashboard values are currently temporary mock data. Real backend integration and dynamic data handling are still pending.

---

## 14. Future Improvements

- Complete backend API integration.
- Add real-time or refreshed dashboard statistics.
- Improve task organization and filtering.
- Enhance user experience and accessibility.
- Improve responsive layouts.
- Add further productivity features based on project requirements.

---

## 15. Project Motto

**Campus Flow – Organize Your Studies, Manage Your Time, Achieve Your Goals.**
