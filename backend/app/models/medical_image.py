from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from app.core.database import Base


class MedicalImage(Base):
    __tablename__ = "medical_images"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"), nullable=False)
    image_type = Column(String(100), nullable=False)  # e.g., Chest X-Ray, CT Scan, MRI
    file_path = Column(String(500), nullable=False)
    findings = Column(Text, nullable=True)
    gradcam_path = Column(String(500), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
