from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from .models import ItineraryRequest, ItineraryResponse
from .services import itinerary_service

app = FastAPI(
    title="AI Travel Planner MVP",
    description="An API to generate travel itineraries using a Large Language Model.",
    version="1.0.0"
)

# Configure CORS (Cross-Origin Resource Sharing)
# This allows the frontend (running on a different origin) to communicate with the backend.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, you should restrict this to your frontend's domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    """A simple endpoint to check if the API is running."""
    return {"message": "Welcome to the AI Travel Planner API. Use the /docs endpoint to see the API documentation."}

@app.post("/api/generate-itinerary", response_model=ItineraryResponse)
async def generate_itinerary(request: ItineraryRequest):
    """
    Receives a user's travel prompt and returns a structured itinerary.
    """
    if not request.prompt or not request.prompt.strip():
        raise HTTPException(status_code=400, detail="Prompt cannot be empty.")

    try:
        # Call the service to generate the itinerary (async)
        itinerary = await itinerary_service.generate(request.prompt)
        return itinerary
    except Exception as e:
        detail = str(e)
        if "超時" in detail:
            raise HTTPException(status_code=504, detail="服務響應超時，請稍後再試")
        if "格式錯誤" in detail:
            raise HTTPException(status_code=422, detail="生成結果格式錯誤，請重新嘗試")
        # Generic 500
        raise HTTPException(status_code=500, detail=detail)
