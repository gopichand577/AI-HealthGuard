from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from app.core.config import settings

db_url = settings.DATABASE_URL

# Check if driver is available for postgresql, fallback to sqlite if driver not present in environment
if db_url.startswith("postgresql"):
    try:
        import psycopg2
    except ImportError:
        try:
            import psycopg
        except ImportError:
            # Fallback to local SQLite for starter scaffold execution
            db_url = "sqlite:///./ai_healthguard_dev.db"

engine_kwargs = {}
if db_url.startswith("sqlite"):
    engine_kwargs["connect_args"] = {"check_same_thread": False}

engine = create_engine(db_url, **engine_kwargs)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def get_db():
    """
    Dependency generator for database sessions.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
