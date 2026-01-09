"""
Import equipment and sensors from an Excel file and upsert machines into the SQLite DB.

Usage (PowerShell):
  cd backend
  . .\.venv\Scripts\Activate.ps1
  python -m app.db.import_excel "C:\path\to\IP21xPI Tags Malaysia.xlsx"

The script will:
- read the first sheet of the workbook
- attempt to detect columns for equipment id/name and sensor code/name
- upsert machines into the database
- write a JSON mapping to `backend/imports/equipment_sensors.json`

This script requires pandas and openpyxl (added to requirements.txt).
"""
import sys
import os
import json
from typing import List
import pandas as pd
from sqlmodel import Session
from .models import engine, create_tables, get_or_create_machine

# column detection hints
MACHINE_NAME_COLS = ['equipment_name', 'equipment', 'name', 'machine_name', 'machine']
MACHINE_ID_COLS = ['equipment_id', 'machine_id', 'id', 'code', 'tag']
SENSOR_CODE_COLS = ['sensor_code', 'sensor_id', 'sensor_tag', 'sensor']
SENSOR_NAME_COLS = ['sensor_name', 'sensor', 'description']
SENSOR_TYPE_COLS = ['sensor_type', 'type']


def detect_column(cols: List[str], candidates: List[str]):
    cols_lower = [c.lower() for c in cols]
    for cand in candidates:
        if cand in cols_lower:
            return cols[cols_lower.index(cand)]
    # partial match
    for cand in candidates:
        for c in cols:
            if cand in c.lower():
                return c
    return None


def import_excel(path: str) -> str:
    """Read the spreadsheet at `path`, upsert machines and write a mapping JSON.

    Returns the path to the written JSON mapping file.
    """
    if not os.path.exists(path):
        raise FileNotFoundError(path)

    df = pd.read_excel(path, sheet_name=0)
    cols = list(df.columns)

    machine_name_col = detect_column(cols, MACHINE_NAME_COLS)
    machine_id_col = detect_column(cols, MACHINE_ID_COLS)
    sensor_code_col = detect_column(cols, SENSOR_CODE_COLS)
    sensor_name_col = detect_column(cols, SENSOR_NAME_COLS)
    sensor_type_col = detect_column(cols, SENSOR_TYPE_COLS)

    # create tables if not exist
    create_tables()

    mapping = {}

    with Session(engine) as session:
        for idx, row in df.iterrows():
            machine_name = row.get(machine_name_col) if machine_name_col else None
            machine_id = row.get(machine_id_col) if machine_id_col else None
            sensor_code = row.get(sensor_code_col) if sensor_code_col else None
            sensor_name = row.get(sensor_name_col) if sensor_name_col else None
            sensor_type = row.get(sensor_type_col) if sensor_type_col else None

            if not machine_name or (isinstance(machine_name, float) and pd.isna(machine_name)):
                # try to find any non-null string-like in the row
                possible = [v for v in row.tolist() if isinstance(v, str) and len(v) > 2]
                machine_name = possible[0] if possible else f"machine_{idx}"

            # Upsert machine with minimal metadata
            machine = get_or_create_machine(session, str(machine_name))

            key = f"{machine.id}:{machine.name}"
            mapping.setdefault(key, [])
            mapping[key].append({
                'sensor_code': str(sensor_code) if sensor_code is not None and not (isinstance(sensor_code, float) and pd.isna(sensor_code)) else None,
                'sensor_name': str(sensor_name) if sensor_name is not None and not (isinstance(sensor_name, float) and pd.isna(sensor_name)) else None,
                'sensor_type': str(sensor_type) if sensor_type is not None and not (isinstance(sensor_type, float) and pd.isna(sensor_type)) else None,
            })

    # ensure imports folder exists
    out_dir = os.path.join(os.path.dirname(__file__), '..', 'imports')
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, 'equipment_sensors.json')
    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump(mapping, f, indent=2, ensure_ascii=False)

    return out_path


if __name__ == '__main__':
    if len(sys.argv) < 2:
        print('Usage: python -m app.db.import_excel <path-to-xlsx>')
        sys.exit(1)
    path = sys.argv[1]
    print('Importing', path)
    out = import_excel(path)
    print('Wrote mapping to', out)