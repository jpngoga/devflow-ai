
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getProjects } from "../api/projects";
import {
  createTask,
  getProjectTasks,
  updateTask,
  deleteTask,
} from "../api/tasks";

import type { TaskCreate } from "../api/tasks";
import type { Project } from "../types/project";
import type { Task } from "../types/task";
import "./Tasks.css";


const Tasks = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [projectId, setProjectId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] =
    useState<TaskCreate["priority"]>("medium");
  const [dueDate, setDueDate] = useState("");

  const [editingTaskId, setEditingTaskId] =
    useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPriority, setEditPriority] =
    useState<Task["priority"]>("medium");
  const [editDueDate, setEditDueDate] = useState("");

  // Task search and filtering
  const [searchTerm, setSearchTerm] = useState("");
type StatusFilter = "all" | "pending" | "in_progress" | "completed";

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [projectFilter, setProjectFilter] = useState("all");


const filteredTasks = tasks.filter((task) => {
  const matchesSearch =
    task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (task.description ?? "").toLowerCase().includes(searchTerm.toLowerCase());

  const matchesStatus =
    statusFilter === "all" || task.status === statusFilter;

  const matchesPriority =
    priorityFilter === "all" || task.priority === priorityFilter;

  const matchesProject =
    projectFilter === "all" ||
    String(task.project_id) === projectFilter;

  return (
    matchesSearch &&
    matchesStatus &&
    matchesPriority &&
    matchesProject
  );
});


  useEffect(() => {
    const loadTasks = async () => {
      try {
        setLoading(true);
        setError("");

        const projectList = await getProjects();
        setProjects(projectList);

        const taskLists = await Promise.all(
          projectList.map((project) =>
            getProjectTasks(project.id)
          )
        );

        setTasks(taskLists.flat());
      } catch {
        setError("Unable to load tasks. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, []);

  const handleCreateTask = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!projectId || !title.trim()) {
      setError("Please select a project and enter a task title.");
      return;
    }

    try {
      const newTask = await createTask(Number(projectId), {
        title: title.trim(),
        description: description.trim() || null,
        status: "pending",
        priority,
        due_date: dueDate || null,
      });

      setTasks((currentTasks) => [...currentTasks, newTask]);

      setTitle("");
      setDescription("");
      setPriority("medium");
      setDueDate("");

      setSuccess("Task created successfully!");
    } catch {
      setError("Unable to create task. Please try again.");
    }
  };

  const handleEditTask = async (
    task: Task,
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!editTitle.trim()) {
      setError("Task title cannot be empty.");
      return;
    }

    try {
      const updatedTask = await updateTask(
        task.project_id,
        task.id,
        {
          title: editTitle.trim(),
          description: editDescription.trim() || null,
          priority: editPriority,
          due_date: editDueDate || null,
        }
      );

      setTasks((currentTasks) =>
        currentTasks.map((item) =>
          item.id === updatedTask.id ? updatedTask : item
        )
      );

      setEditingTaskId(null);
      setSuccess("Task updated successfully!");
    } catch {
      setError("Unable to update task.");
    }
  };

  const handleStatusChange = async (
    task: Task,
    newStatus: Task["status"]
  ) => {
    setError("");
    setSuccess("");

    try {
      const updatedTask = await updateTask(
        task.project_id,
        task.id,
        { status: newStatus }
      );

      setTasks((currentTasks) =>
        currentTasks.map((item) =>
          item.id === updatedTask.id ? updatedTask : item
        )
      );

      setSuccess("Task status updated successfully!");
    } catch {
      setError("Unable to update task status.");
    }
  };

  const handleDeleteTask = async (task: Task) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${task.title}"?`
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await deleteTask(task.project_id, task.id);

      setTasks((currentTasks) =>
        currentTasks.filter((item) => item.id !== task.id)
      );

      setSuccess("Task deleted successfully!");
    } catch {
      setError("Unable to delete task.");
    }
  };


  if (loading) {
    return (
      <div className="tasks-loading">
        <div className="loading-spinner" />
        <p>Loading your tasks...</p>
      </div>
    );
  }

  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "in_progress"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "pending"
  ).length;

  return (
    <div className="tasks-page">
      <header className="page-header">
        <div>
          <span className="eyebrow">WORK MANAGEMENT</span>
          <h1>My Tasks</h1>
          <p>Organize, manage and track your development work.</p>
        </div>

        <Link to="/projects" className="primary-button">
          View Projects
        </Link>
      </header>

      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}

      {success && (
        <div className="success-message" role="status">
          {success}
        </div>
      )}

      <section className="task-stats-grid">
        <article className="task-stat-card">
          <span>Total Tasks</span>
          <strong>{tasks.length}</strong>
          <small>Across all projects</small>
        </article>

        <article className="task-stat-card">
          <span>Pending</span>
          <strong>{pendingTasks}</strong>
          <small>Waiting to be started</small>
        </article>

        <article className="task-stat-card">
          <span>In Progress</span>
          <strong>{inProgressTasks}</strong>
          <small>Currently underway</small>
        </article>

        <article className="task-stat-card">
          <span>Completed</span>
          <strong>{completedTasks}</strong>
          <small>Successfully finished</small>
        </article>
      </section>

      <section className="dashboard-panel task-create-panel">
        <div className="section-heading">
          <div>
            <h2>Create a New Task</h2>
            <p>Add a task to one of your projects.</p>
          </div>
        </div>

        {projects.length === 0 ? (
          <div className="empty-state">
            <h3>No projects available</h3>
            <p>Create a project before adding tasks.</p>
            <Link to="/projects" className="text-link">
              Create a project
            </Link>
          </div>
        ) : (
          <form
            className="task-form"
            onSubmit={handleCreateTask}
          >
            <div className="task-form-grid">
              <div className="form-group">
                <label htmlFor="task-project">Project</label>
                <select
                  id="task-project"
                  value={projectId}
                  onChange={(event) =>
                    setProjectId(event.target.value)
                  }
                  required
                >
                  <option value="">Select a project</option>
                  {projects.map((project) => (
                    <option
                      key={project.id}
                      value={project.id}
                    >
                      {project.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="task-title">Task Title</label>
                <input
                  id="task-title"
                  value={title}
                  onChange={(event) =>
                    setTitle(event.target.value)
                  }
                  placeholder="e.g. Build authentication API"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="task-priority">Priority</label>
                <select
                  id="task-priority"
                  value={priority}
                  onChange={(event) =>
                    setPriority(
                      event.target.value as TaskCreate["priority"]
                    )
                  }
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="task-due-date">Due Date</label>
                <input
                  id="task-due-date"
                  type="date"
                  value={dueDate}
                  onChange={(event) =>
                    setDueDate(event.target.value)
                  }
                />
              </div>

              <div className="form-group task-description-field">
                <label htmlFor="task-description">
                  Description
                </label>
                <textarea
                  id="task-description"
                  value={description}
                  onChange={(event) =>
                    setDescription(event.target.value)
                  }
                  placeholder="Describe what needs to be done..."
                />
              </div>
            </div>

            <button type="submit" className="primary-button">
              + Create Task
            </button>
          </form>
        )}
      </section>

      <section className="tasks-list-section">

        <div className="section-heading tasks-list-heading">
          <div>
            <h2>All Tasks</h2>
            <p>Review and manage your tasks.</p>
          </div>
          <span className="project-count">
            {tasks.length} {tasks.length === 1 ? "Task" : "Tasks"}
          </span>
        </div>


<div className="task-filters">
  <input
    type="text"
    className="task-search-input"
    placeholder="Search tasks..."
    value={searchTerm}
    onChange={(event) => setSearchTerm(event.target.value)}
  />

  <select
    className="status-filter"
    value={statusFilter}
    onChange={(event) =>
      setStatusFilter(event.target.value as StatusFilter)
    }
  >
    <option value="all">All Statuses</option>
    <option value="pending">Pending</option>
    <option value="in_progress">In Progress</option>
    <option value="completed">Completed</option>
  </select>

  <select
    className="status-filter"
    value={priorityFilter}
    onChange={(event) => setPriorityFilter(event.target.value)}
  >
    <option value="all">All Priorities</option>
    <option value="low">Low</option>
    <option value="medium">Medium</option>
    <option value="high">High</option>
  </select>

  <select
    className="status-filter"
    value={projectFilter}
    onChange={(event) => setProjectFilter(event.target.value)}
  >
    <option value="all">All Projects</option>
    {projects.map((project) => (
      <option key={project.id} value={String(project.id)}>
        {project.name}
      </option>
    ))}
  </select>
</div>



        {filteredTasks.length === 0 ? (
          <div className="dashboard-panel empty-state">
            <span>✓</span>
            <h3>
  {tasks.length === 0 ? "No tasks yet" : "No matching tasks"}
</h3>
<p>
  {tasks.length === 0
    ? "Create your first task to start organizing your work."
    : "Try changing your search or filters."}
</p>
          </div>
        ) : (
          <div className="tasks-grid">
            {filteredTasks.map((task) => {
              const project = projects.find(
                (item) => item.id === task.project_id
              );

              const isEditing = editingTaskId === task.id;

              return (
                <article className="task-card" key={task.id}>
                  {isEditing ? (
                    <form
                      className="task-edit-form"
                      onSubmit={(event) =>
                        handleEditTask(task, event)
                      }
                    >
                      <div className="task-card-heading">
                        <h3>Edit Task</h3>
                        <span className="project-id">
                          #{task.id}
                        </span>
                      </div>

                      <div className="form-group">
                        <label>Task Title</label>
                        <input
                          value={editTitle}
                          onChange={(event) =>
                            setEditTitle(event.target.value)
                          }
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label>Description</label>
                        <textarea
                          value={editDescription}
                          onChange={(event) =>
                            setEditDescription(event.target.value)
                          }
                        />
                      </div>

                      <div className="task-form-grid">
                        <div className="form-group">
                          <label>Priority</label>
                          <select
                            value={editPriority}
                            onChange={(event) =>
                              setEditPriority(
                                event.target.value as Task["priority"]
                              )
                            }
                          >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                          </select>
                        </div>

                        <div className="form-group">
                          <label>Due Date</label>
                          <input
                            type="date"
                            value={editDueDate}
                            onChange={(event) =>
                              setEditDueDate(event.target.value)
                            }
                          />
                        </div>
                      </div>

                      <div className="project-actions">
                        <button
                          type="submit"
                          className="primary-button"
                        >
                          Save Changes
                        </button>

                        <button
                          type="button"
                          className="secondary-button"
                          onClick={() => setEditingTaskId(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <div className="task-card-top">
                        <span className="task-project-label">
                          {project?.name || "Unknown project"}
                        </span>
                        <span className="project-id">
                          #{task.id}
                        </span>
                      </div>

                      <h3 className="task-card-title">
                        {task.title}
                      </h3>

                      <p className="task-card-description">
                        {task.description || "No description provided."}
                      </p>

                      <div className="task-labels">
                        <span
                          className={`status-badge ${task.status}`}
                        >
                          {task.status.replace("_", " ")}
                        </span>

                        <span
                          className={`priority-badge ${task.priority}`}
                        >
                          {task.priority} priority
                        </span>
                      </div>

                      <div className="task-status-control">
                        <label htmlFor={`status-${task.id}`}>
                          Update Status
                        </label>
                        <select
                          id={`status-${task.id}`}
                          value={task.status}
                          onChange={(event) =>
                            handleStatusChange(
                              task,
                              event.target.value as Task["status"]
                            )
                          }
                        >
                          <option value="pending">Pending</option>
                          <option value="in_progress">
                            In Progress
                          </option>
                          <option value="completed">Completed</option>
                        </select>
                      </div>

                      <div className="task-card-footer">
                        <span>
                          Due:{" "}
                          {task.due_date
                            ? task.due_date.slice(0, 10)
                            : "Not set"}
                        </span>

                        <div className="project-actions">
                          <button
                            type="button"
                            className="secondary-button"
                            onClick={() => {
                              setEditingTaskId(task.id);
                              setEditTitle(task.title);
                              setEditDescription(
                                task.description || ""
                              );
                              setEditPriority(task.priority);
                              setEditDueDate(
                                task.due_date?.slice(0, 10) || ""
                              );
                            }}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            className="danger-button"
                            onClick={() => handleDeleteTask(task)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default Tasks;
