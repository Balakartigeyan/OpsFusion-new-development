from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Dict, Any
from ..ai.adapter import predict_from_sensor

router = APIRouter()


class PredictRequest(BaseModel):
    sensorData: List[Dict[str, Any]]


class PredictResponse(BaseModel):
    forecast: Dict[str, Any]
    recommendations: List[str]
    priority: str
    confidence: float


@router.post("/", response_model=PredictResponse)
async def predict(req: PredictRequest):
    result = await predict_from_sensor(req.sensorData)
    # Ensure keys exist
    return {
        'forecast': result.get('forecast', {'text': ''}),
        'recommendations': result.get('recommendations', []),
        'priority': result.get('priority', 'low'),
        'confidence': float(result.get('confidence', 0.0))
    }
