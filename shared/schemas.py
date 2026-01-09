from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class SensorDatum(BaseModel):
    id: Optional[int]
    machine_id: Optional[int]
    sensor_type: str
    value: float
    unit: Optional[str]
    timestamp: datetime

class PredictRequest(BaseModel):
    sensorData: List[SensorDatum]

class PredictResponse(BaseModel):
    forecast: dict
    confidence: float
