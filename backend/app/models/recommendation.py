from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from app.core.database import Base


class Recommendation(Base):
    __tablename__ = "recommendations"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"), nullable=False)
    category = Column(String(100), nullable=False)  # Lifestyle, Diet, Medication, Follow-up
    recommendation_text = Column(Text, nullable=False)
    priority = Column(String(50), default="Medium", nullable=False)  # High, Medium, Low
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
