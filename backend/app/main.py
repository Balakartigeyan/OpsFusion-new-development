from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
from .db.init_db import init_db

app = FastAPI(title="OpsFusion API")

# CORS for local dev
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
from .api import sensors, analytics, predict
app.include_router(sensors.router, prefix="/api/sensors")
app.include_router(analytics.router, prefix="/api/analytics")
app.include_router(predict.router, prefix="/api/predict")
from .api import imports
app.include_router(imports.router, prefix="/api/imports")
from .api import chat
app.include_router(chat.router, prefix="/api/chat")

@app.on_event("startup")
async def startup_event():
    # Initialize DB (creates sqlite file and sample data)
    await init_db()

@app.get("/api/health")
async def health():
    return {"status": "ok"}
