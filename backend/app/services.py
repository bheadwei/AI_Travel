import os
import google.generativeai as genai
from dotenv import load_dotenv
from .models import ItineraryResponse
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
        self.model = genai.GenerativeModel('gemini-2.5-pro')

    def generate(self, prompt: str) -> ItineraryResponse:
        full_prompt = f"{SYSTEM_PROMPT}\n\nUser Request: {prompt}"
        
        try:
            response = self.model.generate_content(full_prompt)
            
            # Clean the response text to ensure it's a valid JSON string
            # Remove potential markdown code blocks and leading/trailing whitespace
            cleaned_text = re.sub(r'^```json\s*|\s*```$', '', response.text, flags=re.MULTILINE).strip()

            # Parse the cleaned text into a dictionary
            json_data = json.loads(cleaned_text)
            
            # Validate the dictionary against the Pydantic model
            # This will raise a ValidationError if the structure is incorrect
            return ItineraryResponse.parse_obj(json_data)

        except (json.JSONDecodeError, Exception) as e:
            # In a real application, you would log the error in more detail
            print(f"Error generating or parsing itinerary: {e}")
            print(f"Raw AI response was: {response.text if 'response' in locals() else 'No response'}")
            # Re-raise a generic exception to be caught by the API layer
            raise Exception("Failed to generate a valid itinerary from the AI model.")

# Create a single instance of the service to be used by the API
itinerary_service = ItineraryService()
