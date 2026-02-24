import json
from langchain_openai import ChatOpenAI
from langchain.prompts import ChatPromptTemplate

llm = ChatOpenAI(model="gpt-4o-mini", temperature=0.7)

# ── Itinerary Chain ──────────────────────────────────────────────────────────

ITINERARY_PROMPT = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            "You are an expert travel planner. Generate a detailed travel itinerary "
            "and hotel recommendations as valid JSON. No markdown, no explanation—only JSON.",
        ),
        (
            "human",
            """Plan a trip with these details:
- Destination: {destination}
- Budget: ${budget} total
- Duration: {num_days} days
- Preferences: {preferences}

Weather forecast:
{weather_info}

Known hotels & attractions:
{places_info}

Return ONLY valid JSON in this exact schema:
{{
  "itinerary": [
    {{
      "day": 1,
      "title": "Day title",
      "activities": [
        {{
          "time": "09:00",
          "activity": "Description",
          "estimated_cost": 0,
          "location": "Place name"
        }}
      ]
    }}
  ],
  "hotels": [
    {{
      "name": "Hotel name",
      "price_per_night": 0,
      "rating": 4.5,
      "description": "Brief description",
      "address": "Address"
    }}
  ],
  "estimated_total_cost": 0,
  "budget_tips": ["tip1", "tip2"]
}}""",
        ),
    ]
)

itinerary_chain = ITINERARY_PROMPT | llm

# ── Packing List Chain ───────────────────────────────────────────────────────

PACKING_PROMPT = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            "You are a travel packing expert. Generate a categorized packing list "
            "as valid JSON. No markdown, no explanation—only JSON.",
        ),
        (
            "human",
            """Create a packing list for this trip:
- Destination: {destination}
- Duration: {num_days} days
- Preferences / activities: {preferences}

Weather forecast:
{weather_info}

Return ONLY valid JSON in this exact schema:
{{
  "categories": [
    {{
      "name": "Category name",
      "items": ["item1", "item2"]
    }}
  ]
}}

Include categories like: Clothing, Toiletries, Electronics, Documents, Gear/Accessories, Miscellaneous.
Tailor items to the weather and planned activities.""",
        ),
    ]
)

packing_chain = PACKING_PROMPT | llm


# ── Helpers ──────────────────────────────────────────────────────────────────

def parse_json_response(text: str) -> dict:
    """Extract JSON from LLM response, stripping markdown fences if present."""
    cleaned = text.strip()
    if cleaned.startswith("```"):
        # Remove opening fence (```json or ```)
        cleaned = cleaned.split("\n", 1)[1] if "\n" in cleaned else cleaned[3:]
    if cleaned.endswith("```"):
        cleaned = cleaned[:-3]
    return json.loads(cleaned.strip())


async def generate_itinerary(
    destination: str,
    budget: int,
    num_days: int,
    preferences: list[str],
    weather_info: str,
    places_info: str,
) -> dict:
    result = await itinerary_chain.ainvoke(
        {
            "destination": destination,
            "budget": budget,
            "num_days": num_days,
            "preferences": ", ".join(preferences) if preferences else "general sightseeing",
            "weather_info": weather_info,
            "places_info": places_info,
        }
    )
    return parse_json_response(result.content)


async def generate_packing_list(
    destination: str,
    num_days: int,
    preferences: list[str],
    weather_info: str,
) -> dict:
    result = await packing_chain.ainvoke(
        {
            "destination": destination,
            "num_days": num_days,
            "preferences": ", ".join(preferences) if preferences else "general sightseeing",
            "weather_info": weather_info,
        }
    )
    return parse_json_response(result.content)
