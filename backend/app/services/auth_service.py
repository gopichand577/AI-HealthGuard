from typing import Optional
from sqlalchemy.orm import Session
from app.models.user import User, UserRole
from app.schemas.auth import UserRegister, UserLogin
from app.core.security import hash_password, verify_password, create_access_token


class DuplicateEmailError(ValueError):
    """Raised when registering an email that already exists."""
    pass


class InvalidCredentialsError(ValueError):
    """Raised when authentication credentials fail validation."""
    pass


class InactiveUserError(ValueError):
    """Raised when an authenticated user is inactive."""
    pass


class AuthService:
    @staticmethod
    def get_user_by_email(db: Session, email: str) -> Optional[User]:
        """
        Retrieves user record by email address.
        """
        return db.query(User).filter(User.email == email.lower().strip()).first()

    @staticmethod
    def get_user_by_id(db: Session, user_id: int) -> Optional[User]:
        """
        Retrieves user record by integer primary key ID.
        """
        return db.query(User).filter(User.id == user_id).first()

    @classmethod
    def create_user(cls, db: Session, request: UserRegister) -> User:
        """
        Validates email uniqueness, hashes password, and creates new user.
        """
        normalized_email = request.email.lower().strip()
        existing_user = cls.get_user_by_email(db, normalized_email)
        if existing_user:
            raise DuplicateEmailError(f"User with email '{normalized_email}' already exists.")

        hashed_pwd = hash_password(request.password)
        user = User(
            full_name=request.full_name.strip(),
            email=normalized_email,
            hashed_password=hashed_pwd,
            role=request.role,
            is_active=True
        )
        db.add(user)
        db.commit()
        db.refresh(user)
        return user

    @classmethod
    def authenticate_user(cls, db: Session, request: UserLogin) -> User:
        """
        Authenticates user login credentials against stored bcrypt password hash.
        """
        normalized_email = request.email.lower().strip()
        user = cls.get_user_by_email(db, normalized_email)
        if not user or not verify_password(request.password, user.hashed_password):
            raise InvalidCredentialsError("Invalid email or password credentials.")

        if not user.is_active:
            raise InactiveUserError("User account is inactive.")

        return user

    @classmethod
    def generate_token_for_user(cls, user: User) -> str:
        """
        Generates JWT access token containing subject (email) and user role.
        """
        payload = {
            "sub": user.email,
            "user_id": user.id,
            "role": user.role.value if isinstance(user.role, UserRole) else str(user.role)
        }
        return create_access_token(data=payload)

    @classmethod
    def google_authenticate_or_register(cls, db: Session, email: str, full_name: str, role: Optional[UserRole] = None) -> User:
        """
        Authenticates existing Google user or registers new user if first login.
        """
        normalized_email = email.lower().strip()
        user = cls.get_user_by_email(db, normalized_email)
        if not user:
            import uuid
            random_pwd = hash_password(str(uuid.uuid4()))
            user = User(
                full_name=full_name.strip() if full_name else normalized_email.split('@')[0],
                email=normalized_email,
                hashed_password=random_pwd,
                role=role if role else UserRole.PATIENT,
                is_active=True
            )
            db.add(user)
            db.commit()
            db.refresh(user)

        if not user.is_active:
            raise InactiveUserError("User account is inactive.")

        return user

