import { useState } from "react";
import { api } from "../api/client.js";
import SearchForm from "../components/SearchForm.jsx";
import { WeatherCard, ForecastList } from "../components/WeatherCard.jsx";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [units, setUnits] = useState("metric");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchWeather = async () => {
    if (!query.trim()) return;
    
    setLoading(true);
    setError("");
    
    try {
      const { data } = await api.post("/weather/preview", {
        location: query.trim(),
        units
      });
      setWeather(data);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch weather");
    } finally {
      setLoading(false);
    }
  };

  const saveWeather = async () => {
    if (!weather) return;
    
    setLoading(true);
    try {
      await api.post("/weather", {
        location: query.trim(),
        units
      });
      alert("Weather saved successfully!");
    } catch (err) {
      alert(err.response?.data?.error || "Failed to save weather");
    } finally {
      setLoading(false);
    }
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }
    
    setLoading(true);
    setError("");
    
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { data } = await api.post("/weather/preview", {
            lat: position.coords.latitude,
            lon: position.coords.longitude,
            units
          });
          setWeather(data);
          setQuery(`${data.latitude}, ${data.longitude}`);
        } catch (err) {
          setError(err.response?.data?.error || "Failed to fetch weather");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Failed to get location");
        setLoading(false);
      }
    );
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <h1 className="page-title">Weather Search</h1>
        <p className="page-subtitle">
          Search for weather by location or use your current location to get real-time weather information and forecasts
        </p>
      </div>
      
      {/* Search Form */}
      <SearchForm
        value={query}
        setValue={setQuery}
        units={units}
        setUnits={setUnits}
        onSearch={searchWeather}
        onSave={saveWeather}
        onUseLocation={useMyLocation}
        loading={loading}
      />
      
      {/* Error Message */}
      {error && (
        <div className="error-message">
          <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          {error}
        </div>
      )}
      
      {/* Weather Results */}
      {weather && (
        <div>
          {/* Location Header */}
          <div className="page-header">
            <h2 className="page-title" style={{fontSize: '2rem'}}>
              {weather.resolvedName || weather.locationQuery}
            </h2>
            <p className="page-subtitle">
              {weather.latitude && weather.longitude && 
                `${weather.latitude.toFixed(2)}, ${weather.longitude.toFixed(2)}`
              }
            </p>
          </div>
          
          {/* Current Weather */}
          <WeatherCard current={weather.snapshot?.current} />
          
          {/* Forecast */}
          <ForecastList forecast={weather.snapshot?.forecast} />
        </div>
      )}
      
      {/* Empty State */}
      {!weather && !error && (
        <div className="empty-state">
          <div className="empty-icon">🌤️</div>
          <h3 className="empty-title">Ready to check the weather?</h3>
          <p className="empty-text">
            Enter a city name, ZIP code, or landmark above to get current weather conditions and a 5-day forecast.
          </p>
        </div>
      )}
    </div>
  );
}
