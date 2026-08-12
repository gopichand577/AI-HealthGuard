from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.schemas.assistant import ChatQueryRequest, ChatMessageResponse
from app.models.chat_history import ChatHistory

router = APIRouter(prefix="/assistant", tags=["RAG Assistant & Triage (Meghana)"])


@router.post("/query", response_model=ChatMessageResponse)
def query_assistant(request: ChatQueryRequest, db: Session = Depends(get_db)):
    """
    RAG healthcare knowledge query endpoint stub.
    Developer: Meghana
    """
    # Placeholder response structure
    return ChatMessageResponse(
        id=1,
        user_id=1,
        role="assistant",
        message="AI HealthGuard Assistant RAG pipeline will be integrated in Phase 6.",
        metadata_json={"disclaimer": "AI HealthGuard provides informational assistance only."},
        created_at="2026-01-01T00:00:00"
    )


@router.get("/history/{user_id}", response_model=List[ChatMessageResponse])
def get_chat_history(user_id: int, db: Session = Depends(get_db)):
    """
    Get user chat history.
    Developer: Meghana
    """
    return db.query(ChatHistory).filter(ChatHistory.user_id == user_id).all()
