from test_projects import get_auth_headers

def get_auth_headers(client, email):
    client.post(
        "/api/v1/auth/register",
        json={
            "email": email,
            "password": "SecurePass123!",
        },
    )

    response = client.post(
        "/api/v1/auth/login",
        data={
            "username": email,
            "password": "SecurePass123!",
        },
    )

    assert response.status_code == 200

    token = response.json()["access_token"]

    return {
        "Authorization": f"Bearer {token}",
    }

def test_create_task_success(client):
    headers = get_auth_headers(
        client,
        "taskuser@example.com",
    )

    # Create a project for the task.
    project_response = client.post(
        "/api/v1/projects/",
        headers=headers,
        json={
            "name": "DevFlow AI",
            "description": "Developer productivity platform",
        },
    )

    assert project_response.status_code == 201

    project_id = project_response.json()["id"]

    # Create a task inside the project.
    response = client.post(
        f"/api/v1/projects/{project_id}/tasks/",
        headers=headers,
        json={
            "title": "Implement Tasks API",
            "description": "Test task creation",
            "status": "in_progress",
            "priority": "high",
        },
    )

    assert response.status_code == 201

    data = response.json()

    assert data["project_id"] == project_id
    assert data["title"] == "Implement Tasks API"
    assert data["description"] == "Test task creation"
    assert data["status"] == "in_progress"
    assert data["priority"] == "high"
    assert "id" in data
    assert "created_at" in data



    
def test_get_project_tasks_success(client):
    headers = get_auth_headers(
        client,
        "listtasks@example.com",
    )

    # Create a project.
    project_response = client.post(
        "/api/v1/projects/",
        headers=headers,
        json={
            "name": "Tasks Test Project",
            "description": "Testing task retrieval",
        },
    )

    assert project_response.status_code == 201

    project_id = project_response.json()["id"]

    # Create two tasks.
    task_titles = [
        "Build authentication",
        "Implement task management",
    ]

    for title in task_titles:
        task_response = client.post(
            f"/api/v1/projects/{project_id}/tasks/",
            headers=headers,
            json={
                "title": title,
                "description": "Automated test task",
                "status": "pending",
                "priority": "medium",
            },
        )

        assert task_response.status_code == 201

    # Retrieve all tasks belonging to the project.
    response = client.get(
        f"/api/v1/projects/{project_id}/tasks/",
        headers=headers,
    )

    assert response.status_code == 200

    data = response.json()

    assert len(data) == 2

    returned_titles = {
        task["title"] for task in data
    }

    assert returned_titles == set(task_titles)

    for task in data:
        assert task["project_id"] == project_id



def test_get_single_task_success(client):
    headers = get_auth_headers(
        client,
        "singletask@example.com",
    )

    # Create a project.
    project_response = client.post(
        "/api/v1/projects/",
        headers=headers,
        json={
            "name": "Single Task Project",
            "description": "Testing individual task retrieval",
        },
    )

    assert project_response.status_code == 201

    project_id = project_response.json()["id"]

    # Create a task.
    task_response = client.post(
        f"/api/v1/projects/{project_id}/tasks/",
        headers=headers,
        json={
            "title": "Implement JWT authentication",
            "description": "Secure API endpoints using JWT",
            "status": "in_progress",
            "priority": "high",
        },
    )

    assert task_response.status_code == 201

    task_id = task_response.json()["id"]

    # Retrieve the individual task.
    response = client.get(
        f"/api/v1/projects/{project_id}/tasks/{task_id}",
        headers=headers,
    )

    assert response.status_code == 200

    data = response.json()

    assert data["id"] == task_id
    assert data["project_id"] == project_id
    assert data["title"] == "Implement JWT authentication"
    assert data["description"] == "Secure API endpoints using JWT"
    assert data["status"] == "in_progress"
    assert data["priority"] == "high"



def test_update_task_success(client):
    headers = get_auth_headers(
        client,
        "updatetask@example.com",
    )

    # Create a project.
    project_response = client.post(
        "/api/v1/projects/",
        headers=headers,
        json={
            "name": "Update Task Project",
            "description": "Testing task updates",
        },
    )

    assert project_response.status_code == 201

    project_id = project_response.json()["id"]

    # Create a task.
    task_response = client.post(
        f"/api/v1/projects/{project_id}/tasks/",
        headers=headers,
        json={
            "title": "Original task title",
            "description": "Original description",
            "status": "pending",
            "priority": "low",
        },
    )

    assert task_response.status_code == 201

    task_id = task_response.json()["id"]

    # Update the task.
    update_response = client.patch(
        f"/api/v1/projects/{project_id}/tasks/{task_id}",
        headers=headers,
        json={
            "title": "Updated task title",
            "description": "Updated task description",
            "status": "completed",
            "priority": "high",
        },
    )

    assert update_response.status_code == 200

    data = update_response.json()

    assert data["id"] == task_id
    assert data["title"] == "Updated task title"
    assert data["description"] == "Updated task description"
    assert data["status"] == "completed"
    assert data["priority"] == "high"

    # Retrieve the task to verify the changes persisted.
    get_response = client.get(
        f"/api/v1/projects/{project_id}/tasks/{task_id}",
        headers=headers,
    )

    assert get_response.status_code == 200
    assert get_response.json()["title"] == "Updated task title"
    assert get_response.json()["status"] == "completed"



def test_delete_task_success(client):
    headers = get_auth_headers(
        client,
        "deletetask@example.com",
    )

    # Create a project.
    project_response = client.post(
        "/api/v1/projects/",
        headers=headers,
        json={
            "name": "Delete Task Project",
            "description": "Testing task deletion",
        },
    )

    assert project_response.status_code == 201

    project_id = project_response.json()["id"]

    # Create a task.
    task_response = client.post(
        f"/api/v1/projects/{project_id}/tasks/",
        headers=headers,
        json={
            "title": "Task to delete",
            "description": "This task will be deleted",
            "status": "pending",
            "priority": "medium",
        },
    )

    assert task_response.status_code == 201

    task_id = task_response.json()["id"]

    # Delete the task.
    delete_response = client.delete(
        f"/api/v1/projects/{project_id}/tasks/{task_id}",
        headers=headers,
    )

    assert delete_response.status_code == 204

    # Verify that the task no longer exists.
    get_response = client.get(
        f"/api/v1/projects/{project_id}/tasks/{task_id}",
        headers=headers,
    )

    assert get_response.status_code == 404
    assert get_response.json()["detail"] == "Task not found"



def test_user_cannot_access_another_users_tasks(client):
    # Authenticate the project owner.
    owner_headers = get_auth_headers(
        client,
        "taskowner@example.com",
    )

    # Authenticate another user.
    other_headers = get_auth_headers(
        client,
        "othertaskuser@example.com",
    )

    # Owner creates a project.
    project_response = client.post(
        "/api/v1/projects/",
        headers=owner_headers,
        json={
            "name": "Private Task Project",
            "description": "Only the owner can access this project",
        },
    )

    assert project_response.status_code == 201

    project_id = project_response.json()["id"]

    # Owner creates a task.
    task_response = client.post(
        f"/api/v1/projects/{project_id}/tasks/",
        headers=owner_headers,
        json={
            "title": "Confidential project task",
            "description": "This task belongs to the project owner",
            "status": "pending",
            "priority": "high",
        },
    )

    assert task_response.status_code == 201

    task_id = task_response.json()["id"]

    # Another user attempts to list the project's tasks.
    list_response = client.get(
        f"/api/v1/projects/{project_id}/tasks/",
        headers=other_headers,
    )

    assert list_response.status_code == 404

    # Another user attempts to retrieve the task.
    get_response = client.get(
        f"/api/v1/projects/{project_id}/tasks/{task_id}",
        headers=other_headers,
    )

    assert get_response.status_code == 404

    # Another user attempts to update the task.
    patch_response = client.patch(
        f"/api/v1/projects/{project_id}/tasks/{task_id}",
        headers=other_headers,
        json={
            "title": "Unauthorized task modification",
        },
    )

    assert patch_response.status_code == 404

    # Another user attempts to delete the task.
    delete_response = client.delete(
        f"/api/v1/projects/{project_id}/tasks/{task_id}",
        headers=other_headers,
    )

    assert delete_response.status_code == 404

    # Another user attempts to create a task in the private project.
    create_response = client.post(
        f"/api/v1/projects/{project_id}/tasks/",
        headers=other_headers,
        json={
            "title": "Unauthorized task",
            "description": "This should not be created",
        },
    )

    assert create_response.status_code == 404

    # Confirm the original owner can still access the task.
    owner_check = client.get(
        f"/api/v1/projects/{project_id}/tasks/{task_id}",
        headers=owner_headers,
    )

    assert owner_check.status_code == 200
    assert owner_check.json()["title"] == "Confidential project task"



def test_invalid_task_updates_are_rejected(client):
    headers = get_auth_headers(
        client,
        "invalidtask@example.com",
    )

    # Create a project.
    project_response = client.post(
        "/api/v1/projects/",
        headers=headers,
        json={
            "name": "Validation Test Project",
            "description": "Testing invalid task updates",
        },
    )

    assert project_response.status_code == 201

    project_id = project_response.json()["id"]

    # Create a task.
    task_response = client.post(
        f"/api/v1/projects/{project_id}/tasks/",
        headers=headers,
        json={
            "title": "Original task",
            "description": "Task for validation testing",
            "status": "pending",
            "priority": "medium",
        },
    )

    assert task_response.status_code == 201

    task_id = task_response.json()["id"]

    task_url = (
        f"/api/v1/projects/{project_id}/tasks/{task_id}"
    )

    # An empty update must be rejected.
    empty_response = client.patch(
        task_url,
        headers=headers,
        json={},
    )

    assert empty_response.status_code == 400

    # A null title must be rejected.
    null_title_response = client.patch(
        task_url,
        headers=headers,
        json={"title": None},
    )

    assert null_title_response.status_code == 422

    # An invalid status must be rejected.
    invalid_status_response = client.patch(
        task_url,
        headers=headers,
        json={"status": "invalid_status"},
    )

    assert invalid_status_response.status_code == 422

    # An invalid priority must be rejected.
    invalid_priority_response = client.patch(
        task_url,
        headers=headers,
        json={"priority": "urgent"},
    )

    assert invalid_priority_response.status_code == 422

    # Confirm the original task remains unchanged.
    get_response = client.get(
        task_url,
        headers=headers,
    )

    assert get_response.status_code == 200

    data = get_response.json()

    assert data["title"] == "Original task"
    assert data["status"] == "pending"
    assert data["priority"] == "medium"
