import os
from contextlib import asynccontextmanager

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from ai_service import discover_destinations, generate_itinerary
from models import (
    DiscoverDestinationsInput,
    DiscoverDestinationsOutput,
    GenerateItineraryInput,
    GenerateItineraryOutput,
)

load_dotenv()


@asynccontextmanager
async def lifespan(_: FastAPI):
    yield


app = FastAPI(
    title="TripGeniusAI Python API",
    description="AI travel planning backend for Incredible India",
    version="1.0.0",
    lifespan=lifespan,
)

origins = os.getenv(
    "CORS_ORIGINS",
    "http://localhost:9002,http://127.0.0.1:9002",
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in origins if o.strip()],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {
        "service": "TripGeniusAI Python API",
        "status": "ok",
        "docs": "/docs",
    }


@app.get("/health")
async def health():
    has_key = bool(
        os.getenv("GOOGLE_GENAI_API_KEY") or os.getenv("GEMINI_API_KEY")
    )
    return {"status": "ok", "gemini_configured": has_key}


@app.post("/api/itinerary", response_model=GenerateItineraryOutput)
async def api_generate_itinerary(body: GenerateItineraryInput):
    try:
        return generate_itinerary(body)
    except RuntimeError as e:
        raise HTTPException(status_code=503, detail=str(e)) from e
    except Exception as e:
        raise HTTPException(
            status_code=500, detail=f"Itinerary generation failed: {e}"
        ) from e


@app.post("/api/discover", response_model=DiscoverDestinationsOutput)
async def api_discover_destinations(body: DiscoverDestinationsInput):
    try:
        return discover_destinations(body)
    except RuntimeError as e:
        raise HTTPException(status_code=503, detail=str(e)) from e
    except Exception as e:
        raise HTTPException(
            status_code=500, detail=f"Discovery failed: {e}"
        ) from e
