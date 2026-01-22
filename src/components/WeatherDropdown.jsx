import { useState, useEffect } from "react";

const API_KEY = "6e05f2eaca81d9515a17426898efa538";
const DEFAULT_CITY = "Stockholm";

function WeatherDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadWeather() {
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${DEFAULT_CITY}&appid=${API_KEY}`,
        );
        if (!res.ok) throw new Error("Could not fetch weather");
        const data = await res.json();
        setWeather(data);
      } catch (err) {
        console.error(err);
        setError("Could not load weather for Stockholm");
      }
    }
    loadWeather();
  }, []);

  function getWeatherEmoji(id) {
    switch (true) {
      case id >= 200 && id < 300:
        return "⛈️";
      case id >= 300 && id < 600:
        return "🌧️";
      case id >= 600 && id < 700:
        return "🌨️";
      case id >= 700 && id < 800:
        return "🌫️";
      case id === 800:
        return "☀️";
      case id >= 801 && id < 810:
        return "☁️";
      default:
        return "❓";
    }
  }

  return (
    <div className="dropdown">
      <button className="dropbtn" onClick={() => setIsOpen(!isOpen)}>
        Aktuellt Väder <span>{isOpen ? "▲" : "▼"}</span>
      </button>

      {isOpen && (
        <div className="dropdown-content">
          <div className="card">
            {error && <p className="errorDisplay">{error}</p>}
            {!weather && !error && <p>Laddar väder...</p>}
            {weather && (
              <>
                <h1 className="cityDisplay">{weather.name}</h1>
                <p className="tempDisplay">
                  {(weather.main.temp - 273.15).toFixed(1)}°C
                </p>
                <p className="humidityDisplay">
                  Humidity: {weather.main.humidity}%
                </p>
                <p className="descDisplay">{weather.weather[0].description}</p>
                <p className="weatherEmoji">
                  {getWeatherEmoji(weather.weather[0].id)}
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default WeatherDropdown;
