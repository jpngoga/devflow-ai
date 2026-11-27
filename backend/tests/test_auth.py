
def test_register_user_success(client):
    response = client.post(
        "/api/v1/auth/register",
        json={
            "email": "newuser@example.com",
            "password": "SecurePass123!"
        },
    )

    assert response.status_code == 201

    data = response.json()

    assert data["email"] == "newuser@example.com"
    assert "id" in data
    assert "created_at" in data
    assert "hashed_password" not in data


def test_register_user_duplicate_email(client):
    user_data = {
        "email": "duplicate@example.com",
        "password": "SecurePass123!"
    }

    # Register the user for the first time.
    first_response = client.post(
        "/api/v1/auth/register",
        json=user_data,
    )

    assert first_response.status_code == 201

    # Try registering with the same email again.
    second_response = client.post(
        "/api/v1/auth/register",
        json=user_data,
    )

    assert second_response.status_code == 409
    assert second_response.json()["detail"] == "Email is already registered"



def test_login_user_success(client):
    # First, register a user.
    client.post(
        "/api/v1/auth/register",
        json={
            "email": "login@example.com",
            "password": "SecurePass123!"
        },
    )

    # Login using OAuth2 form data.
    response = client.post(
        "/api/v1/auth/login",
        data={
            "username": "login@example.com",
            "password": "SecurePass123!"
        },
    )

    assert response.status_code == 200

    data = response.json()

    assert "access_token" in data
    assert data["token_type"] == "bearer"
    assert len(data["access_token"]) > 0


def test_login_user_wrong_password(client):
    # Register a user.
    client.post(
        "/api/v1/auth/register",
        json={
            "email": "wrongpassword@example.com",
            "password": "SecurePass123!"
        },
    )

    # Attempt login with an incorrect password.
    response = client.post(
        "/api/v1/auth/login",
        data={
            "username": "wrongpassword@example.com",
            "password": "WrongPassword123!"
        },
    )

    assert response.status_code == 401
    assert response.json()["detail"] == "Incorrect email or password"
    assert "access_token" not in response.json()


def test_get_current_user_success(client):
    # Register a user.
    client.post(
        "/api/v1/auth/register",
        json={
            "email": "currentuser@example.com",
            "password": "SecurePass123!"
        },
    )

    # Login and obtain an access token.
    login_response = client.post(
        "/api/v1/auth/login",
        data={
            "username": "currentuser@example.com",
            "password": "SecurePass123!"
        },
    )

    token = login_response.json()["access_token"]

    # Access the protected endpoint.
    response = client.get(
        "/api/v1/auth/me",
        headers={
            "Authorization": f"Bearer {token}"
        },
    )

    assert response.status_code == 200

    data = response.json()

    assert data["email"] == "currentuser@example.com"
    assert "id" in data
    assert "hashed_password" not in data



def test_get_current_user_without_token(client):
    response = client.get("/api/v1/auth/me")

    assert response.status_code == 401

    assert response.json()["detail"] == (
        "Not authenticated"
    )
