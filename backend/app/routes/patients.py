from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.schemas.patient import PatientResponse, PatientCreate
from app.services.patient_service import PatientService

router = APIRouter(prefix="/patients", tags=["Patients"])


@router.get("/", response_model=List[PatientResponse])
def get_patients(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """
    List patient records.
    """
    return PatientService.list_patients(db, skip, limit)


@router.get("/{patient_id}", response_model=PatientResponse)
def get_patient(patient_id: int, db: Session = Depends(get_db)):
    """
    Get patient record by ID.
    """
    patient = PatientService.get_patient_by_id(db, patient_id)
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    return patient


@router.post("/", response_model=PatientResponse)
def create_patient(user_id: int, data: PatientCreate, db: Session = Depends(get_db)):
    """
    Create patient profile placeholder.
    """
    return PatientService.create_patient_profile(db, user_id, data)
