from datetime import datetime
from pydantic import BaseModel, ConfigDict
from typing import Optional, Dict, Any


class ChatQueryRequest(BaseModel):
    query: str


class ChatMessageResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    role: str
    message: str
    metadata_json: Optional[Dict[str, Any]] = None
    created_at: datetime
