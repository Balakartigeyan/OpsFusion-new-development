import os
import httpx
from typing import List, Dict, Any

OPENAI_KEY = os.getenv('OPENAI_API_KEY')
OLLAMA_URL = os.getenv('OLLAMA_URL')
OLLAMA_MODEL = os.getenv('OLLAMA_MODEL', 'mistral')


async def _call_openai(prompt: str) -> Dict[str, Any]:
    headers = {"Authorization": f"Bearer {OPENAI_KEY}", "Content-Type": "application/json"}
    body = {"model": "gpt-3.5-turbo", "messages": [{"role": "user", "content": prompt}], "max_tokens": 200}
    async with httpx.AsyncClient(timeout=15.0) as client:
        r = await client.post('https://api.openai.com/v1/chat/completions', json=body, headers=headers)
        r.raise_for_status()
        data = r.json()
        text = data['choices'][0]['message']['content']
        return {"forecast": {"text": text}, "confidence": 0.8}



async def chat_with_ollama(prompt: str, model: str = OLLAMA_MODEL) -> str:
    """Direct chat with Ollama."""
    if not OLLAMA_URL:
        return "Ollama URL not configured."
    
    try:
        res = await _call_ollama(prompt, model)
        return res.get('raw_text') or res.get('forecast', {}).get('text') or "No response from model."
    except Exception as e:
        return f"Error communicating with Ollama: {str(e)}"

async def _call_ollama(prompt: str, model: str = OLLAMA_MODEL) -> Dict[str, Any]:
    # Ollama simple generate API
    url = OLLAMA_URL.rstrip('/') + '/api/generate' # Updated to correct Ollama API endpoint
    payload = {"model": model, "prompt": prompt, "stream": False}
    async with httpx.AsyncClient(timeout=60.0) as client:
        r = await client.post(url, json=payload)
        if r.status_code == 200:
            try:
                data = r.json()
                text = data.get('response', '')
                return {"raw_text": text, "confidence": 0.75}
            except ValueError:
                return {"forecast": {"text": r.text}, "confidence": 0.5}
        else:
            r.raise_for_status()


def _heuristic(sensor_data: List[Dict[str, Any]]) -> Dict[str, Any]:
    temps = [d['value'] for d in sensor_data if d.get('sensor_type') == 'temperature']
    vibs = [d['value'] for d in sensor_data if d.get('sensor_type') == 'vibration']
    avg_temp = sum(temps) / len(temps) if temps else 0
    avg_vib = sum(vibs) / len(vibs) if vibs else 0
    if avg_temp > 80 or avg_vib > 1.0:
        return {"forecast": {"text": "High risk detected - schedule immediate maintenance."}, "confidence": 0.9}
    if avg_temp > 60 or avg_vib > 0.5:
        return {"forecast": {"text": "Moderate risk - monitor closely and plan maintenance."}, "confidence": 0.6}
    return {"forecast": {"text": "Normal operating conditions."}, "confidence": 0.4}


async def predict_from_sensor(sensor_data: List[Dict[str, Any]]) -> Dict[str, Any]:
    """Main entry point for prediction. Prefers Ollama when OLLAMA_URL is set, otherwise OpenAI if key present, else fallback heuristic."""
    prompt = f"You are an industrial maintenance assistant. Given these sensor readings (JSON array), provide a short maintenance forecast, recommended actions (3 items), and a confidence score between 0 and 1.\n\nSensorData:\n{sensor_data}\n"

    # Prefer Ollama when configured
    model_response = None
    if OLLAMA_URL:
        try:
            model_response = await _call_ollama(prompt, model=OLLAMA_MODEL)
        except Exception:
            model_response = None

    if not model_response and OPENAI_KEY:
        try:
            model_response = await _call_openai(prompt)
        except Exception:
            model_response = None

    if not model_response:
        # fallback heuristic
        return _heuristic(sensor_data)

    # At this point model_response may contain 'raw_text' (ollama) or {'forecast':{'text':...}}
    text = None
    confidence = None
    if 'raw_text' in model_response:
        text = model_response.get('raw_text')
        confidence = model_response.get('confidence', 0.6)
    elif 'forecast' in model_response and isinstance(model_response['forecast'], dict):
        text = model_response['forecast'].get('text')
        confidence = model_response.get('confidence', 0.6)
    else:
        # last resort: stringify
        text = str(model_response)
        confidence = float(model_response.get('confidence', 0.5)) if isinstance(model_response, dict) else 0.5

    # Try to parse JSON from model text
    import json, re
    recommendations = []
    priority = 'low'

    # attempt JSON parse
    parsed = None
    try:
        parsed = json.loads(text)
    except Exception:
        parsed = None

    if isinstance(parsed, dict):
        # If model returned structured JSON, map fields
        forecast_text = parsed.get('forecast') or parsed.get('text') or parsed.get('analysis') or text
        recommendations = parsed.get('recommendations') or parsed.get('actions') or []
        if isinstance(recommendations, str):
            recommendations = [recommendations]
        priority = parsed.get('priority') or parsed.get('severity') or priority
        confidence = parsed.get('confidence', confidence)
    else:
        forecast_text = text
        # heuristic: extract bullet points or numbered lists as recommendations
        # split by common separators
        bullets = re.findall(r"(?:\n|-|\d+\.|•)\s*(.+)", text)
        if bullets:
            # take first 5
            recommendations = [b.strip() for b in bullets][:5]
        else:
            # fallback: split into sentences and take top 3
            sents = re.split(r'[\.\!\?]\s+', text)
            recommendations = [s.strip() for s in sents if len(s.strip())>20][:3]

        # detect priority keywords
        lower = text.lower()
        if any(k in lower for k in ['critical', 'immediate', 'urgent', 'high risk', 'stop']):
            priority = 'critical'
        elif any(k in lower for k in ['high', 'severe']):
            priority = 'high'
        elif any(k in lower for k in ['moderate', 'medium']):
            priority = 'medium'
        else:
            priority = 'low'

    return {
        'forecast': {'text': forecast_text},
        'recommendations': recommendations,
        'priority': priority,
        'confidence': float(confidence or 0.0)
    }
