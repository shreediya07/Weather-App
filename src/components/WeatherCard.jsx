
import { MapPin } from "lucide-react";
import WeatherDetails from "./WeatherDetails";

// Component to display the selected city's weather information
export default function WeatherCard({ weather, unit }) {

  // Set the temperature symbol based on the selected unit
  const tempUnit = unit === "metric" ? "°C" : "°F";

  // Get the weather description from the API response
  const description = weather.weather?.[0]?.description ?? "Current conditions";

  return (
    <section className="weather-result">

      {/* Main card showing current weather information */}
      <div className="weather-main-card">

        {/* Display the selected city and country */}
        <div className="weather-location">
          <span className="location-icon">
            <MapPin size={16} />
          </span>

          <div>
            <h2>
              {weather.name}
              {weather.sys?.country ? `, ${weather.sys.country}` : ""}
            </h2>
            <p>Current weather</p>
          </div>
        </div>

        {/* Display current temperature and weather condition */}
        <div className="current-weather">
          <div className="temperature-block">
            <p className="eyebrow">RIGHT NOW</p>

            <div className="temperature">
              {Math.round(weather.main.temp)}
              <span>{tempUnit}</span>
            </div>

            <p className="condition">{description}</p>
          </div>
        </div>

        {/* Show the feels-like temperature and weather type */}
        <div className="weather-card-note">
          <span>
            Feels like {Math.round(weather.main.feels_like)}{tempUnit}
          </span>
          <span>•</span>
          <span>{weather.weather?.[0]?.main ?? "Weather"}</span>
        </div>
      </div>

      {/* Heading for additional weather information */}
      <div className="details-heading">
        <div>
          <p className="eyebrow">AT A GLANCE</p>
          <h3>Weather details</h3>
        </div>
      </div>

      {/* Display detailed weather information */}
      <WeatherDetails weather={weather} unit={unit} />

    </section>
  );
}
