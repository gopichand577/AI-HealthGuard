from app.routes.auth import router as auth_router
from app.routes.users import router as users_router
from app.routes.patients import router as patients_router
from app.routes.doctors import router as doctors_router
from app.routes.health import router as health_router
from app.routes.risk import router as risk_router
from app.routes.reports import router as reports_router
from app.routes.images import router as images_router
from app.routes.assistant import router as assistant_router
from app.routes.recommendations import router as recommendations_router

__all__ = [
    "auth_router",
    "users_router",
    "patients_router",
    "doctors_router",
    "health_router",
    "risk_router",
    "reports_router",
    "images_router",
    "assistant_router",
    "recommendations_router",
]
