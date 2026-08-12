from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.schemas.report import MedicalReportResponse
from app.models.medical_report import MedicalReport
from app.services.file_service import FileService

router = APIRouter(prefix="/reports", tags=["Medical Reports (Sai)"])


@router.post("/upload", response_model=MedicalReportResponse)
def upload_medical_report(
    patient_id: int = Form(...),
    report_title: str = Form(...),
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    """
    Upload and parse medical report PDF/Image placeholder endpoint.
    Developer: Sai
    """
    file_path = FileService.save_upload_file(file, subfolder="reports")
    report = MedicalReport(
        patient_id=patient_id,
        report_title=report_title,
        file_path=file_path,
        extracted_text="Text extraction will be processed in Phase 4",
        structured_data_json={},
        is_abnormal=False
    )
    db.add(report)
    db.commit()
    db.refresh(report)
    return report


@router.get("/patient/{patient_id}", response_model=List[MedicalReportResponse])
def get_patient_reports(patient_id: int, db: Session = Depends(get_db)):
    """
    List uploaded medical reports for a patient.
    Developer: Sai
    """
    return db.query(MedicalReport).filter(MedicalReport.patient_id == patient_id).all()
