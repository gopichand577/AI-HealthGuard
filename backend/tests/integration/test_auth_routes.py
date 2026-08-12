def test_register_and_login_flow(client):
    # Register test user
    register_payload = {
        "email": "testpatient@example.com",
        "password": "SecurePassword123!",
        "full_name": "John Doe",
        "role": "PATIENT"
    }
    reg_response = client.post("/api/auth/register", json=register_payload)
    assert reg_response.status_code == 201
    reg_data = reg_response.json()
    assert reg_data["email"] == "testpatient@example.com"
    assert reg_data["full_name"] == "John Doe"

    # Login with test user
    login_payload = {
        "email": "testpatient@example.com",
        "password": "SecurePassword123!"
    }
    login_response = client.post("/api/auth/login", json=login_payload)
    assert login_response.status_code == 200
    token_data = login_response.json()
    assert "access_token" in token_data
    assert token_data["token_type"] == "bearer"
