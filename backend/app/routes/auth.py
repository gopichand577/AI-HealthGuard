from typing import List, Optional
from pydantic import BaseModel
from fastapi import APIRouter, Depends, HTTPException, status

from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import decode_access_token
from app.models.user import User, UserRole
from app.schemas.auth import (
    UserRegister,
    UserLogin,
    TokenResponse,
    CurrentUserResponse,
)
from app.services.auth_service import (
    AuthService,
    DuplicateEmailError,
    InvalidCredentialsError,
    InactiveUserError,
)

router = APIRouter(prefix="/auth", tags=["Authentication Foundation (Gopi)"])

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")


def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
) -> User:
    """
    FastAPI reusable dependency: Extracts Bearer token, decodes JWT, and returns authenticated User.
    """
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials or token expired.",
        headers={"WWW-Authenticate": "Bearer"},
    )

    payload = decode_access_token(token)
    if not payload:
        raise credentials_exception

    email: str = payload.get("sub")
    if not email:
        raise credentials_exception

    user = AuthService.get_user_by_email(db, email)
    if not user:
        raise credentials_exception

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Inactive user account.",
        )

    return user


def require_role(allowed_roles: List[UserRole]):
    """
    Role-based authorization dependency generator.
    """
    def role_checker(current_user: User = Depends(get_current_user)) -> User:
        user_role_str = current_user.role.value if isinstance(current_user.role, UserRole) else str(current_user.role)
        allowed_role_strs = [r.value if isinstance(r, UserRole) else str(r) for r in allowed_roles]
        
        if user_role_str not in allowed_role_strs:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Access forbidden: requires one of roles {allowed_role_strs}",
            )
        return current_user

    return role_checker


@router.post("/register", response_model=CurrentUserResponse, status_code=status.HTTP_201_CREATED)
def register_user(request: UserRegister, db: Session = Depends(get_db)):
    """
    User Registration Endpoint:
    Validates input, checks duplicate email, hashes password, saves to PostgreSQL, and returns safe user information.
    """
    try:
        user = AuthService.create_user(db, request)
        return user
    except DuplicateEmailError as e:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=str(e),
        )
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e),
        )


@router.post("/login", response_model=TokenResponse)
def login_user(request: UserLogin, db: Session = Depends(get_db)):
    """
    User Login Endpoint:
    Validates credentials, verifies password hash, generates JWT access token, and returns token response.
    """
    try:
        user = AuthService.authenticate_user(db, request)
        token = AuthService.generate_token_for_user(user)
        return TokenResponse(
            access_token=token,
            token_type="bearer",
            user=CurrentUserResponse.model_validate(user)
        )
    except (InvalidCredentialsError, InactiveUserError) as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(e),
            headers={"WWW-Authenticate": "Bearer"},
        )


@router.get("/me", response_model=CurrentUserResponse)
def get_me(current_user: User = Depends(get_current_user)):
    """
    Current Authenticated User Endpoint:
    Verifies Bearer JWT token and returns authenticated current user profile.
    """
    return current_user


@router.get("/verify")
def verify_token(current_user: User = Depends(get_current_user)):
    """
    Token Validation Endpoint:
    Returns authentication status and current user details if JWT token is valid.
    """
    return {
        "authenticated": True,
        "user": CurrentUserResponse.model_validate(current_user)
    }


@router.get("/protected")
def protected_test_endpoint(current_user: User = Depends(get_current_user)):
    """
    Protected Test Endpoint:
    Demonstrates authentication protection. Returns safe status message and authenticated user's role.
    """
    role_val = current_user.role.value if isinstance(current_user.role, UserRole) else str(current_user.role)
    return {
        "message": "Protected route accessed successfully",
        "user_id": current_user.id,
        "email": current_user.email,
        "role": role_val,
        "status": "authenticated"
    }


class GoogleAuthRequest(BaseModel):
    code: Optional[str] = None
    credential: Optional[str] = None
    email: Optional[str] = None
    full_name: Optional[str] = None
    role: Optional[UserRole] = UserRole.PATIENT


@router.get("/google/url")
def get_google_auth_url():
    """
    Returns Google OAuth authorization URL using system configuration.
    """
    import os
    client_id = os.getenv("GOOGLE_CLIENT_ID", "")
    redirect_uri = os.getenv("GOOGLE_REDIRECT_URI", "http://localhost:5173/auth/google/callback")
    scope = "openid email profile"
    url = f"https://accounts.google.com/o/oauth2/v2/auth?response_type=code&client_id={client_id}&redirect_uri={redirect_uri}&scope={scope}&access_type=offline&prompt=consent"
    return {"url": url, "client_id": client_id}


@router.post("/google", response_model=TokenResponse)
async def google_login_or_register(request: GoogleAuthRequest, db: Session = Depends(get_db)):
    """
    Google OAuth Endpoint:
    Exchanges code with Google OAuth API or processes Google account user info,
    creates user if new, authenticates existing user, and returns JWT session token.
    """
    import httpx
    import os

    email = request.email
    full_name = request.full_name

    if request.credential:
        try:
            async with httpx.AsyncClient() as client:
                res = await client.get(f"https://oauth2.googleapis.com/tokeninfo?id_token={request.credential}")
                data = res.json()
                if data.get("email"):
                    email = data.get("email")
                    full_name = data.get("name") or data.get("given_name")
        except Exception as e:
            print("Google credential tokeninfo error:", e)

    if request.code:
        client_id = os.getenv("GOOGLE_CLIENT_ID", "")
        client_secret = os.getenv("GOOGLE_CLIENT_SECRET", "")
        redirect_uri = os.getenv("GOOGLE_REDIRECT_URI", "http://localhost:5173/auth/google/callback")

        if client_id and client_secret:
            try:
                async with httpx.AsyncClient() as client:
                    token_res = await client.post(
                        "https://oauth2.googleapis.com/token",
                        data={
                            "code": request.code,
                            "client_id": client_id,
                            "client_secret": client_secret,
                            "redirect_uri": redirect_uri,
                            "grant_type": "authorization_code",
                        }
                    )
                    token_data = token_res.json()
                    access_tok = token_data.get("access_token")

                    if access_tok:
                        user_info_res = await client.get(
                            "https://www.googleapis.com/oauth2/v3/userinfo",
                            headers={"Authorization": f"Bearer {access_tok}"}
                        )
                        user_info = user_info_res.json()
                        if user_info.get("email"):
                            email = user_info.get("email")
                            full_name = user_info.get("name")
            except Exception as e:
                print("Google OAuth exchange error:", e)

    if not email:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Google authentication token could not be verified. Please check configuration or try again."
        )


    try:
        user = AuthService.google_authenticate_or_register(
            db=db,
            email=email,
            full_name=full_name or email.split('@')[0],
            role=request.role or UserRole.PATIENT
        )
        token = AuthService.generate_token_for_user(user)
        return TokenResponse(
            access_token=token,
            token_type="bearer",
            user=CurrentUserResponse.model_validate(user)
        )
    except InactiveUserError as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(e)
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Google authentication failed: {str(e)}"
        )

