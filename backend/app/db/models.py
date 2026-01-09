from sqlmodel import SQLModel, Field, create_engine, Session, select
from typing import Optional, List
from datetime import datetime
import os

DATABASE_URL = os.getenv('DATABASE_URL', 'sqlite:///./dev.db')
engine = create_engine(DATABASE_URL, echo=False)


class Machine(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    type: Optional[str] = Field(default='unknown')
    status: Optional[str] = Field(default='online')
    efficiency: Optional[float] = Field(default=0.0)
    temperature: Optional[float] = None
    load: Optional[float] = None
    speed: Optional[float] = None
    location: Optional[str] = None
    lastMaintenance: Optional[datetime] = None
    nextMaintenance: Optional[datetime] = None
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)


class SensorData(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    machine_id: Optional[int]
    sensor_type: str
    value: float
    unit: Optional[str]
    timestamp: datetime = Field(default_factory=datetime.utcnow)


async def get_recent_sensors(limit: int = 50) -> List[dict]:
    # For simplicity use synchronous DB access wrapped in threadpool via SQLModel (small app)
    with Session(engine) as session:
        q = select(SensorData).order_by(SensorData.timestamp.desc()).limit(limit)
        rows = session.exec(q).all()
        return [r.dict() for r in rows]


async def aggregate_metrics() -> dict:
    with Session(engine) as session:
        q = select(SensorData)
        rows = session.exec(q).all()
        if not rows:
            return {
                'avg_temperature': 0,
                'avg_vibration': 0,
                'avg_current': 0,
                'count': 0
            }
        temps = [r.value for r in rows if r.sensor_type == 'temperature']
        vibs = [r.value for r in rows if r.sensor_type == 'vibration']
        currents = [r.value for r in rows if r.sensor_type == 'current']
        def avg(xs):
            return sum(xs) / len(xs) if xs else 0
        return {
            'avg_temperature': round(avg(temps), 2),
            'avg_vibration': round(avg(vibs), 4),
            'avg_current': round(avg(currents), 2),
            'count': len(rows)
        }


def create_tables():
    SQLModel.metadata.create_all(engine)


def get_or_create_machine(session: Session, name: str, **kwargs) -> Machine:
    statement = select(Machine).where(Machine.name == name)
    existing = session.exec(statement).first()
    if existing:
        # update fields if provided
        for k, v in kwargs.items():
            if hasattr(existing, k) and v is not None:
                setattr(existing, k, v)
        existing.updatedAt = datetime.utcnow()
        session.add(existing)
        session.commit()
        session.refresh(existing)
        return existing

    m = Machine(name=name, **{k: v for k, v in kwargs.items() if v is not None})
    session.add(m)
    session.commit()
    session.refresh(m)
    return m
