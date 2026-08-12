from datetime import datetime
from pydantic import BaseModel, ConfigDict
from typing import Optional


class MedicalImageResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    patient_id: int
    image_type: str
    file_path: str
    findings: Optional[str] = None
    gradcam_path: Optional[str] = None
    created_at: datetime
