# AI HealthGuard Project Roadmap & Development Plan

This document outlines the sequential development phases for the AI HealthGuard platform.

---

## Phase Overview

### Phase 1: Project Setup (Current Phase)
- Establish common repository structure across Backend, Frontend, ML, Docs, and DevOps.
- Configure environment variable templates, Docker Compose, and CI pipeline.
- Define architecture, team ownership, and Git workflows.

### Phase 2: Authentication and Database
- Finalize PostgreSQL schema and SQLAlchemy models.
- Setup Alembic database migrations.
- Implement JWT token generation, refresh mechanism, password hashing, and Role-Based Access Control (PATIENT, DOCTOR, ADMIN).

### Phase 3: Disease Risk Prediction
- **Owner**: Gopi
- Implement tabular dataset preprocessing and feature engineering pipelines.
- Train risk assessment models (XGBoost / LightGBM) for key health indicators.
- Integrate SHAP (SHapley Additive exPlanations) for explainable AI risk factors.

### Phase 4: Medical Report Analysis
- **Owner**: Sai
- Build PDF text extraction and OCR (Tesseract / PyPDF) pipelines.
- Develop entity recognition for extracting lab values, test metrics, and reference ranges.
- Implement abnormal result indicator flags and summary generation.

### Phase 5: Medical Image Analysis
- **Owner**: Sai
- Build PyTorch computer vision data pipelines for diagnostic images (X-rays, scans).
- Train/fine-tune vision classification models.
- Implement Grad-CAM heatmap visualization to explain visual model decisions.

### Phase 6: RAG Assistant
- **Owner**: Meghana
- Set up medical knowledge document ingestion and chunking strategies.
- Generate vector embeddings and store in FAISS vector database.
- Build RAG prompt templates and retrieval pipeline for evidence-grounded responses.

### Phase 7: Triage and Recommendations
- **Owner**: Meghana
- Build rule-based and NLP symptom classification for care urgency level (Emergency, Urgent, Routine, Self-care).
- Implement personalized lifestyle, dietary, and follow-up recommendation engine.

### Phase 8: Frontend Integration
- Wire React frontend pages with FastAPI backend endpoints using Axios services.
- Connect patient and doctor dashboards to live API data.
- Build interactive visual components (Recharts graphs, Grad-CAM viewer, RAG chat interface).

### Phase 9: Testing
- Write comprehensive backend unit and integration tests using Pytest.
- Implement end-to-end frontend integration verification.
- Test error handling, validation, and edge cases.

### Phase 10: Docker Optimization
- Multi-stage Docker builds for backend and frontend.
- Optimize image sizes and environment configuration for container orchestration.

### Phase 11: CI/CD Pipeline Expansion
- Automate linting, unit testing, and build checks on all pull requests.
- Configure automated staging deployment triggers on `develop` branch merge.

### Phase 12: Deployment & Production Readiness
- Secure production deployment setup.
- Configure HTTPS, rate limiting, logging, monitoring, and database backup routines.
