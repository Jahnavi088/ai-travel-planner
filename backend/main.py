import json
import asyncio
from contextlib import asynccontextmanager

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

load_dotenv()

from services.weather import get_weather_forecast
from services.maps import get_hotels, get_attractions
from chains import generate_itinerary, generate_packing_list


# ── Models ───────────────────────────────────────────────────────────────────

class TripRequest(BaseModel):
    destination: str = Field(..., min_length=1, examples=["Paris, France"])
    budget: int = Field(..., gt=0, examples=[2000])
    num_days: int = Field(..., ge=1, le=30, examples=[5])
    preferences: list[str] = Field(default_factory=list, examples=[["culture", "food"]])


# ── App ──────────────────────────────────────────────────────────────────────

@asynccontextmanager
async def lifespan(app: FastAPI):
    yield

app = FastAPI(title="AI Travel Planner", version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Routes ───────────────────────────────────────────────────────────────────

@app.get("/api/health")
async def health():
    return {"status": "ok"}


@app.post("/api/plan-trip")
async def plan_trip(req: TripRequest):
    try:
        # 1. Fetch external data in parallel
        weather_task = get_weather_forecast(req.destination)
        hotels_task = get_hotels(req.destination)
        attractions_task = get_attractions(req.destination)

        weather, hotels, attractions = await asyncio.gather(
            weather_task, hotels_task, attractions_task
        )

        weather_info = json.dumps(weather, indent=2)
        places_info = json.dumps({"hotels": hotels, "attractions": attractions}, indent=2)

        # 2. Generate AI content in parallel
        itinerary_task = generate_itinerary(
            destination=req.destination,
            budget=req.budget,
            num_days=req.num_days,
            preferences=req.preferences,
            weather_info=weather_info,
            places_info=places_info,
        )
        packing_task = generate_packing_list(
            destination=req.destination,
            num_days=req.num_days,
            preferences=req.preferences,
            weather_info=weather_info,
        )

        itinerary_data, packing_data = await asyncio.gather(
            itinerary_task, packing_task
        )

        # 3. Assemble response
        return {
            "destination": req.destination,
            "budget": req.budget,
            "num_days": req.num_days,
            "preferences": req.preferences,
            "weather": weather,
            "itinerary": itinerary_data.get("itinerary", []),
            "hotels": itinerary_data.get("hotels", []),
            "estimated_total_cost": itinerary_data.get("estimated_total_cost"),
            "budget_tips": itinerary_data.get("budget_tips", []),
            "packing_list": packing_data.get("categories", []),
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
