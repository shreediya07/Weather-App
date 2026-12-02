
import { useEffect, useState } from "react";
import { MapPin, CloudSun } from "lucide-react";
import { getWeather } from "../services/weatherService";
import WeatherCard from "../components/WeatherCard";

// List of available national and international cities
const cities = {
  national: ["Kathmandu", "Pokhara", "Butwal"],
  international: ["London", "Tokyo", "New York"],
};

// Main Home page component
export default function Home() {

  // Store the selected city, weather data, and temperature unit
  const [city, setCity] = useState("Kathmandu");
  const [weather, setWeather] = useState(null);
  const [unit, setUnit] = useState("metric");

  // Manage error messages and loading status
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch weather information from the weather service
  async function searchWeather(cityName, selectedUnit) {
    setLoading(true);
    setError("");

    try {
      const data = await getWeather(cityName, selectedUnit);
      setWeather(data);

      // Remember the last searched city
      localStorage.setItem("weatherlyLastCity", cityName);

    } catch (err) {
      // Display an error if the weather request fails
      setError(err.message || "Unable to get weather.");
      setWeather(null);

    } finally {
      // Stop the loading message after the request finishes
      setLoading(false);
    }
  }

  // Load the previously selected city when the page opens
  useEffect(() => {
    const savedCity = localStorage.getItem("weatherlyLastCity");

    // Combine both city lists for validation
    const allCities = [...cities.national, ...cities.international];

    // Use the saved city if available, otherwise select Kathmandu
    const initialCity = allCities.includes(savedCity)
      ? savedCity
      : "Kathmandu";

    setCity(initialCity);
    searchWeather(initialCity, "metric");
  }, []);

  // Update the city and fetch its weather information
  function handleCityChange(e) {
    const selectedCity = e.target.value;
    setCity(selectedCity);
    searchWeather(selectedCity, unit);
  }

  // Switch between Celsius and Fahrenheit
  function changeUnit(value) {
    setUnit(value);
    searchWeather(city, value);
  }

  return (
    <div className="home-page">

      {/* Hero section introducing the weather application */}
      <section className="hero-section">
        <div className="hero-copy">
          <span className="hero-kicker">
            <CloudSun size={15} />
            YOUR LITTLE WEATHER COMPANION
          </span>

          <h1>
            A brighter way to
            <br />
            <span>check the weather.</span>
          </h1>

          <p>Check the weather and plan your day.</p>
        </div>

        {/* City selection and temperature controls */}
        <div className="search-panel">
          <div className="search-form">
            <MapPin size={19} />

            <select
              value={city}
              onChange={handleCityChange}
              disabled={loading}
              aria-label="Select a city"
            >
              {/* Display available cities in Nepal */}
              <optgroup label="Nepal">
                {cities.national.map((cityName) => (
                  <option key={cityName} value={cityName}>
                    {cityName}
                  </option>
                ))}
              </optgroup>

              {/* Display available international cities */}
              <optgroup label="International">
                {cities.international.map((cityName) => (
                  <option key={cityName} value={cityName}>
                    {cityName}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          {/* Buttons for selecting the temperature unit */}
          <div className="search-bottom">
            <span>Select your city</span>

            <div className="unit-switch">
              <button
                type="button"
                className={unit === "metric" ? "active" : ""}
                onClick={() => changeUnit("metric")}
              >
                °C
              </button>

              <button
                type="button"
                className={unit === "imperial" ? "active" : ""}
                onClick={() => changeUnit("imperial")}
              >
                °F
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section for displaying the selected city's weather */}
      <section className="content-section">
        <h2>Today's weather</h2>

        {/* Show a message while fetching weather data */}
        {loading && <p>Loading weather...</p>}

        {/* Display an error if something goes wrong */}
        {error && <p className="error-message">{error}</p>}

        {/* Show the weather card after successful loading */}
        {weather && !loading && (
          <WeatherCard weather={weather} unit={unit} />
        )}
      </section>
    </div>
  );
}
