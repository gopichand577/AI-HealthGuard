from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.schemas.image import MedicalImageResponse
from app.models.medical_image import MedicalImage
from app.services.file_service import FileService

router = APIRouter(prefix="/images", tags=["Medical Image Analysis (Sai)"])


@router.post("/analyze", response_model=MedicalImageResponse)
def analyze_medical_image(
    patient_id: int = Form(...),
    image_type: str = Form(...),
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    """
    Upload and analyze medical image scan placeholder endpoint.
    Developer: Sai
    """
    file_path = FileService.save_upload_file(file, subfolder="images")
    image_rec = MedicalImage(
        patient_id=patient_id,
        image_type=image_type,
        file_path=file_path,
        findings="Vision model inference & Grad-CAM map will be generated in Phase 5",
        gradcam_path=""
    )
    db.add(image_rec)
    db.commit()
    db.refresh(image_rec)
    return image_rec


@router.get("/patient/{patient_id}", response_model=List[MedicalImageResponse])
def get_patient_images(patient_id: int, db: Session = Depends(get_db)):
    """
    List uploaded medical images and findings for a patient.
    Developer: Sai
    """
    return db.query(MedicalImage).filter(MedicalImage.patient_id == patient_id).all()
