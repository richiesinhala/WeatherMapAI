import React from "react";

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const getWeatherClass = (temp) => {
    if (temp >= 30) return "hot";
    if (temp >= 20) return "warm";
    if (temp >= 10) return "cool";
    return "cold";
  };

  const getEmoji = (temp) => {
    if (temp >= 30) return "🔥";
    if (temp >= 20) return "🌤";
    if (temp >= 10) return "🌥";
    return "❄️";
  };

  return (
    <div className={`weather-card ${getWeatherClass(weather.temperature)} animate-fadeIn`}>
      {/* Clouds / background */}
      <div className="weather-bg">
        <div className="cloud cloud1"></div>
        <div className="cloud cloud2"></div>
      </div>

      {/* Weather info */}
      <div className="weather-info">
        <h2 className="text-3xl font-bold mb-2">{weather.city} {getEmoji(weather.temperature)}</h2>
        <p>🌡 Temperature: {weather.temperature} °C</p>
        <p>🌡 Feels like: {weather.feels_like} °C</p>
        <p>💧 Humidity: {weather.humidity} %</p>
        <p>🌬 Wind: {weather.wind_speed} m/s ({weather.wind_dir})</p>
        <p>🌧 Chance of rain: {weather.chance_of_rain}</p>
        <p>⭐ Comfort Score: {weather.comfort_score}</p>
        <p className="text-purple-700 font-semibold mt-2">{weather.suggestion} ✨</p>
      </div>
    </div>
  );
};

export default WeatherCard;
