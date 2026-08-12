from datetime import datetime
from pydantic import BaseModel, ConfigDict
from typing import Optional, Dict, Any


class RiskPredictionRequest(BaseModel):
    disease_name: str
    patient_id: int
    features: Dict[str, Any]


class RiskPredictionResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    patient_id: int
    disease_name: str
    risk_score: float
    risk_level: str
    explainability_json: Optional[Dict[str, Any]] = None
    created_at: datetime
