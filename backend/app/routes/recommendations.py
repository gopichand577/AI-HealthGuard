from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.schemas.recommendation import RecommendationResponse
from app.models.recommendation import Recommendation

router = APIRouter(prefix="/recommendations", tags=["Recommendations (Meghana)"])


@router.get("/patient/{patient_id}", response_model=List[RecommendationResponse])
def get_patient_recommendations(patient_id: int, db: Session = Depends(get_db)):
    """
    Get personalized health and lifestyle recommendations for patient.
    Developer: Meghana
    """
    return db.query(Recommendation).filter(Recommendation.patient_id == patient_id).all()
