const axios = require("axios");

const city = process.argv[2]?.trim();

if (!city) {
 console.log("Please provide a city name, e.g. node index.js London");
 process.exit(1);
}

// Weather code descriptions
const weatherCodes = {
 0: "Clear sky",
 1: "Mainly clear",
 2: "Partly cloudy",
 3: "Overcast",
 45: "Foggy",
 48: "Depositing rime fog",
 51: "Light drizzle",
 53: "Moderate drizzle",
 55: "Dense drizzle",
 61: "Slight rain",
 63: "Moderate rain",
 65: "Heavy rain",
 71: "Slight snow",
 73: "Moderate snow",
 75: "Heavy snow",
 77: "Snow grains",
 80: "Slight rain showers",
 81: "Moderate rain showers",
 82: "Violent rain showers",
 85: "Slight snow showers",
 86: "Heavy snow showers",
 95: "Thunderstorm",
 96: "Thunderstorm with slight hail",
 99: "Thunderstorm with heavy hail",
};  

async function getWeather(city) {
 try {
 // 1) Geocoding: get latitude & longitude for the city
 const geoResponse = await axios.get(
 "https://geocoding-api.open-meteo.com/v1/search",
 {
 params: {
 name: city,
 count: 1,
 language: "en",
 format: "json",
 },
 }
 );

 const results = geoResponse.data.results;

 if (!results || results.length === 0) {
 console.log("Could not find that city. Please try another name.");
 return;
 }

 const { latitude, longitude, name } = results[0];

 // 2) Weather: get current weather for those coordinates
 const weatherResponse = await axios.get(
 "https://api.open-meteo.com/v1/forecast",
 {
 params: {
 latitude: latitude,
 longitude: longitude,
 current_weather: true,
 },
 }
 );

 const current = weatherResponse.data.current_weather;
 const temperature = current.temperature;
 const weatherCode = current.weathercode;
 const description = weatherCodes[weatherCode] || "Unknown";

 console.log(
 `Weather in ${name} (lat: ${latitude}, lon: ${longitude}): ${temperature}°C, ${description}`
 );
 } catch (error) {
 console.error(
 "Could not fetch weather. Please check the city name or your internet connection."
 );
 console.error("Details:", error.message);
 }
}

getWeather(city);
console.log("Fetching weather data...");
