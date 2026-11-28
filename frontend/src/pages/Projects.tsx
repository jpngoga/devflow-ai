
import { useEffect, useState } from "react";
import {
  createProject,
  getProjects,
  updateProject,
  deleteProject,
} from "../api/projects";
import type { Project } from "../types/project";

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadProjects = async () => {
    try {
      setError("");
      const data = await getProjects();
      setProjects(data);
    } catch {
      setError("Unable to load projects.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadProjects();
  }, []);

  const handleCreateProject = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!name.trim()) {
      setError("Project name is required.");
      return;
    }

    try {
      setSubmitting(true);

      const newProject = await createProject({
        name: name.trim(),
        description: description.trim() || null,
      });

      setProjects((current) => [...current, newProject]);
      setName("");
      setDescription("");
      setSuccess("Project created successfully.");
    } catch {
      setError("Unable to create project.");
    } finally {
      setSubmitting(false);
    }
  };

  const startEditing = (project: Project) => {
    setEditingId(project.id);
    setEditName(project.name);
    setEditDescription(project.description || "");
    setError("");
    setSuccess("");
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditName("");
    setEditDescription("");
  };

  const handleUpdateProject = async (
    event: React.FormEvent<HTMLFormElement>,
    projectId: number
  ) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!editName.trim()) {
      setError("Project name is required.");
      return;
    }

    try {
      setSubmitting(true);

      const updatedProject = await updateProject(projectId, {
        name: editName.trim(),
        description: editDescription.trim() || null,
      });

      setProjects((current) =>
        current.map((project) =>
          project.id === projectId ? updatedProject : project
        )
      );

      cancelEditing();
      setSuccess("Project updated successfully.");
    } catch {
      setError("Unable to update project.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProject = async (projectId: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project? Its associated tasks will also be deleted."
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await deleteProject(projectId);

      setProjects((current) =>
        current.filter((project) => project.id !== projectId)
      );

      setSuccess("Project deleted successfully.");
    } catch {
      setError("Unable to delete project.");
    }
  };

  return (
    <main className="projects-page">
      <header className="page-header">
        <div>
          <span className="eyebrow">WORKSPACE MANAGEMENT</span>
          <h1>My Projects</h1>
          <p>Organize, manage and track your development projects.</p>
        </div>
      </header>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <section className="dashboard-panel project-create-panel">
        <div className="section-heading">
          <div>
            <h2>Create a New Project</h2>
            <p>Start organizing your next development project.</p>
          </div>
          <span className="stat-icon purple">+</span>
        </div>

        <form className="project-form" onSubmit={handleCreateProject}>
          <div className="form-group">
            <label htmlFor="project-name">Project name</label>
            <input
              id="project-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={150}
              placeholder="e.g. E-commerce Platform"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="project-description">Description</label>
            <textarea
              id="project-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="What are you building?"
              rows={3}
            />
          </div>

          <button
            className="primary-button form-submit"
            type="submit"
            disabled={submitting}
          >
            {submitting ? "Creating..." : "+ Create Project"}
          </button>
        </form>
      </section>

      <section className="projects-list-section">
        <div className="section-heading projects-heading">
          <div>
            <h2>All Projects</h2>
            <p>You currently have {projects.length} projects.</p>
          </div>
          <span className="project-count">{projects.length} Projects</span>
        </div>

        {loading ? (
          <div className="dashboard-panel">
            <p>Loading projects...</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="dashboard-panel empty-state">
            <span>▣</span>
            <h3>No projects found</h3>
            <p>Create your first project to get started.</p>
          </div>
        ) : (
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.id}>
                {editingId === project.id ? (
                  <form
                    className="project-form"
                    onSubmit={(event) =>
                      handleUpdateProject(event, project.id)
                    }
                  >
                    <h3>Edit Project</h3>

                    <div className="form-group">
                      <label htmlFor={`edit-name-${project.id}`}>
                        Project name
                      </label>
                      <input
                        id={`edit-name-${project.id}`}
                        value={editName}
                        onChange={(event) =>
                          setEditName(event.target.value)
                        }
                        maxLength={150}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor={`edit-description-${project.id}`}>
                        Description
                      </label>
                      <textarea
                        id={`edit-description-${project.id}`}
                        value={editDescription}
                        onChange={(event) =>
                          setEditDescription(event.target.value)
                        }
                        rows={3}
                      />
                    </div>

                    <div className="project-actions">
                      <button
                        className="primary-button"
                        type="submit"
                        disabled={submitting}
                      >
                        {submitting ? "Saving..." : "Save Changes"}
                      </button>

                      <button
                        className="secondary-button"
                        type="button"
                        onClick={cancelEditing}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="project-card-top">
                      <div className="project-avatar">
                        {project.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="project-id">#{project.id}</span>
                    </div>

                    <h3>{project.name}</h3>
                    <p>
                      {project.description || "No description provided."}
                    </p>

                    <div className="project-card-footer">
                      <span>Project workspace</span>

                      <div className="project-actions">
                        <button
                          className="secondary-button"
                          type="button"
                          onClick={() => startEditing(project)}
                        >
                          Edit
                        </button>

                        <button
                          className="danger-button"
                          type="button"
                          onClick={() => handleDeleteProject(project.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default Projects;
