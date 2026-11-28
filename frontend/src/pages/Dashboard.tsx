
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getProjects } from "../api/projects";
import { getProjectTasks } from "../api/tasks";
import type { Project } from "../types/project";
import type { Task } from "../types/task";

const Dashboard = () => {
  const { user } = useAuth();

  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const projectData = await getProjects();
        setProjects(projectData);

        const taskGroups = await Promise.all(
          projectData.map((project) => getProjectTasks(project.id))
        );

        setTasks(taskGroups.flat());
      } catch {
        setError("Unable to load dashboard data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "pending"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "in_progress"
  ).length;

  const completionRate =
    tasks.length > 0
      ? Math.round((completedTasks / tasks.length) * 100)
      : 0;

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner" />
        <p>Loading your workspace...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="page-header">
        <div>
          <span className="eyebrow">WORKSPACE OVERVIEW</span>
          <h1>Welcome back{user?.email ? `, ${user.email.split("@")[0]}` : ""}!</h1>
          <p>Here's what's happening with your development projects.</p>
        </div>

        <Link to="/projects" className="primary-button">
          + New Project
        </Link>
      </header>

      {error && <div className="error-message">{error}</div>}

      <section className="stats-grid">
        <article className="stat-card">
          <div className="stat-card-top">
            <span>Total Projects</span>
            <span className="stat-icon purple">▣</span>
          </div>
          <strong>{projects.length}</strong>
          <small>Your development workspace</small>
        </article>

        <article className="stat-card">
          <div className="stat-card-top">
            <span>Total Tasks</span>
            <span className="stat-icon blue">✓</span>
          </div>
          <strong>{tasks.length}</strong>
          <small>Across all your projects</small>
        </article>

        <article className="stat-card">
          <div className="stat-card-top">
            <span>In Progress</span>
            <span className="stat-icon orange">↗</span>
          </div>
          <strong>{inProgressTasks}</strong>
          <small>Tasks currently underway</small>
        </article>

        <article className="stat-card">
          <div className="stat-card-top">
            <span>Completed</span>
            <span className="stat-icon green">✓</span>
          </div>
          <strong>{completedTasks}</strong>
          <small>Tasks successfully finished</small>
        </article>
      </section>

      <section className="dashboard-panel progress-panel">
        <div className="section-heading">
          <div>
            <h2>Overall Task Progress</h2>
            <p>Your completion rate across all projects</p>
          </div>
          <strong className="completion-rate">{completionRate}%</strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${completionRate}%` }}
          />
        </div>

        <div className="progress-legend">
          <span>{completedTasks} completed</span>
          <span>{inProgressTasks} in progress</span>
          <span>{pendingTasks} pending</span>
        </div>
      </section>

      <div className="dashboard-columns">
        <section className="dashboard-panel">
          <div className="section-heading">
            <div>
              <h2>Your Projects</h2>
              <p>Manage your development workspace</p>
            </div>
            <Link to="/projects" className="text-link">
              View all
            </Link>
          </div>

          {projects.length === 0 ? (
            <div className="empty-state">
              <span>▣</span>
              <h3>No projects yet</h3>
              <p>Create your first project to get started.</p>
              <Link to="/projects" className="text-link">
                Create a project
              </Link>
            </div>
          ) : (
            <div className="project-list">
              {projects.map((project) => (
                <article className="project-item" key={project.id}>
                  <div className="project-avatar">
                    {project.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="project-details">
                    <h3>{project.name}</h3>
                    <p>
                      {project.description || "No description provided."}
                    </p>
                  </div>

                  <span className="project-id">#{project.id}</span>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="dashboard-panel">
          <div className="section-heading">
            <div>
              <h2>Recent Tasks</h2>
              <p>Keep track of your work</p>
            </div>
            <Link to="/tasks" className="text-link">
              View all
            </Link>
          </div>

          {tasks.length === 0 ? (
            <div className="empty-state">
              <span>✓</span>
              <h3>No tasks yet</h3>
              <p>Your tasks will appear here.</p>
              <Link to="/tasks" className="text-link">
                Create a task
              </Link>
            </div>
          ) : (
            <div className="task-list">
              {tasks.slice(0, 5).map((task) => (
                <article className="task-item" key={task.id}>
                  <div className="task-details">
                    <h3>{task.title}</h3>
                    <p>{task.description || "No description"}</p>
                    <span className="task-project">
                      {projects.find(
                        (project) => project.id === task.project_id
                      )?.name || "Unknown project"}
                    </span>
                  </div>

                  <div className="task-labels">
                    <span className={`status-badge ${task.status}`}>
                      {task.status.replace("_", " ")}
                    </span>
                    <span className={`priority-badge ${task.priority}`}>
                      {task.priority}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
