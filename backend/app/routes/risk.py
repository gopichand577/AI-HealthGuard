from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.schemas.prediction import RiskPredictionRequest, RiskPredictionResponse
from app.models.risk_prediction import RiskPrediction

router = APIRouter(prefix="/risk", tags=["Disease Risk & Explainability (Gopi)"])


@router.post("/predict", response_model=RiskPredictionResponse)
def predict_risk(request: RiskPredictionRequest, db: Session = Depends(get_db)):
    """
    Disease risk prediction & SHAP explainability endpoint stub.
    Developer: Gopi
    """
    # Placeholder response structure
    return RiskPredictionResponse(
        id=1,
        patient_id=request.patient_id,
        disease_name=request.disease_name,
        risk_score=0.0,
        risk_level="Pending Assessment",
        explainability_json={"note": "Feature importance assessment will be integrated in Phase 3"},
        created_at="2026-01-01T00:00:00"
    )


@router.get("/history/{patient_id}", response_model=List[RiskPredictionResponse])
def get_patient_risk_history(patient_id: int, db: Session = Depends(get_db)):
    """
    Fetch patient historical risk prediction assessments.
    Developer: Gopi
    """
    return db.query(RiskPrediction).filter(RiskPrediction.patient_id == patient_id).all()
