
def get_auth_headers(client, email):
    # Register a test user.
    client.post(
        "/api/v1/auth/register",
        json={
            "email": email,
            "password": "SecurePass123!"
        },
    )

    # Authenticate the user.
    response = client.post(
        "/api/v1/auth/login",
        data={
            "username": email,
            "password": "SecurePass123!"
        },
    )

    assert response.status_code == 200

    token = response.json()["access_token"]

    return {
        "Authorization": f"Bearer {token}"
    }


def test_create_project_success(client):
    headers = get_auth_headers(
        client,
        "projectuser@example.com",
    )

    response = client.post(
        "/api/v1/projects/",
        headers=headers,
        json={
            "name": "DevFlow AI",
            "description": "Developer productivity platform",
        },
    )

    assert response.status_code == 201

    data = response.json()

    assert data["name"] == "DevFlow AI"
    assert data["description"] == "Developer productivity platform"
    assert "id" in data
    assert "owner_id" in data





def test_get_projects_success(client):
    headers = get_auth_headers(
        client,
        "listuser@example.com",
    )

    # Create two projects.
    client.post(
        "/api/v1/projects/",
        headers=headers,
        json={
            "name": "Project One",
            "description": "First test project",
        },
    )

    client.post(
        "/api/v1/projects/",
        headers=headers,
        json={
            "name": "Project Two",
            "description": "Second test project",
        },
    )

    # Retrieve the user's projects.
    response = client.get(
        "/api/v1/projects/",
        headers=headers,
    )

    assert response.status_code == 200

    data = response.json()

    assert len(data) == 2
    assert data[0]["name"] == "Project One"
    assert data[1]["name"] == "Project Two"



def test_get_single_project_success(client):
    headers = get_auth_headers(
        client,
        "singleproject@example.com",
    )

    # Create a project.
    create_response = client.post(
        "/api/v1/projects/",
        headers=headers,
        json={
            "name": "DevFlow AI Platform",
            "description": "Full-stack development project",
        },
    )

    assert create_response.status_code == 201

    project_id = create_response.json()["id"]

    # Retrieve the project by ID.
    response = client.get(
        f"/api/v1/projects/{project_id}",
        headers=headers,
    )

    assert response.status_code == 200

    data = response.json()

    assert data["id"] == project_id
    assert data["name"] == "DevFlow AI Platform"
    assert data["description"] == "Full-stack development project"


def test_update_project_success(client):
    headers = get_auth_headers(
        client,
        "updateproject@example.com",
    )

    # Create a project.
    create_response = client.post(
        "/api/v1/projects/",
        headers=headers,
        json={
            "name": "Original Project",
            "description": "Original description",
        },
    )

    assert create_response.status_code == 201

    project_id = create_response.json()["id"]

    # Update the project.
    update_response = client.patch(
        f"/api/v1/projects/{project_id}",
        headers=headers,
        json={
            "name": "Updated DevFlow AI",
            "description": "Updated project description",
        },
    )

    assert update_response.status_code == 200

    data = update_response.json()

    assert data["name"] == "Updated DevFlow AI"
    assert data["description"] == "Updated project description"
    assert data["id"] == project_id

    # Retrieve the project again to verify persistence.
    get_response = client.get(
        f"/api/v1/projects/{project_id}",
        headers=headers,
    )

    assert get_response.status_code == 200
    assert get_response.json()["name"] == "Updated DevFlow AI"


def test_delete_project_success(client):
    headers = get_auth_headers(
        client,
        "deleteproject@example.com",
    )

    # Create a project.
    create_response = client.post(
        "/api/v1/projects/",
        headers=headers,
        json={
            "name": "Project to Delete",
            "description": "This project will be deleted",
        },
    )

    assert create_response.status_code == 201

    project_id = create_response.json()["id"]

    # Delete the project.
    delete_response = client.delete(
        f"/api/v1/projects/{project_id}",
        headers=headers,
    )

    assert delete_response.status_code == 204

    # Verify that the project no longer exists.
    get_response = client.get(
        f"/api/v1/projects/{project_id}",
        headers=headers,
    )

    assert get_response.status_code == 404
    assert get_response.json()["detail"] == "Project not found"


def test_user_cannot_access_another_users_project(client):
    # Create and authenticate the project owner.
    owner_headers = get_auth_headers(
        client,
        "owner@example.com",
    )

    # Create and authenticate a different user.
    other_headers = get_auth_headers(
        client,
        "otheruser@example.com",
    )

    # Owner creates a project.
    create_response = client.post(
        "/api/v1/projects/",
        headers=owner_headers,
        json={
            "name": "Private Project",
            "description": "Only the owner should access this",
        },
    )

    assert create_response.status_code == 201

    project_id = create_response.json()["id"]

    # The other user attempts to retrieve the project.
    get_response = client.get(
        f"/api/v1/projects/{project_id}",
        headers=other_headers,
    )

    assert get_response.status_code == 404

    # The other user attempts to update the project.
    patch_response = client.patch(
        f"/api/v1/projects/{project_id}",
        headers=other_headers,
        json={"name": "Unauthorized Change"},
    )

    assert patch_response.status_code == 404

    # The other user attempts to delete the project.
    delete_response = client.delete(
        f"/api/v1/projects/{project_id}",
        headers=other_headers,
    )

    assert delete_response.status_code == 404

    # Confirm the original owner can still access the project.
    owner_check = client.get(
        f"/api/v1/projects/{project_id}",
        headers=owner_headers,
    )

    assert owner_check.status_code == 200
    assert owner_check.json()["name"] == "Private Project"



def test_users_only_see_their_own_projects(client):
    # Authenticate the first user.
    first_user_headers = get_auth_headers(
        client,
        "firstuser@example.com",
    )

    # Authenticate the second user.
    second_user_headers = get_auth_headers(
        client,
        "seconduser@example.com",
    )

    # First user creates a project.
    client.post(
        "/api/v1/projects/",
        headers=first_user_headers,
        json={
            "name": "First User Project",
            "description": "Belongs to first user",
        },
    )

    # Second user creates a project.
    client.post(
        "/api/v1/projects/",
        headers=second_user_headers,
        json={
            "name": "Second User Project",
            "description": "Belongs to second user",
        },
    )

    # Retrieve each user's project list.
    first_response = client.get(
        "/api/v1/projects/",
        headers=first_user_headers,
    )

    second_response = client.get(
        "/api/v1/projects/",
        headers=second_user_headers,
    )

    assert first_response.status_code == 200
    assert second_response.status_code == 200

    first_projects = first_response.json()
    second_projects = second_response.json()

    assert len(first_projects) == 1
    assert len(second_projects) == 1

    assert first_projects[0]["name"] == "First User Project"
    assert second_projects[0]["name"] == "Second User Project"

    assert (
        first_projects[0]["owner_id"]
        != second_projects[0]["owner_id"]
    )
