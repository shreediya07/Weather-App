import { useState, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import "./App.css";

// Main component that controls the application
export default function App() {

  // Store the selected theme (light or dark)
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem("weatherly-theme") === "dark";
  });

  // Update the website theme whenever the mode changes
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      isDarkMode ? "dark" : "light"
    );

    // Save the selected theme in local storage
    localStorage.setItem(
      "weatherly-theme",
      isDarkMode ? "dark" : "light"
    );
  }, [isDarkMode]);

  // Function to switch between light and dark themes
  const toggleTheme = () => {
    setIsDarkMode((previousMode) => !previousMode);
  };

  return (
    <div className="app-shell">

      {/* Navigation bar with dark mode functionality */}
      <Navbar
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
      />

      {/* Display the page based on the selected URL */}
      <main>
        <Routes>
          {/* Home page */}
          <Route path="/" element={<Home />} />

          {/* About page */}
          <Route path="/about" element={<About />} />

          {/* Contact page */}
          <Route path="/contact" element={<Contact />} />

          {/* Redirect unknown routes to the Home page */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

    </div>
  );
}
