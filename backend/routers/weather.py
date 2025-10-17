# routers/weather.py
from fastapi import APIRouter
from services.openweather_service import get_weather_data

router = APIRouter()

@router.get("/api/weather/{city}")
def get_weather(city: str):
    """
    Returns weather data for the given city.
    Includes temperature, feels like, humidity, wind, chance of rain,
    comfort score, and suggestion.
    """
    data = get_weather_data(city)

    # Handle errors from the service
    if "error" in data:
        return {"error": data["error"]}

    return data
