
import { CloudSun, Smartphone, ShieldCheck, Heart } from "lucide-react";

// Store the features displayed on the About page
const features = [
  {
    icon: CloudSun,
    title: "Current conditions",
    text: "Look up current temperature and weather conditions for cities around the world."
  },
  {
    icon: Smartphone,
    title: "Responsive design",
    text: "Use the dashboard comfortably on desktop, tablet or mobile screens."
  },
  {
    icon: ShieldCheck,
    title: "Simple experience",
    text: "Clear weather details, helpful messages and a familiar city search."
  },
];

// Main About page component
export default function About() {
  return (
    <div className="inner-page">

      {/* Introduction to the Weatherly application */}
      <div className="page-intro">
        <span className="hero-kicker">ABOUT WEATHERLY</span>

        <h1>
          Weather information,
          <br />
          <span>without the fuss.</span>
        </h1>

        <p>
          Weatherly is a simple weather application created to make
          everyday planning a little easier.
        </p>
      </div>

      {/* Display the main features of the application */}
      <div className="feature-grid">
        {features.map(({ icon: Icon, title, text }) => (
          <article className="feature-card" key={title}>

            {/* Display the icon for each feature */}
            <span className="feature-icon">
              <Icon size={23} />
            </span>

            {/* Display the feature title and description */}
            <h2>{title}</h2>
            <p>{text}</p>

          </article>
        ))}
      </div>

      {/* Explain the main purpose of Weatherly */}
      <div className="about-note">
        <Heart size={20} />

        <p>
          <strong>Our purpose</strong>
          <br />
          To present useful weather information in a clean,
          friendly and accessible way.
        </p>
      </div>

      {/* Give credit to the weather data provider */}
      <p className="data-credit">
        Weather information is provided by the OpenWeatherMap API.
      </p>

    </div>
  );
}
