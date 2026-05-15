from typing import Literal

from pydantic import BaseModel, Field


class GenerateItineraryInput(BaseModel):
    destination: str
    startDate: str = Field(pattern=r"^\d{4}-\d{2}-\d{2}$")
    endDate: str = Field(pattern=r"^\d{4}-\d{2}-\d{2}$")
    interests: str
    budget: str
    travelers: int = Field(gt=0)


class Activity(BaseModel):
    time: str
    description: str
    location: str
    notes: str | None = None


class DayPlan(BaseModel):
    dayNumber: int
    date: str
    theme: str
    activities: list[Activity]


class HotelSuggestion(BaseModel):
    name: str
    description: str
    priceRange: str
    area: str


class GenerateItineraryOutput(BaseModel):
    tripName: str
    overview: str
    days: list[DayPlan]
    hotelSuggestions: list[HotelSuggestion]


class DiscoverDestinationsInput(BaseModel):
    travelInterests: str
    desiredAtmosphere: str


class DestinationRecommendation(BaseModel):
    destinationName: str
    description: str
    category: Literal["Hidden Gem", "Popular Landmark"]
    whyRecommended: str
    pointsOfInterest: list[str]


class DiscoverDestinationsOutput(BaseModel):
    recommendations: list[DestinationRecommendation]
