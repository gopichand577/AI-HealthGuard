# AI HealthGuard

A multimodal AI-assisted healthcare platform designed for disease risk prediction, medical report & image analysis, RAG-based medical knowledge assistance, symptom triage, and personalized health insights.

---

## Table of Contents
- [Project Overview](#project-overview)
- [Problem Statement](#problem-statement)
- [Objectives](#objectives)
- [Authentication Architecture & Flow](#authentication-architecture--flow)
- [API Endpoints](#api-endpoints)
- [Features](#features)
- [Team & Ownership](#team--ownership)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Repository Structure](#repository-structure)
- [Installation & Local Development](#installation--local-development)
- [Database Migrations](#database-migrations)
- [Running Tests](#running-tests)
- [Environment Variables](#environment-variables)
- [Git Workflow & PR Rules](#git-workflow--pr-rules)
- [Medical Safety Notice](#medical-safety-notice)

---

## Project Overview
**AI HealthGuard** is an integrated healthcare web platform that combines modern full-stack web technology (React, FastAPI, PostgreSQL) with multimodal Machine Learning, Natural Language Processing, and Computer Vision modules to empower patients and assist doctors with data-driven insights.

## Problem Statement
Healthcare data is often fragmented across electronic health records, diagnostic imaging, lab reports, and daily health metrics. Patients struggle to interpret complex medical reports or prioritize symptoms, while doctors face cognitive overload processing disparate diagnostic data. AI HealthGuard bridges this gap by aggregating multimodal data and providing explainable AI risk assessments, report summaries, image visualization, intelligent symptom triage, and contextual assistance.

## Objectives
1. Provide early disease risk detection with explainable AI (SHAP summaries).
2. Automate diagnostic report ingestion via OCR and structured entity extraction.
3. Support medical image analysis (x-rays, scans) with visual explanation overlays (Grad-CAM).
4. Offer a RAG-enabled medical knowledge chatbot backed by curated medical literature.
5. Provide intelligent symptom triage to help patients determine care urgency.
6. Deliver interactive dashboards tailored for both Patients and Doctors.

---

## Authentication Architecture & Flow

### Architecture Overview
The authentication foundation is developed on branch `feature/authentication` (Developer: **Gopi**). It provides secure user management, role-based access control (RBAC), bcrypt password hashing, and JWT token authentication across FastAPI and React.

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant React as React Frontend (AuthContext)
    participant FastAPI as FastAPI Backend (/api/auth)
    participant DB as PostgreSQL Database

    title Registration & Authentication Sequence Flow

    Note over User, DB: User Registration Flow
    User->>React: Fill Registration Form (Full Name, Email, Password, Role)
    React->>FastAPI: POST /api/auth/register
    FastAPI->>FastAPI: Validate Input & Check Duplicate Email
    FastAPI->>FastAPI: Hash Password with bcrypt
    FastAPI->>DB: Save User (role=PATIENT/DOCTOR, is_active=True)
    DB-->>FastAPI: User Created Record
    FastAPI-->>React: HTTP 201 Created (Safe CurrentUserResponse)

    Note over User, DB: User Login Flow
    User->>React: Enter Credentials (Email & Password)
    React->>FastAPI: POST /api/auth/login
    FastAPI->>DB: Fetch User by Email
    FastAPI->>FastAPI: Verify Password Hash
    FastAPI->>FastAPI: Generate JWT Access Token (claims: sub, user_id, role)
    FastAPI-->>React: HTTP 200 OK (TokenResponse + Safe User)
    React->>React: Store Token & Set AuthContext User State

    Note over User, DB: Protected Route Request Flow
    React->>FastAPI: GET /api/auth/me (Header: Authorization: Bearer <token>)
    FastAPI->>FastAPI: Decode JWT & Validate Expiration
    FastAPI->>DB: Fetch Current Active User
    FastAPI-->>React: HTTP 200 OK (CurrentUserResponse)
```

### User Roles
- **`PATIENT`**: Access to patient portal, health profiles, risk assessments, reports, assistant, triage, and recommendations.
- **`DOCTOR`**: Access to clinical dashboard, patient roster, diagnostic summaries, and case reviews.
- **`ADMIN`**: Platform administration and audit access (requires manual administrative provision; arbitrary public registration as ADMIN is prohibited).

### Client Token Storage Strategy
For client session handling, access tokens are managed centrally via `authService.js` and `AuthContext.jsx` using browser client storage (`localStorage`). This architecture decouples token handling from UI components, allowing seamless upgradeability to HTTP-only cookie authentication in future production deployments.

---

## API Endpoints

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required | Expected Status |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user (`PATIENT` or `DOCTOR`). | No | `201 Created` / `409 Conflict` |
| `POST` | `/api/auth/login` | Authenticate credentials & generate JWT token. | No | `200 OK` / `401 Unauthorized` |
| `GET` | `/api/auth/me` | Fetch authenticated current user profile. | Yes (Bearer Token) | `200 OK` / `401 Unauthorized` |
| `GET` | `/api/auth/verify` | Validate token validity & return active status. | Yes (Bearer Token) | `200 OK` / `401 Unauthorized` |
| `GET` | `/api/auth/protected` | Test protected endpoint returning user role & ID. | Yes (Bearer Token) | `200 OK` / `401 Unauthorized` |

#### Example Registration Request (`POST /api/auth/register`)
```json
{
  "full_name": "Dr. Alice Smith",
  "email": "alice.smith@healthguard.ai",
  "password": "SecurePassword123!",
  "role": "DOCTOR"
}
```

#### Example Login Request (`POST /api/auth/login`)
```json
{
  "email": "alice.smith@healthguard.ai",
  "password": "SecurePassword123!"
}
```

#### Example Successful Login Response
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "full_name": "Dr. Alice Smith",
    "email": "alice.smith@healthguard.ai",
    "role": "DOCTOR",
    "is_active": true,
    "created_at": "2026-08-12T12:00:00Z"
  }
}
```

---

## Team & Ownership

### Team Members
- **Gopi**
- **Sai**
- **Meghana**

### Team Module Ownership

| Developer | Primary Modules / Folders | Key Responsibilities |
| :--- | :--- | :--- |
| **Gopi** | `backend/app/models/user.py`<br>`backend/app/schemas/auth.py`<br>`backend/app/core/security.py`<br>`backend/app/services/auth_service.py`<br>`backend/app/routes/auth.py`<br>`frontend/src/context/AuthContext.jsx`<br>`frontend/src/services/authService.js`<br>`frontend/src/routes/ProtectedRoute.jsx`<br>`frontend/src/pages/auth/`<br>`ml/disease_prediction/`<br>`backend/app/routes/risk.py` | Complete Authentication Foundation (JWT, bcrypt, RBAC, AuthContext, ProtectedRoute) + Disease Risk Prediction models, SHAP explainability. |
| **Sai** | `ml/medical_report/`<br>`ml/image_analysis/`<br>`backend/app/routes/reports.py`<br>`backend/app/routes/images.py` | PDF OCR, lab parsing, computer vision image classification, Grad-CAM visualization. |
| **Meghana** | `ml/rag/`<br>`ml/triage/`<br>`ml/recommendation/`<br>`backend/app/routes/assistant.py`<br>`backend/app/routes/recommendations.py` | Vector store ingestion, RAG chatbot, symptom triage classification, recommendation engine. |

---

## Architecture

```mermaid
flowchart TD
    subgraph Client Layer
        Patient[Patient Client]
        Doctor[Doctor Client]
    end

    subgraph Frontend Layer
        ReactApp["React + Vite Frontend\n(AuthContext, ProtectedRoute, Tailwind)"]
    end

    subgraph Backend Layer
        FastAPI["FastAPI App Server"]
        Auth["JWT Authentication & get_current_user"]
        RBAC["require_role Authorization"]
        ORM["SQLAlchemy ORM"]
    end

    subgraph Data Layer
        DB[(PostgreSQL Database)]
        Uploads[Local Upload Storage]
    end

    subgraph AI/ML Layer
        RiskEngine["Risk Engine (Gopi)\nDisease Risk & Explainability"]
        MedicalAI["Medical AI (Sai)\nReport OCR & Image Vision"]
        GenAI["GenAI / RAG (Meghana)\nVector Assistant & Triage"]
    end

    Patient --> ReactApp
    Doctor --> ReactApp
    ReactApp -->|HTTP / REST| FastAPI
    FastAPI --> Auth
    Auth --> RBAC
    FastAPI --> ORM
    ORM --> DB
    FastAPI --> Uploads
    FastAPI --> RiskEngine
    FastAPI --> MedicalAI
    FastAPI --> GenAI
```

---

## Database Migrations

Database schema migrations are managed via **Alembic**.

### Migration Commands

```bash
# Navigate to backend directory
cd backend

# Run all pending database migrations
alembic upgrade head

# Rollback last migration step (if needed)
alembic downgrade -1

# Generate new migration revision
alembic revision -m "create_users_table"
```

---

## Running Tests

The backend test suite is powered by **Pytest**, covering unit and integration test cases for authentication, password hashing, JWT expiration, and protected endpoints.

```bash
# Navigate to backend directory
cd backend

# Run complete Pytest test suite
pytest

# Run tests with verbose output
pytest -v
```

---

## Installation & Local Development

### Prerequisites
- Node.js (v18+) & npm
- Python (3.11+)
- PostgreSQL (or Docker)

### 1. Backend Setup
```bash
cd backend
python -m venv venv
venv\Scripts\activate      # On Windows
source venv/bin/activate   # On Linux/macOS
pip install -r requirements.txt
uvicorn app.main:app --reload
```
API runs at `http://localhost:8000`. OpenAPI docs at `http://localhost:8000/docs`.

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`.

### 3. Docker Compose Setup
```bash
docker-compose up --build
```

---

## Environment Variables

Copy `.env.example` to create `.env` locally (never commit `.env` to Git):
```bash
cp .env.example .env
```

Key environment variables:
- `APP_NAME`: AI HealthGuard
- `ENVIRONMENT`: development
- `SECRET_KEY`: change-this-secret-in-production
- `ACCESS_TOKEN_EXPIRE_MINUTES`: 60
- `DATABASE_URL`: postgresql://postgres:postgres@localhost:5432/ai_healthguard
- `VITE_API_BASE_URL`: http://localhost:8000

---

## Git Workflow & PR Rules

### Branch Strategy
```
main (Production)
  ↑
develop (Integration)
  ↑
feature/authentication (Gopi)
feature/sai-report-analysis (Sai)
feature/meghana-rag (Meghana)
```

> [!IMPORTANT]
> All work must be merged into `develop` via Pull Requests with passing test suites. Direct pushes to `main` are prohibited.

---

## Medical Safety Notice

> [!CAUTION]
> **AI HealthGuard is an educational and research prototype.**
> The system does **NOT** provide medical diagnosis, treatment, prescriptions, or emergency medical services. All AI outputs, predictions, and recommendations are generated for informational assistance only and must **NEVER** replace qualified healthcare professionals. Users should consult a licensed medical professional for medical concerns.
