from datetime import datetime
from pydantic import BaseModel, ConfigDict
from typing import Optional, Dict, Any


class MedicalReportResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    patient_id: int
    report_title: str
    file_path: str
    extracted_text: Optional[str] = None
    structured_data_json: Optional[Dict[str, Any]] = None
    is_abnormal: bool
    created_at: datetime
