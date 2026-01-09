from fastapi import APIRouter, UploadFile, File, HTTPException
import shutil
import os
from ..db.import_excel import import_excel

router = APIRouter()


@router.post("/upload")
async def upload_import_excel(file: UploadFile = File(...)):
    # accept only excel files
    filename = file.filename
    if not filename.lower().endswith(('.xlsx', '.xls')):
        raise HTTPException(status_code=400, detail="Only .xlsx/.xls files are supported")

    tmp_dir = os.path.join(os.getcwd(), 'temp_uploads')
    os.makedirs(tmp_dir, exist_ok=True)
    dest_path = os.path.join(tmp_dir, filename)

    try:
        with open(dest_path, 'wb') as buffer:
            shutil.copyfileobj(file.file, buffer)
    finally:
        file.file.close()

    # run importer
    try:
        out_path = import_excel(dest_path)
        # read mapping and return
        import json
        with open(out_path, 'r', encoding='utf-8') as f:
            mapping = json.load(f)
        return {"mapping": mapping, "import_file": os.path.basename(out_path)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))