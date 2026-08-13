from datetime import timedelta
import pytest
from app.core.security import hash_password, verify_password, create_access_token, decode_access_token
from app.models.user import UserRole
from app.routes.auth import require_role
from fastapi import HTTPException


def test_1_password_hashing():
    raw_password = "SecurePassword123!"
    hashed = hash_password(raw_password)
    assert hashed != raw_password
    assert hashed.startswith("$2b$") or len(hashed) > 20


def test_2_password_verification():
    raw_password = "SecurePassword123!"
    hashed = hash_password(raw_password)
    assert verify_password(raw_password, hashed) is True
    assert verify_password("WrongPassword!", hashed) is False


def test_3_valid_registration(client):
    payload = {
        "email": "doctor.smith@healthguard.ai",
        "password": "StrongPassword123!",
        "full_name": "Dr. Alice Smith",
        "role": "DOCTOR"
    }
    response = client.post("/api/auth/register", json=payload)
    assert response.status_code == 201
    data = response.json()
    assert data["email"] == "doctor.smith@healthguard.ai"
    assert data["full_name"] == "Dr. Alice Smith"
    assert data["role"] == "DOCTOR"
    assert "hashed_password" not in data


def test_4_duplicate_email_rejection(client):
    payload = {
        "email": "duplicate@healthguard.ai",
        "password": "StrongPassword123!",
        "full_name": "Original User",
        "role": "PATIENT"
    }
    # First registration
    res1 = client.post("/api/auth/register", json=payload)
    assert res1.status_code == 201

    # Duplicate registration attempt
    res2 = client.post("/api/auth/register", json=payload)
    assert res2.status_code == 409
    assert "already exists" in res2.json()["detail"].lower()


def test_5_invalid_email_validation(client):
    payload = {
        "email": "not-an-email",
        "password": "StrongPassword123!",
        "full_name": "Invalid Email",
        "role": "PATIENT"
    }
    response = client.post("/api/auth/register", json=payload)
    assert response.status_code == 422  # Unprocessable Entity Pydantic validation error


def test_6_weak_password_rejection(client):
    payload = {
        "email": "weakpass@healthguard.ai",
        "password": "short",
        "full_name": "Weak Pass",
        "role": "PATIENT"
    }
    response = client.post("/api/auth/register", json=payload)
    assert response.status_code == 422


def test_7_valid_login(client):
    # Register user first
    reg_payload = {
        "email": "validlogin@healthguard.ai",
        "password": "CorrectPassword123!",
        "full_name": "Valid User",
        "role": "PATIENT"
    }
    client.post("/api/auth/register", json=reg_payload)

    # Login
    login_payload = {
        "email": "validlogin@healthguard.ai",
        "password": "CorrectPassword123!"
    }
    response = client.post("/api/auth/login", json=login_payload)
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
    assert data["user"]["email"] == "validlogin@healthguard.ai"


def test_8_invalid_password(client):
    reg_payload = {
        "email": "wrongpass@healthguard.ai",
        "password": "CorrectPassword123!",
        "full_name": "User",
        "role": "PATIENT"
    }
    client.post("/api/auth/register", json=reg_payload)

    login_payload = {
        "email": "wrongpass@healthguard.ai",
        "password": "WrongPassword123!"
    }
    response = client.post("/api/auth/login", json=login_payload)
    assert response.status_code == 401


def test_9_unknown_user_login(client):
    login_payload = {
        "email": "nonexistent@healthguard.ai",
        "password": "SomePassword123!"
    }
    response = client.post("/api/auth/login", json=login_payload)
    assert response.status_code == 401


def test_10_jwt_creation_and_decoding():
    payload = {"sub": "user@example.com", "role": "PATIENT"}
    token = create_access_token(payload)
    assert isinstance(token, str)

    decoded = decode_access_token(token)
    assert decoded is not None
    assert decoded["sub"] == "user@example.com"
    assert decoded["role"] == "PATIENT"


def test_11_invalid_jwt_decoding():
    decoded = decode_access_token("invalid.jwt.token.string")
    assert decoded is None


def test_12_expired_jwt_decoding():
    payload = {"sub": "user@example.com", "role": "PATIENT"}
    expired_token = create_access_token(payload, expires_delta=timedelta(seconds=-10))
    decoded = decode_access_token(expired_token)
    assert decoded is None


def test_13_protected_endpoint_without_token(client):
    response = client.get("/api/auth/protected")
    assert response.status_code == 401


def test_14_protected_endpoint_with_valid_token(client):
    # Register & Login
    reg_payload = {
        "email": "protected@healthguard.ai",
        "password": "SecurePassword123!",
        "full_name": "Protected User",
        "role": "PATIENT"
    }
    client.post("/api/auth/register", json=reg_payload)

    login_res = client.post("/api/auth/login", json={
        "email": "protected@healthguard.ai",
        "password": "SecurePassword123!"
    })
    token = login_res.json()["access_token"]

    headers = {"Authorization": f"Bearer {token}"}
    response = client.get("/api/auth/protected", headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "authenticated"
    assert data["email"] == "protected@healthguard.ai"
    assert data["role"] == "PATIENT"


def test_15_role_authorization_check():
    class DummyUser:
        def __init__(self, role):
            self.role = role

    doctor_user = DummyUser(UserRole.DOCTOR)
    patient_user = DummyUser(UserRole.PATIENT)

    checker = require_role([UserRole.DOCTOR])

    # Doctor accessing Doctor route -> Success
    assert checker(doctor_user) == doctor_user

    # Patient accessing Doctor route -> 403 Forbidden
    with pytest.raises(HTTPException) as exc_info:
        checker(patient_user)
    assert exc_info.value.status_code == 403
