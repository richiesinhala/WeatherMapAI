import requests
import os
from dotenv import load_dotenv
import math

load_dotenv()

API_KEY = os.getenv("OPENWEATHER_API_KEY")

# Helper to convert wind degrees to cardinal direction
def wind_deg_to_dir(deg):
    dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"]
    ix = round(deg / 45) % 8
    return dirs[ix]

def get_weather_data(city: str):
    """
    Fetch weather data from OpenWeatherMap API for a given city.
    Returns a dict with temperature, feels_like, humidity, wind speed/direction,
    chance of rain, comfort score, and suggestion.
    """
    if not API_KEY:
        return {"error": "Missing API key"}

    url = f"http://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric"

    try:
        response = requests.get(url)
        response.raise_for_status()
        data = response.json()

        # Extract values
        temp = data["main"]["temp"]
        feels_like = data["main"]["feels_like"]
        humidity = data["main"]["humidity"]
        wind_speed = data["wind"]["speed"]
        wind_deg = data["wind"].get("deg", 0)
        wind_dir = wind_deg_to_dir(wind_deg)

        # Chance of rain (if rain data exists)
        chance_of_rain = "0%"
        if "rain" in data and "1h" in data["rain"]:
            chance_of_rain = f"{min(int(data['rain']['1h'] * 10), 100)}%"

        # Simple comfort score: 100 - abs(22-temp)*3 - humidity/2
        comfort_score = max(0, min(100, int(100 - abs(22 - temp)*3 - humidity/2)))

        # Suggestion based on temp
        if temp >= 30:
            suggestion = "🔥 It's hot outside. Stay hydrated!"
        elif temp >= 20:
            suggestion = "🌤 Nice weather. Enjoy your day!"
        elif temp >= 10:
            suggestion = "🌥 Cool weather. Take a light jacket."
        else:
            suggestion = "❄️ Cold! Bundle up!"

        return {
            "city": city,
            "temperature": temp,
            "feels_like": feels_like,
            "humidity": humidity,
            "wind_speed": wind_speed,
            "wind_dir": wind_dir,
            "chance_of_rain": chance_of_rain,
            "comfort_score": comfort_score,
            "suggestion": suggestion
        }

    except requests.exceptions.HTTPError:
        return {"error": f"Could not fetch weather data for '{city}'. Check city name or API key."}
    except KeyError:
        return {"error": "Incomplete data from API"}
    except Exception as e:
        return {"error": f"Error: {str(e)}"}
