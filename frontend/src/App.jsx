import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async (city) => {
    try {
      setError("");
      const res = await fetch(`http://localhost:8000/api/weather/${city}`);
      const data = await res.json();

      if (data.error) {
        setWeather(null);
        setError(data.error);
      } else {
        setWeather(data);
      }
    } catch (err) {
      console.error(err);
      setError("Network error. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 to-purple-300 flex flex-col items-center p-6">
      <h1 className="text-5xl font-bold text-purple-800 mb-8">🌤 WeatherMapAI</h1>
      <SearchBar onSearch={fetchWeather} />
      {error && <p className="text-red-600 font-semibold mt-4">{error} ❌</p>}
      {weather && <WeatherCard weather={weather} />}
    </div>
  );
}

export default App;
