import axios from "axios";

const WEATHER_API = "https://api.open-meteo.com/v1";

function mapWeatherCodeToDescription(code) {
  const codeMap = {
    0: "clear sky",
    1: "mainly clear",
    2: "partly cloudy",
    3: "overcast",
    45: "fog",
    48: "depositing rime fog",
    51: "light drizzle",
    53: "moderate drizzle",
    55: "dense drizzle",
    56: "freezing drizzle",
    57: "freezing drizzle",
    61: "light rain",
    63: "moderate rain",
    65: "heavy rain",
    66: "freezing rain",
    67: "freezing rain",
    71: "light snow",
    73: "moderate snow",
    75: "heavy snow",
    77: "snow grains",
    80: "light rain showers",
    81: "moderate rain showers",
    82: "violent rain showers",
    85: "light snow showers",
    86: "heavy snow showers",
    95: "thunderstorm",
    96: "thunderstorm with hail",
    99: "thunderstorm with hail"
  };
  return codeMap[Number(code)] || "unknown conditions";
}

export async function geocodeLocation(query) {
  // Open-Meteo free geocoding
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1`;
  const { data } = await axios.get(url);

  if (!data.results || data.results.length === 0) {
    throw new Error("Location not found");
  }

  const item = data.results[0];
  return {
    latitude: item.latitude,
    longitude: item.longitude,
    resolvedName: item.name + (item.country ? `, ${item.country}` : "")
  };
}

export async function reverseGeocode(lat, lon) {
  // Open-Meteo reverse geocoding returns results array
  const url = `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${lat}&longitude=${lon}&count=1`;
  const { data } = await axios.get(url);

  if (!data.results || data.results.length === 0) {
    return { resolvedName: `(${lat}, ${lon})` };
  }

  const item = data.results[0];
  return {
    resolvedName: item.name + (item.country ? `, ${item.country}` : "")
  };
}

export async function fetchCurrent(lat, lon, units = "metric") {
  const tempUnit = units === "imperial" ? "fahrenheit" : "celsius";
  const windUnit = units === "imperial" ? "mph" : "ms";
  const url = `${WEATHER_API}/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&temperature_unit=${tempUnit}&wind_speed_unit=${windUnit}`;
  const { data } = await axios.get(url);
  const c = data.current || {};

  // Normalize to OpenWeatherMap-like shape expected by frontend
  return {
    main: {
      temp: typeof c.temperature_2m === "number" ? c.temperature_2m : null,
      feels_like: typeof c.apparent_temperature === "number" ? c.apparent_temperature : null
    },
    weather: [
      {
        description: mapWeatherCodeToDescription(c.weather_code),
        icon: null
      }
    ]
  };
}

export async function fetchForecast(lat, lon, units = "metric") {
  const tempUnit = units === "imperial" ? "fahrenheit" : "celsius";
  const url = `${WEATHER_API}/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,weather_code,relative_humidity_2m&temperature_unit=${tempUnit}&timezone=auto`;
  const { data } = await axios.get(url);

  const times = (data.hourly && data.hourly.time) || [];
  const temps = (data.hourly && data.hourly.temperature_2m) || [];
  const codes = (data.hourly && data.hourly.weather_code) || [];

  // Build a list similar to OpenWeatherMap's 3-hourly list
  const list = times.slice(0, 9).map((t, idx) => ({
    dt: Math.floor(new Date(t).getTime() / 1000),
    main: { temp: typeof temps[idx] === "number" ? temps[idx] : null },
    weather: [ { description: mapWeatherCodeToDescription(codes[idx]), icon: null } ]
  }));

  return { list };
}