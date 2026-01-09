from fastapi import APIRouter
from pydantic import BaseModel
from ..ai.adapter import chat_with_ollama

router = APIRouter()

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

@router.post("/", response_model=ChatResponse)
async def chat(req: ChatRequest):
    response = await chat_with_ollama(req.message)
    return {"response": response}
