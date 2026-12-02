
import {
  Droplets,
  Wind,
  Gauge,
  Eye,
  ThermometerSun,
} from "lucide-react";

// Store weather detail labels and their corresponding icons
const items = [
  {
    key: "feels",
    label: "Feels like",
    icon: ThermometerSun,
  },
  {
    key: "humidity",
    label: "Humidity",
    icon: Droplets,
  },
  {
    key: "wind",
    label: "Wind speed",
    icon: Wind,
  },
  {
    key: "pressure",
    label: "Pressure",
    icon: Gauge,
  },
  {
    key: "visibility",
    label: "Visibility",
    icon: Eye,
  },
];

// Component to display additional weather details
export default function WeatherDetails({ weather, unit }) {
  // Check whether weather data is available
  if (!weather || !weather.main) {
    return null;
  }

  // Set temperature and wind speed units
  const temperatureUnit = unit === "metric" ? "°C" : "°F";
  const windUnit = unit === "metric" ? "m/s" : "mph";

  // Convert visibility from meters to kilometers
  const visibility =
    weather.visibility != null
      ? `${(weather.visibility / 1000).toFixed(1)} km`
      : "Not available";

  // Store weather values from the API
  const values = {
    feels: `${Math.round(weather.main.feels_like)}${temperatureUnit}`,
    humidity: `${weather.main.humidity}%`,
    wind:
      weather.wind?.speed != null
        ? `${weather.wind.speed} ${windUnit}`
        : "Not available",
    pressure: `${weather.main.pressure} hPa`,
    visibility: visibility,
  };

  return (
    <section className="details-grid" aria-label="Weather details">

      {/* Display each weather detail separately */}
      {items.map(({ key, label, icon: Icon }) => (
        <article className="detail-tile" key={key}>

          {/* Weather detail icon */}
          <span className="detail-icon">
            <Icon size={20} />
          </span>

          {/* Weather detail label */}
          <span className="detail-label">
            {label}
          </span>

          {/* Weather detail value */}
          <strong className="detail-value">
            {values[key]}
          </strong>

        </article>
      ))}

    </section>
  );
}
