import os
import httpx

PLACES_BASE = "https://maps.googleapis.com/maps/api/place"


async def search_places(destination: str, query: str, max_results: int = 5) -> list[dict]:
    """Search for places (hotels, attractions) near a destination."""
    api_key = os.getenv("GOOGLE_MAPS_API_KEY")
    if not api_key:
        return []

    try:
        async with httpx.AsyncClient(timeout=10) as client:
            resp = await client.get(
                f"{PLACES_BASE}/textsearch/json",
                params={"query": f"{query} in {destination}", "key": api_key},
            )
            resp.raise_for_status()
            data = resp.json()

        results = []
        for place in data.get("results", [])[:max_results]:
            results.append(
                {
                    "name": place.get("name"),
                    "address": place.get("formatted_address"),
                    "rating": place.get("rating"),
                    "user_ratings_total": place.get("user_ratings_total", 0),
                    "price_level": place.get("price_level"),
                    "types": place.get("types", []),
                    "location": place.get("geometry", {}).get("location", {}),
                }
            )
        return results
    except Exception:
        return []


async def get_hotels(destination: str) -> list[dict]:
    """Get hotel suggestions for a destination."""
    return await search_places(destination, "hotels")


async def get_attractions(destination: str) -> list[dict]:
    """Get top attractions for a destination."""
    return await search_places(destination, "top attractions tourist spots")
