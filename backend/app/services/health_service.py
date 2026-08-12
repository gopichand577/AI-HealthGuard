from sqlalchemy.orm import Session
from typing import List, Optional
from app.models.health_profile import HealthProfile
from app.models.health_metric import HealthMetric
from app.schemas.health import HealthMetricCreate


class HealthService:
    @staticmethod
    def get_health_profile(db: Session, patient_id: int) -> Optional[HealthProfile]:
        return db.query(HealthProfile).filter(HealthProfile.patient_id == patient_id).first()

    @staticmethod
    def add_health_metric(db: Session, patient_id: int, metric: HealthMetricCreate) -> HealthMetric:
        record = HealthMetric(
            patient_id=patient_id,
            metric_type=metric.metric_type,
            metric_value=metric.metric_value,
            unit=metric.unit
        )
        db.add(record)
        db.commit()
        db.refresh(record)
        return record

    @staticmethod
    def get_health_metrics_history(db: Session, patient_id: int, metric_type: Optional[str] = None) -> List[HealthMetric]:
        query = db.query(HealthMetric).filter(HealthMetric.patient_id == patient_id)
        if metric_type:
            query = query.filter(HealthMetric.metric_type == metric_type)
        return query.order_by(HealthMetric.recorded_at.desc()).all()
