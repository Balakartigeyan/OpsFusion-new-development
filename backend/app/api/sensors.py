from fastapi import APIRouter
from ..db.models import get_recent_sensors

router = APIRouter()

@router.get("/")
async def latest_sensors(limit: int = 50):
    """Return the latest sensor measurements."""
    sensors = await get_recent_sensors(limit=limit)
    return {"data": sensors}
