# AI HealthGuard Backend

FastAPI application server providing REST endpoints, authentication foundation, database models, and ML service integrations.

## Setup & Running

1. Activate virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Start server with live reloading:
   ```bash
   uvicorn app.main:app --reload
   ```

4. View API Documentation:
   - Interactive Swagger UI: `http://localhost:8000/docs`
   - ReDoc UI: `http://localhost:8000/redoc`

## Running Tests
```bash
pytest
```
