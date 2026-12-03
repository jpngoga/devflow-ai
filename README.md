# DevFlow AI

### An AI-Powered Developer Productivity Platform

DevFlow AI is a full-stack web application designed to help developers organize, manage, and streamline their software development workflow. It provides a centralized platform for managing development projects and tasks, with a foundation built for AI-powered developer productivity.

The application uses a modern frontend and backend architecture, combining React and TypeScript with FastAPI and PostgreSQL. Its backend exposes REST API endpoints for authentication, project management, and task management.

DevFlow AI is designed to provide a foundation for a more productive development experience, where developers can manage their work in one place and where AI-powered capabilities can be integrated into the workflow.

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Application Components](#application-components)
- [API Overview](#api-overview)
- [Database](#database)
- [Authentication and Security](#authentication-and-security)
- [Running the Application Locally](#running-the-application-locally)
- [Environment Configuration](#environment-configuration)
- [Docker Setup](#docker-setup)
- [Deployment](#deployment)
- [Project Structure](#project-structure)
- [Development Workflow](#development-workflow)
- [Future Enhancements](#future-enhancements)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

Modern software development involves managing multiple projects, tracking tasks, coordinating development activities, and maintaining efficient workflows.

DevFlow AI aims to simplify these activities by providing a web-based productivity platform with a dedicated frontend, backend API, and database.

The platform is built around three core areas:

1. **User Authentication** — Provides the backend foundation for user account authentication.
2. **Project Management** — Provides API functionality for managing development projects.
3. **Task Management** — Provides API functionality for managing tasks associated with projects.

The application is structured to support further development of AI-assisted productivity features.

## Application Screenshots

The screenshots below provide a visual overview of the current DevFlow AI interface.

### Login
![DevFlow AI login screen](Devflow-ai%20login.png)

### Dashboard
![DevFlow AI dashboard](Deflow-ai%20darshboard.png)

### Project Workspace
![DevFlow AI project workspace](Devflow-project%20workspace.png)

### Task Workspace
![DevFlow AI task workspace](Deflow-ai%20Task%20workspace.png)

---

## Key Features

### 1. User Authentication

DevFlow AI includes a dedicated authentication API.

The backend uses JWT-based authentication and password hashing technologies to support secure authentication workflows.

Authentication-related technologies include:

- JSON Web Tokens (JWT)
- Password hashing with Argon2
- FastAPI authentication endpoints
- Email validation

### 2. Project Management

DevFlow AI includes a project management API that provides a foundation for organizing software development projects.

Projects are managed through dedicated backend endpoints and are associated with the application's data layer.

This project-management foundation can be extended with additional capabilities such as project descriptions, status tracking, deadlines, and collaboration features.

### 3. Task Management

The application includes task-related API routes under the project API namespace.

This provides a foundation for organizing development work into tasks associated with projects.

Potential extensions include task status tracking, priorities, assignments, and progress reporting.

### 4. REST API

The backend is built with FastAPI and exposes REST API endpoints.

The API is designed to support communication between the React frontend and the backend application.

FastAPI also provides API documentation capabilities that can be used during development.

### 5. PostgreSQL Database

DevFlow AI uses PostgreSQL as its relational database.

The application uses SQLAlchemy for database interaction and Alembic for database schema migrations.

PostgreSQL can be run locally or through Docker.

### 6. Containerized Development Environment

DevFlow AI includes a Docker Compose configuration for running the main application components together.

The environment includes:

- PostgreSQL database
- FastAPI backend
- React frontend

Docker Compose manages the services and their dependencies, making local development and testing easier.

### 7. Frontend Application

The frontend is built with React and TypeScript.

It uses Vite for development and production builds, React Router for client-side navigation, and Axios for HTTP communication with the backend.

---

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React |
| Programming Language | TypeScript |
| Frontend Build Tool | Vite |
| Client-side Routing | React Router |
| HTTP Client | Axios |
| Backend | FastAPI |
| Backend Language | Python |
| API Server | Uvicorn |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Database Migrations | Alembic |
| Authentication | JWT |
| Password Hashing | Argon2 |
| Data Validation | Pydantic |
| Containerization | Docker |
| Multi-container Management | Docker Compose |
| Version Control | Git |
| Repository Hosting | GitHub |

---
## Application Screenshots

### 1. Login Interface
Description of the login experience.

![Login](Devflow-ai%20login.png)

### 2. Dashboard
Description of the dashboard.

![Dashboard](Deflow-ai%20darshboard.png)

### 3. Project Workspace
Description of project management.

![Project Workspace](Devflow-project%20workspace.png)

### 4. Task Workspace
Description of task management.

![Task Workspace](Deflow-ai%20Task%20workspace.png)
## System Architecture

DevFlow AI follows a full-stack client-server architecture.


                    Developer / User
                          |
                          v
                React + TypeScript
                    Frontend
                          |
                     Axios HTTP
                          |
                          v
                 FastAPI REST API
                          |
          +---------------+---------------+
          |               |               |
          v               v               v
   Authentication     Projects API     Tasks API
          |               |               |
          +---------------+---------------+
                          |
                          v
                    SQLAlchemy
                          |
                          v
                    PostgreSQL


The frontend communicates with the backend through HTTP requests.

The backend processes API requests, performs application logic, interacts with the database, and returns responses to the frontend.

Docker Compose can orchestrate the frontend, backend, and database services within a local environment.

---

## Application Components

### Frontend

The frontend provides the user-facing application interface.

Its primary technologies are:

- React 19
- TypeScript
- Vite
- React Router
- Axios

The frontend is responsible for displaying application pages, handling user interactions, and communicating with backend API endpoints.

### Backend

The backend provides the application's API and application logic.

It is built with:

- FastAPI
- Python
- SQLAlchemy
- Alembic
- PostgreSQL driver
- Pydantic Settings

The backend includes separate route modules for authentication, projects, and tasks.

### Database

PostgreSQL provides persistent relational data storage.

SQLAlchemy is used for database operations, while Alembic supports database schema versioning and migrations.

---

## API Overview

The backend exposes the following API route groups:

| API Route | Purpose |
|---|---|
| `/` | Returns the application welcome message and running status |
| `/health` | Returns application health information |
| `/api/v1/auth` | Authentication-related endpoints |
| `/api/v1/projects` | Project management endpoints |
| `/api/v1/projects` | Task-related endpoints under the project namespace |

The exact endpoint methods and request payloads are defined in the backend route modules.

### Health Check

The application provides a health endpoint:


GET /health


This endpoint returns information about the application's health, name, and environment.

### API Documentation

When running the FastAPI backend locally, the interactive API documentation is generally available at:


http://localhost:8000/docs


The alternative API documentation interface is generally available at:


http://localhost:8000/redoc


---

## Database

DevFlow AI uses PostgreSQL for relational data persistence.

The database layer is built with:

- PostgreSQL
- SQLAlchemy
- Alembic
- Psycopg

Database migrations are managed through Alembic.

The database configuration is supplied through environment variables rather than being hard-coded into the application.

---

## Authentication and Security

DevFlow AI's backend includes authentication-related technologies intended to support secure account workflows.

These include:

- JWT for token-based authentication
- Argon2 for password hashing
- Email validation
- Environment-based application configuration
- Configurable Cross-Origin Resource Sharing (CORS)

Security-sensitive values, including database credentials and authentication configuration, should be supplied through environment variables.

**Security note:** A production deployment should use strong secrets, HTTPS, restricted CORS origins, secure token handling, and appropriate database access controls.

---

## Running the Application Locally

### Prerequisites

Before running DevFlow AI locally, install:

- Git
- Docker
- Docker Compose
- Node.js and npm (for standalone frontend development)
- Python (for standalone backend development)

### 1. Clone the Repository


git clone https://github.com/jpngoga/devflow-ai.git


Navigate into the project:


cd devflow-ai


### 2. Configure Environment Variables

Create a `.env` file in the project root.

Use the environment variable names expected by the backend configuration and Docker Compose file.

Do not commit secrets or passwords to GitHub.

### 3. Start the Application with Docker Compose

Build and start the application:


docker compose up --build


To run the containers in the background:


docker compose up --build -d


### 4. Access the Application

The Docker Compose configuration maps the following local ports:

| Service | Local URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:8000 |
| API Documentation | http://localhost:8000/docs |
| Backend Health Check | http://localhost:8000/health |
| PostgreSQL | localhost:5433 |

### 5. Stop the Application


docker compose down


To remove the database volume as well:


docker compose down -v


**Warning:** Removing the database volume deletes the PostgreSQL data stored in that Docker volume.

---

## Environment Configuration

DevFlow AI uses environment-based configuration.

The Docker Compose file references database credentials and frontend API configuration through environment variables.

Common configuration variables include:

| Variable | Purpose |
|---|---|
| `POSTGRES_USER` | PostgreSQL username |
| `POSTGRES_PASSWORD` | PostgreSQL password |
| `POSTGRES_DB` | PostgreSQL database name |
| `POSTGRES_HOST` | Database hostname |
| `POSTGRES_PORT` | Database port |
| `CORS_ORIGINS` | Allowed frontend origins |
| `VITE_API_BASE_URL` | Backend API base URL used by the frontend |
| `ENVIRONMENT` | Application environment |

The complete configuration should be checked against the backend settings file before deployment.

---

## Docker Setup

DevFlow AI includes a Docker Compose environment with three services.

### Database Service

The database service uses PostgreSQL 17.

It provides persistent storage through a Docker volume and includes a health check to verify that PostgreSQL is ready.

### Backend Service

The backend service builds from the `backend` directory.

It runs the FastAPI application and communicates with the PostgreSQL database.

### Frontend Service

The frontend service builds from the `frontend` directory.

It serves the frontend application and is configured with the backend API URL at build time.

Docker Compose manages service dependencies and startup.

---

## Deployment

DevFlow AI is structured to support deployment of its frontend and backend as separate services.

The project has been developed with containerized deployment in mind.

Deployment environments may include:

- Render for backend hosting
- Vercel for frontend hosting
- Neon PostgreSQL for managed database hosting
- Docker for local development and containerized execution

Deployment requires the correct configuration of environment variables, API URLs, database connectivity, and CORS settings.

The deployment process should be validated in the target environment before being considered production-ready.

---

## Project Structure

The repository is organized into frontend and backend components.


devflow-ai/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── api/
│   │   │   └── routes/
│   │   │       ├── auth.py
│   │   │       ├── projects.py
│   │   │       └── tasks.py
│   │   └── core/
│   │       └── config.py
│   │
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   ├── package.json
│   ├── vite.config.ts
│   └── Dockerfile
│
├── docker-compose.yml
├── .env
└── README.md


The structure above represents the main application components. Additional files and directories may exist in the repository.

---

## Development Workflow

The development workflow for DevFlow AI includes:

1. Develop frontend features using React and TypeScript.
2. Implement backend functionality using FastAPI.
3. Create or update database models using SQLAlchemy.
4. Manage schema changes with Alembic migrations.
5. Connect frontend components to backend endpoints using Axios.
6. Run the application locally using Docker Compose.
7. Test API behavior and application functionality.
8. Commit and push changes using Git.
9. Deploy the frontend and backend to their respective hosting environments.

---

## Future Enhancements

DevFlow AI is intended to evolve into a more comprehensive AI-powered developer productivity platform.

Potential future enhancements include:

### AI-Assisted Development

- AI-powered code explanations
- AI code review assistance
- AI debugging suggestions
- AI-powered task generation
- AI project planning
- Developer productivity insights

### Advanced Project Management

- Project status dashboards
- Task priorities and deadlines
- Task assignments
- Progress tracking
- Project activity history

### SaaS Capabilities

- Subscription plans
- Usage quotas
- AI usage tracking
- Billing integration
- User account settings

### DevOps and Infrastructure

- Automated CI/CD pipelines
- Automated backend and frontend testing
- Deployment monitoring
- Logging and error tracking
- Infrastructure configuration improvements

These enhancements represent potential development directions and should not be considered implemented features unless they are present in the codebase.

---

## Contributing

Contributions, suggestions, and improvements are welcome.

To contribute:

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Test your changes locally.
5. Commit your changes.
6. Submit a pull request.

Please ensure that changes are tested and that sensitive configuration values are not committed.

---

## License

A license should be added to the repository to define the terms under which the project can be used, modified, and distributed.

---

## Author

**Billy Ngoga**

GitHub: [@jpngoga](https://github.com/jpngoga)

Project Repository: [DevFlow AI](https://github.com/jpngoga/devflow-ai)

---

## Project Summary

DevFlow AI is a full-stack developer productivity platform built with React, TypeScript, FastAPI, and PostgreSQL.

It provides a foundation for user authentication, project management, and task management through a REST API architecture.

With Docker-based development and a modular application structure, DevFlow AI is designed to support continued development toward an AI-powered platform for improving software development workflows.
