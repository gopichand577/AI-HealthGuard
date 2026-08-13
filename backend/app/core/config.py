from typing import Optional
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    APP_NAME: str = "AI HealthGuard"
    ENVIRONMENT: str = "development"
    DEBUG: bool = True

    BACKEND_HOST: str = "0.0.0.0"
    BACKEND_PORT: int = 8000

    DATABASE_URL: str = "postgresql://postgres:postgres@localhost:5432/ai_healthguard"

    SECRET_KEY: str = "change-this-secret-key-in-production-environments"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

    FRONTEND_URL: str = "http://localhost:5173"
    VITE_API_BASE_URL: str = "http://localhost:8000"

    LLM_API_KEY: Optional[str] = None
    MAX_UPLOAD_SIZE_MB: int = 10

    GOOGLE_CLIENT_ID: Optional[str] = None
    GOOGLE_CLIENT_SECRET: Optional[str] = None
    GOOGLE_REDIRECT_URI: str = "http://localhost:5173/auth/google/callback"

    class Config:
        env_file = ".env"
        extra = "ignore"



settings = Settings()
