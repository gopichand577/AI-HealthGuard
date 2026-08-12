from datetime import datetime
from pydantic import BaseModel, ConfigDict
from typing import Optional


class HealthProfileResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    patient_id: int
    height_cm: Optional[float] = None
    weight_kg: Optional[float] = None
    allergies: Optional[str] = None
    medical_conditions: Optional[str] = None
    emergency_contact: Optional[str] = None
    updated_at: datetime


class HealthMetricCreate(BaseModel):
    metric_type: str
    metric_value: float
    unit: Optional[str] = None


class HealthMetricResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    patient_id: int
    metric_type: str
    metric_value: float
    unit: Optional[str] = None
    recorded_at: datetime
