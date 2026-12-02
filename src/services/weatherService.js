// Get the API key from the environment variables
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

// Base URL for the OpenWeatherMap current weather API
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// Function to get weather information for a selected city
export async function getWeather(city, units = "metric") {

  // Send a request to the weather API with city and temperature unit
  const response = await fetch(
    `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${units}`
  );

  // Check whether the API request was successful
  if (!response.ok) {
    throw new Error(
      "Unable to fetch weather data. Please check the city name."
    );
  }

  // Convert the API response into JSON format
  const data = await response.json();

  // Return the weather information to the Home component
  return data;
}
