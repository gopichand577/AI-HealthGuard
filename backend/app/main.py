from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import engine, Base
import app.models  # Register all SQLAlchemy models
from app.routes import (
    auth_router,
    users_router,
    patients_router,
    doctors_router,
    health_router,
    risk_router,
    reports_router,
    images_router,
    assistant_router,
    recommendations_router,
)

# Ensure database tables exist on startup
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.APP_NAME,
    version="0.1.0",
    description="Multimodal AI-assisted healthcare platform API",
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS configuration
origins = [
    settings.FRONTEND_URL,
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "*",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/", tags=["Health & Status"])
def read_root():
    """
    Root API status endpoint.
    """
    return {
        "message": "AI HealthGuard API is running",
        "version": "0.1.0"
    }


@app.get("/health", tags=["Health & Status"])
def health_check():
    """
    Service health check endpoint.
    """
    return {
        "status": "healthy"
    }


# Include API Routers
app.include_router(auth_router, prefix="/api")
app.include_router(users_router, prefix="/api")
app.include_router(patients_router, prefix="/api")
app.include_router(doctors_router, prefix="/api")
app.include_router(health_router, prefix="/api")
app.include_router(risk_router, prefix="/api")
app.include_router(reports_router, prefix="/api")
app.include_router(images_router, prefix="/api")
app.include_router(assistant_router, prefix="/api")
app.include_router(recommendations_router, prefix="/api")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host=settings.BACKEND_HOST, port=settings.BACKEND_PORT, reload=settings.DEBUG)
