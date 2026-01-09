from fastapi import APIRouter
from ..db.models import aggregate_metrics

router = APIRouter()

@router.get("/")
async def analytics():
    """Return aggregated analytics (avg temperature, vibration, energy)."""
    metrics = await aggregate_metrics()
    return {"data": metrics}
