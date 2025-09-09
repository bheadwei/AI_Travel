from pydantic import BaseModel
from typing import List

class ItineraryRequest(BaseModel):
    prompt: str

class Activity(BaseModel):
    time: str
    type: str
    name: str
    description: str

class DayPlan(BaseModel):
    day: int
    theme: str
    activities: List[Activity]

class ItineraryResponse(BaseModel):
    title: str
    days: List[DayPlan]
