from sqlalchemy.orm import Session
from app.models.user import User
from app.schemas.auth import RegisterRequest, LoginRequest
from app.core.security import get_password_hash, verify_password, create_access_token


class AuthService:
    @staticmethod
    def register_user(db: Session, request: RegisterRequest) -> User:
        existing_user = db.query(User).filter(User.email == request.email).first()
        if existing_user:
            raise ValueError("Email already registered")

        hashed_pwd = get_password_hash(request.password)
        user = User(
            email=request.email,
            hashed_password=hashed_pwd,
            full_name=request.full_name,
            role=request.role
        )
        db.add(user)
        db.commit()
        db.refresh(user)
        return user

    @staticmethod
    def authenticate_user(db: Session, request: LoginRequest) -> str:
        user = db.query(User).filter(User.email == request.email).first()
        if not user or not verify_password(request.password, user.hashed_password):
            raise ValueError("Invalid credentials")

        access_token = create_access_token(data={"sub": user.email, "role": user.role})
        return access_token
