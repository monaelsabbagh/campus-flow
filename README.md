# 🎓 Campus Flow – Student Productivity Platform

## 📌 About The Project

**Campus Flow** is a student productivity platform designed to help university students organize their academic activities, manage their courses, track assignments, and stay updated with upcoming deadlines.

The platform provides a simple and organized interface that helps students manage their academic workload efficiently.

## 🎯 Project Objectives

- Organize university courses in one place.
- Manage academic tasks and assignments.
- Track task progress and completion status.
- Monitor upcoming deadlines.
- Improve students' productivity and time management.
- Provide an easy-to-use and responsive interface.

## ✨ Main Features

### 1. Dashboard
The Dashboard provides an overview of the student's academic activities.

Implemented features:
- Display total courses.
- Display total tasks.
- Show task statistics by status:
  - To Do
  - In Progress
  - Completed
- Display task progress using progress bars.
- Show upcoming deadlines.
- Display recently updated tasks.
- Provide navigation to the main application sections.

### 2. Courses Management
- Display all courses.
- View course details.
- Manage course information.

### 3. Tasks Management
- Display all tasks.
- View task details.
- Track task status and priority.
- Organize tasks by their associated courses.

### 4. Profile & Settings
- Provide a profile and settings section.

### 5. Navigation
- Shared Navbar across application pages.
- Sidebar navigation.
- Active navigation links.
- Application layout shared between pages.
- Not Found page for invalid routes.

## 🛠️ Technologies Used

- **React.js** – Building the user interface.
- **JavaScript** – Application logic.
- **HTML5** – Page structure.
- **CSS3** – Styling and responsive design.
- **React Router DOM** – Application navigation and routing.
- **Vite** – Development server and build tool.
- **Git & GitHub** – Version control and collaboration.

## 📂 Project Structure

```text
campus-flow/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   └── Sidebar.jsx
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
│   ├── styles/
│   │   ├── Dashboard.css
│   │   └── Layout.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Visual Studio Code (recommended)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/monaelsabbagh/campus-flow.git
```

2. Navigate to the project directory:

```bash
cd campus-flow
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

## 📊 Current Development Status

| Feature | Status |
|---|---|
| Application Routing | Implemented |
| Shared Layout | Implemented |
| Navbar | Implemented |
| Sidebar | Implemented |
| Dashboard UI | Implemented |
| Dashboard Mock Data | Implemented |
| Courses Management | In Progress |
| Tasks Management | In Progress |
| Profile & Settings | In Progress |
| Backend API Integration | Pending |
| Loading and Error Handling | Pending |

**Note:** The Dashboard currently uses temporary mock data. Backend API integration will be added when the backend endpoints are ready.

## 👥 Team Members

This project is developed collaboratively by a team of five students as part of the Human-Computer Interaction (HCI) course.

## 📌 Future Improvements

- Integrate the application with the backend API.
- Replace mock data with real database data.
- Implement full CRUD operations for courses and tasks.
- Add loading, error, and empty states.
- Improve application responsiveness and user experience.

---

**Campus Flow – Organize Your Studies, Manage Your Time, Achieve Your Goals.**
