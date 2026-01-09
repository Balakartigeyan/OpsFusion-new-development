import asyncio
from .models import create_tables, SensorData, engine
from sqlmodel import Session, select
from datetime import datetime, timedelta

async def init_db():
    # Create tables
    create_tables()

    # Seed sample data if empty
    with Session(engine) as session:
        existing = session.exec(select(SensorData).limit(1)).all()
        if existing:
            return

        # VMM Machines
        machines = [
            {'name': 'CN01', 'type': 'loader'},
            {'name': 'DN10', 'type': 'unloader'},
            {'name': 'DN11', 'type': 'unloader'},
            {'name': 'DN12', 'type': 'unloader'},
            {'name': 'ER01', 'type': 'stacker_reclaimer'},
            {'name': 'ER02', 'type': 'stacker_reclaimer'},
            {'name': 'ER04', 'type': 'stacker_reclaimer'},
            {'name': 'RC05', 'type': 'reclaimer'},
            {'name': 'EP03', 'type': 'stacker'},
        ]
        
        from .models import get_or_create_machine
        machine_objs = []
        for m in machines:
            machine_objs.append(get_or_create_machine(session, m['name'], type=m['type']))
        
        # Generate sensor data
        now = datetime.utcnow()
        sample = []
        import random
        
        for m_obj in machine_objs:
            # Generate 20 readings per machine
            for i in range(1, 21):
                # Randomize slightly around a base value
                base_temp = 30 + random.uniform(-5, 5)
                base_vib = 0.02 + random.uniform(0, 0.05)
                base_curr = 10 + random.uniform(-2, 5)
                
                sample.append(SensorData(machine_id=m_obj.id, sensor_type='temperature', value=base_temp + i*0.1, unit='C', timestamp=now - timedelta(seconds=i*30)))
                sample.append(SensorData(machine_id=m_obj.id, sensor_type='vibration', value=base_vib + i*0.001, unit='g', timestamp=now - timedelta(seconds=i*30)))
                sample.append(SensorData(machine_id=m_obj.id, sensor_type='current', value=base_curr + i*0.2, unit='A', timestamp=now - timedelta(seconds=i*30)))
                
        session.add_all(sample)
        session.commit()
