from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, JSON, DateTime, ForeignKey
from app.core.database import Base


class RiskPrediction(Base):
    __tablename__ = "risk_predictions"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"), nullable=False)
    disease_name = Column(String(150), nullable=False)
    risk_score = Column(Float, nullable=False)  # 0.0 to 1.0
    risk_level = Column(String(50), nullable=False)  # Low, Moderate, High
    explainability_json = Column(JSON, nullable=True)  # SHAP feature contributions
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
