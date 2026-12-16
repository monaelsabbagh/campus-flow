import "../styles/Dashboard.css";

const stats = [
  {
    title: "Total Courses",
    value: 6,
    icon: "📚",
    color: "purple",
  },
  {
    title: "Total Tasks",
    value: 24,
    icon: "📝",
    color: "blue",
  },
  {
    title: "In Progress",
    value: 8,
    icon: "⏳",
    color: "orange",
  },
  {
    title: "Completed",
    value: 12,
    icon: "✅",
    color: "green",
  },
];

const tasks = [
  {
    title: "Complete React Assignment",
    course: "Web Development",
    date: "Dec 18, 2026",
    priority: "High",
    status: "In Progress",
  },
  {
    title: "Study Database Chapter 3",
    course: "Database",
    date: "Dec 20, 2026",
    priority: "Medium",
    status: "To Do",
  },
  {
    title: "Prepare HCI Presentation",
    course: "Human Computer Interaction",
    date: "Dec 22, 2026",
    priority: "High",
    status: "Completed",
  },
];

function Dashboard() {
  return (
    <div className="dashboard">

      {/* Welcome Section */}
      <div className="welcome-section">
        <div>
          <h1>Welcome back, Mona! 👋</h1>
          <p>Here's what's happening with your studies today.</p>
        </div>

        <div className="today-date">
          <span>📅</span>
          December 16, 2026
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div className="stat-card" key={index}>
            <div className={`stat-icon ${stat.color}`}>
              {stat.icon}
            </div>

            <div>
              <p>{stat.title}</p>
              <h2>{stat.value}</h2>
            </div>
          </div>
        ))}
      </div>

      {/* Main Dashboard Content */}
      <div className="dashboard-grid">

        {/* Task Progress */}
        <section className="dashboard-card">
          <h2>Task Overview</h2>
          <p className="section-description">
            Track your task progress
          </p>

          <div className="progress-item">
            <div className="progress-info">
              <span>To Do</span>
              <span>4 Tasks</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill todo-fill"></div>
            </div>
          </div>

          <div className="progress-item">
            <div className="progress-info">
              <span>In Progress</span>
              <span>8 Tasks</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill doing-fill"></div>
            </div>
          </div>

          <div className="progress-item">
            <div className="progress-info">
              <span>Completed</span>
              <span>12 Tasks</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill completed-fill"></div>
            </div>
          </div>
        </section>

        {/* Upcoming Deadlines */}
        <section className="dashboard-card">
          <h2>Upcoming Deadlines</h2>
          <p className="section-description">
            Don't miss your upcoming tasks
          </p>

          {tasks.map((task, index) => (
            <div className="deadline-item" key={index}>
              <div>
                <h4>{task.title}</h4>
                <p>{task.course}</p>
                <small>{task.date}</small>
              </div>

              <span className={`priority ${task.priority.toLowerCase()}`}>
                {task.priority}
              </span>
            </div>
          ))}
        </section>

      </div>

      {/* Recent Tasks */}
      <section className="dashboard-card recent-section">
        <h2>Recent Tasks</h2>
        <p className="section-description">
          Your recently updated tasks
        </p>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Task Name</th>
                <th>Course</th>
                <th>Due Date</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {tasks.map((task, index) => (
                <tr key={index}>
                  <td>{task.title}</td>
                  <td>{task.course}</td>
                  <td>{task.date}</td>
                  <td>
                    <span className={`priority ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td>
                    <span className={`status ${task.status.toLowerCase().replace(" ", "-")}`}>
                      {task.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}

export default Dashboard;
