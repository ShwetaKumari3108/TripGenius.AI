import json
import os
from typing import TypeVar

from pydantic import BaseModel

from models import (
    DiscoverDestinationsInput,
    DiscoverDestinationsOutput,
    GenerateItineraryInput,
    GenerateItineraryOutput,
)

T = TypeVar("T", bound=BaseModel)

ITINERARY_PROMPT = """You are TripGeniusAI, an expert on Indian tourism. Create a detailed itinerary for a trip in India.

CRITICAL INSTRUCTIONS:
1. DO NOT include any flight bookings, flight times, or air travel logistics.
2. Focus on places to visit, local experiences, weather, hotels matching budget, and local transport.
3. Suggest authentic regional food and restaurants.

Context:
- Destination: {destination}
- Dates: {startDate} to {endDate}
- Budget Level: {budget}
- Travelers: {travelers}
- Interests: {interests}
"""

DISCOVER_PROMPT = """You are an expert Indian travel agent for TripGeniusAI.
Recommend 3-5 suitable travel destinations EXCLUSIVELY within India.
Consider diverse regions. Categorize each as 'Hidden Gem' or 'Popular Landmark'.

User's Interests: {travelInterests}
Desired Atmosphere: {desiredAtmosphere}
"""


def _get_model():
    api_key = os.getenv("GOOGLE_GENAI_API_KEY") or os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise RuntimeError(
            "GOOGLE_GENAI_API_KEY is not set. Add it to python-api/.env"
        )

    import google.generativeai as genai

    genai.configure(api_key=api_key)
    model_name = os.getenv("GEMINI_MODEL", "gemini-2.0-flash")
    return genai.GenerativeModel(model_name)


def _generate_json(prompt: str, schema: type[T]) -> T:
    model = _get_model()
    response = model.generate_content(
        f"{prompt}\n\nReturn valid JSON matching this structure:\n{schema.model_json_schema()}",
        generation_config={"response_mime_type": "application/json"},
    )
    text = response.text or "{}"
    return schema.model_validate(json.loads(text))


def generate_itinerary(data: GenerateItineraryInput) -> GenerateItineraryOutput:
    prompt = ITINERARY_PROMPT.format(**data.model_dump())
    return _generate_json(prompt, GenerateItineraryOutput)


def discover_destinations(
    data: DiscoverDestinationsInput,
) -> DiscoverDestinationsOutput:
    prompt = DISCOVER_PROMPT.format(**data.model_dump())
    return _generate_json(prompt, DiscoverDestinationsOutput)
