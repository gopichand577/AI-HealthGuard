from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from app.core.database import get_db
from app.schemas.health import HealthProfileResponse, HealthMetricCreate, HealthMetricResponse
from app.services.health_service import HealthService

router = APIRouter(prefix="/health-data", tags=["Health Metrics & Profile"])


@router.get("/profile/{patient_id}", response_model=HealthProfileResponse)
def get_health_profile(patient_id: int, db: Session = Depends(get_db)):
    """
    Get patient health profile summary.
    """
    profile = HealthService.get_health_profile(db, patient_id)
    if not profile:
        raise HTTPException(status_code=404, detail="Health profile not found")
    return profile


@router.post("/metrics/{patient_id}", response_model=HealthMetricResponse)
def add_health_metric(patient_id: int, metric: HealthMetricCreate, db: Session = Depends(get_db)):
    """
    Record a new physiological metric for a patient.
    """
    return HealthService.add_health_metric(db, patient_id, metric)


@router.get("/metrics/{patient_id}", response_model=List[HealthMetricResponse])
def get_metrics_history(patient_id: int, metric_type: Optional[str] = None, db: Session = Depends(get_db)):
    """
    Get historical metrics for patient.
    """
    return HealthService.get_health_metrics_history(db, patient_id, metric_type)
