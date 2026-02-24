import os
import httpx

OPENWEATHERMAP_BASE = "https://api.openweathermap.org/data/2.5"


async def get_weather_forecast(destination: str) -> dict:
    """Fetch 5-day weather forecast for a destination city."""
    api_key = os.getenv("OPENWEATHERMAP_API_KEY")
    if not api_key:
        return {"error": "OPENWEATHERMAP_API_KEY not set", "forecasts": []}

    try:
        async with httpx.AsyncClient(timeout=10) as client:
            resp = await client.get(
                f"{OPENWEATHERMAP_BASE}/forecast",
                params={"q": destination, "appid": api_key, "units": "metric", "cnt": 40},
            )
            resp.raise_for_status()
            data = resp.json()

        daily: list[dict] = []
        seen_dates: set[str] = set()
        for entry in data.get("list", []):
            date = entry["dt_txt"].split(" ")[0]
            if date not in seen_dates:
                seen_dates.add(date)
                daily.append(
                    {
                        "date": date,
                        "temp_min": entry["main"]["temp_min"],
                        "temp_max": entry["main"]["temp_max"],
                        "description": entry["weather"][0]["description"],
                        "icon": entry["weather"][0]["icon"],
                    }
                )
            if len(daily) >= 5:
                break

        return {"city": data.get("city", {}).get("name", destination), "forecasts": daily}
    except httpx.HTTPStatusError as e:
        return {"error": f"Weather API error: {e.response.status_code}", "forecasts": []}
    except Exception as e:
        return {"error": str(e), "forecasts": []}
