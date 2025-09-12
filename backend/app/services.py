import os
import google.generativeai as genai
from dotenv import load_dotenv
from .models import ItineraryResponse
import asyncio
from typing import Optional
import json
import re

# Load environment variables from .env file
load_dotenv()

# Configure the Gemini API key
GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")
if not GOOGLE_API_KEY:
    raise ValueError("GOOGLE_API_KEY not found in environment variables.")
genai.configure(api_key=GOOGLE_API_KEY)

# This is the core prompt that instructs the AI model.
# It's crucial for ensuring the output is in the correct JSON format.
SYSTEM_PROMPT = """
You are a professional travel planner. Your task is to generate a detailed, logical, and personalized travel itinerary based on the user's request.

You MUST follow these rules:
1.  Your response MUST be a single, valid JSON object. Do not include any text or markdown formatting like "```json" before or after the JSON block.
2.  The JSON object must strictly adhere to the following Pydantic model structure:
    {
      "title": "A creative and fitting title for the trip",
      "days": [
        {
          "day": 1,
          "theme": "A short theme for the day",
          "activities": [
            {
              "time": "HH:MM",
              "type": "ATTRACTION | RESTAURANT | NIGHT_MARKET | OTHER",
              "name": "Name of the place",
              "description": "A brief, compelling description (max 30 words)."
            }
          ]
        }
      ]
    }
3.  The itinerary should be realistic. Consider travel times between locations. Do not cram too many activities into one day.
4.  Base your recommendations on popular and well-regarded locations.
"""

class ItineraryService:
    def __init__(self):
        self.model = genai.GenerativeModel('gemini-2.5-flash')

    async def generate(self, prompt: str, timeout_seconds: float = 60.0) -> ItineraryResponse:
        full_prompt = f"{SYSTEM_PROMPT}\n\nUser Request: {prompt}"

        try:
            response = await asyncio.wait_for(
                self._generate_async(full_prompt),
                timeout=timeout_seconds
            )

            cleaned_text = re.sub(r'^```json\s*|\s*```$', '', response.text, flags=re.MULTILINE).strip()

            json_data = json.loads(cleaned_text)

            return ItineraryResponse.parse_obj(json_data)

        except asyncio.TimeoutError:
            raise Exception("AI 模型響應超時，請稍後再試")
        except json.JSONDecodeError as e:
            print(f"Error parsing JSON: {e}")
            print(f"Raw AI response was: {response.text if 'response' in locals() else 'No response'}")
            raise Exception("生成結果格式錯誤，請重新嘗試")
        except Exception as e:
            print(f"Error generating itinerary: {e}")
            if 'response' in locals():
                print(f"Raw AI response was: {response.text}")
            raise Exception("生成行程失敗，請稍後再試")

    async def _generate_async(self, prompt: str):
        loop = asyncio.get_event_loop()
        return await loop.run_in_executor(None, lambda: self.model.generate_content(prompt))

# Create a single instance of the service to be used by the API
itinerary_service = ItineraryService()
