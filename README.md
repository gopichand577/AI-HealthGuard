# AI HealthGuard

A multimodal AI-assisted healthcare platform designed for disease risk prediction, medical report & image analysis, RAG-based medical knowledge assistance, symptom triage, and personalized health insights.

---

## Table of Contents
- [Project Overview](#project-overview)
- [Problem Statement](#problem-statement)
- [Objectives](#objectives)
- [Features](#features)
- [Team & Ownership](#team--ownership)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Repository Structure](#repository-structure)
- [Installation & Local Development](#installation--local-development)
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

## Features

### Planned Core Modules
- **Disease Risk Prediction**: Machine Learning models for disease risk assessment with feature importance breakdown.
- **Explainable AI**: Model interpretability visualizing key risk drivers.
- **Medical Report Analysis**: PDF/Image OCR and NLP parsing to detect abnormal lab indicators.
- **Medical Image Analysis**: Deep Learning vision models with attention maps for anomaly detection.
- **RAG Healthcare Assistant**: Conversational agent retrieving evidence-backed health information.
- **Symptom Triage**: Rule-based & ML classifier determining emergency vs. routine care priority.
- **Personalized Recommendations**: Tailored health, lifestyle, and follow-up care guidance.
- **Patient Dashboard**: Holistic view of health metrics, report uploads, AI insights, and triage history.
- **Doctor Dashboard**: Patient overview, diagnostic summaries, risk flags, and detailed case reviews.
- **Health Trends & Visualization**: Interactive charts tracking physiological metrics over time.

---

## Team & Ownership

### Team Members
- **Gopi**
- **Sai**
- **Meghana**

### Team Module Ownership

| Developer | Primary Modules / Folders | Key Responsibilities |
| :--- | :--- | :--- |
| **Gopi** | `ml/disease_prediction/`<br>`backend/app/routes/risk.py` | Disease Risk Prediction models, SHAP explainability, risk API endpoints. |
| **Sai** | `ml/medical_report/`<br>`ml/image_analysis/`<br>`backend/app/routes/reports.py`<br>`backend/app/routes/images.py` | PDF OCR, lab parsing, computer vision image classification, Grad-CAM visualization. |
| **Meghana** | `ml/rag/`<br>`ml/triage/`<br>`ml/recommendation/`<br>`backend/app/routes/assistant.py`<br>`backend/app/routes/recommendations.py` | Vector store ingestion, RAG chatbot, symptom triage classification, recommendation engine. |

---

## Architecture

### System Architecture Diagram

```mermaid
flowchart TD
    subgraph Client Layer
        Patient[Patient Client]
        Doctor[Doctor Client]
    end

    subgraph Frontend Layer
        ReactApp["React + Vite Frontend (Tailwind CSS, Recharts)"]
    end

    subgraph Backend Layer
        FastAPI["FastAPI App Server (REST APIs)"]
        Auth["JWT Authentication & RBAC"]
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
    FastAPI --> ORM
    ORM --> DB
    FastAPI --> Uploads
    FastAPI --> RiskEngine
    FastAPI --> MedicalAI
    FastAPI --> GenAI
```

### Developer Module Mapping

```mermaid
graph LR
    subgraph Team
        Gopi[Gopi]
        Sai[Sai]
        Meghana[Meghana]
    end

    subgraph ML_Modules
        RE["Risk Engine\n(disease_prediction)"]
        MA["Medical AI\n(medical_report, image_analysis)"]
        GA["GenAI & Triage\n(rag, triage, recommendation)"]
    end

    Gopi --> RE
    Sai --> MA
    Meghana --> GA
```

---

## Technology Stack

- **Backend**: Python 3.11+, FastAPI, SQLAlchemy, PostgreSQL, Alembic, Pydantic, Python-jose (JWT), Passlib
- **Frontend**: React, Vite, JavaScript, React Router v6, Axios, Tailwind CSS, Lucide React, Recharts
- **Development & DevOps**: Git, GitHub, Docker, Docker Compose, GitHub Actions CI
- **Testing**: Pytest, Pytest-asyncio

---

## Repository Structure

```
AI-HealthGuard/
│
├── frontend/                  # React + Vite frontend application
│   ├── public/                # Static public assets
│   ├── src/
│   │   ├── assets/            # Images, icons, static files
│   │   ├── components/        # Reusable UI components
│   │   │   ├── common/        # Card, Button, Loading, ErrorState
│   │   │   ├── layout/        # Sidebar, Navbar, PageHeader
│   │   │   ├── forms/         # Form inputs & controls
│   │   │   ├── charts/        # Health metric charts
│   │   │   └── ui/            # Basic primitives
│   │   ├── pages/             # Page views
│   │   │   ├── auth/          # Login, Register
│   │   │   ├── patient/       # Patient views
│   │   │   ├── doctor/        # Doctor views
│   │   │   └── common/        # Home, NotFound
│   │   ├── layouts/           # Dashboard shell layouts
│   │   ├── services/          # API & authentication services
│   │   ├── hooks/             # Custom React hooks
│   │   ├── context/           # React state context
│   │   ├── utils/             # Helper utilities
│   │   ├── constants/         # App constants & config
│   │   ├── routes/            # Route declarations
│   │   ├── App.jsx            # App root
│   │   ├── main.jsx           # Entry point
│   │   └── index.css          # Tailwind CSS styles
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── README.md
│
├── backend/                   # FastAPI backend application
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py            # API entry point
│   │   ├── core/              # Config, DB, Security, Logging
│   │   ├── models/            # SQLAlchemy database models
│   │   ├── schemas/           # Pydantic request/response schemas
│   │   ├── routes/            # API endpoints
│   │   ├── services/          # Business logic services
│   │   └── utils/             # Validators & helper functions
│   ├── migrations/            # Alembic DB migration scripts
│   ├── tests/                 # Unit & integration tests
│   ├── requirements.txt
│   └── README.md
│
├── ml/                        # AI/ML feature modules
│   ├── disease_prediction/    # Disease risk models & SHAP (Gopi)
│   ├── medical_report/        # OCR & lab report parser (Sai)
│   ├── image_analysis/        # Medical vision & Grad-CAM (Sai)
│   ├── rag/                   # Document RAG chatbot (Meghana)
│   ├── triage/                # Symptom triage classifier (Meghana)
│   └── recommendation/        # Recommendation engine (Meghana)
│
├── models/                    # Binary model storage (.gitignore tracked)
├── data/                      # Raw and processed datasets (.gitignore tracked)
├── uploads/                   # User report/image uploads (.gitignore tracked)
├── docs/                      # Architecture, API & database docs
├── tests/                     # General integration tests
├── .github/workflows/ci.yml   # CI pipeline configuration
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore configuration
├── docker-compose.yml         # Container configuration
├── README.md                  # Main repository README
└── LICENSE                    # Project license
```

---

## Installation & Local Development

### Prerequisites
- Node.js (v18+) & npm
- Python (3.11+)
- PostgreSQL (or Docker)

### 1. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run backend development server
uvicorn app.main:app --reload
```
The API server will be running at `http://localhost:8000`. Interactive API docs (Swagger UI) are available at `http://localhost:8000/docs`.

### 2. Frontend Setup
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Run frontend development server
npm run dev
```
The application will be accessible at `http://localhost:5173`.

### 3. Docker Compose Setup
To run PostgreSQL, backend, and frontend together in Docker:
```bash
docker-compose up --build
```

---

## Environment Variables

Copy `.env.example` to create `.env` locally (do **not** commit `.env` to Git):
```bash
cp .env.example .env
```

Default variables:
- `APP_NAME`: AI HealthGuard
- `ENVIRONMENT`: development
- `DEBUG`: true
- `DATABASE_URL`: postgresql://postgres:postgres@localhost:5432/ai_healthguard
- `SECRET_KEY`: change-this-secret
- `VITE_API_BASE_URL`: http://localhost:8000

---

## Git Workflow & PR Rules

### Branch Strategy
We enforce a strict multi-branch Git workflow:

```
main (Production)
  ↑
develop (Integration)
  ↑
feature/* (Developer branches)
```

#### Example Feature Branches:
- `feature/gopi-risk-engine`
- `feature/sai-report-analysis`
- `feature/meghana-rag`

> [!IMPORTANT]
> Nobody pushes directly to `main` or `develop`. All work must be conducted in dedicated feature branches and merged via Pull Requests.

### Pull Request Rules
Every contribution must strictly adhere to the following rules before merging into `develop`:

1. **Develop in Feature Branch**: Create a descriptive branch (e.g., `feature/gopi-risk-engine`).
2. **Local Testing**: Run unit tests (`pytest`) and frontend builds (`npm run build`) locally.
3. **Meaningful Commits**: Write clear, descriptive commit messages.
4. **Push to GitHub**: Push your feature branch to the remote repository.
5. **Create a Pull Request**: Open a PR targeting `develop`.
6. **Code Review**: At least one team member must review and approve the PR.
7. **Merge to Develop**: Merge only after CI checks pass. Stable releases will be promoted from `develop` to `main`.

---

## Medical Safety Notice

> [!CAUTION]
> **AI HealthGuard is an educational and research prototype.**
> The system does **NOT** provide medical diagnosis, treatment, prescriptions, or emergency medical services. All AI outputs, predictions, and recommendations are generated for informational assistance only and must **NEVER** replace qualified healthcare professionals. Users should consult a licensed medical professional for medical concerns.
