# Weatherly — React Weather App Assignment

A responsive weather dashboard built with React, Vite, React Router and the OpenWeatherMap Current Weather API. The visual theme uses warm cream, coral, orange and plum tones rather than blue.

## Features

- Search for current weather by city.
- Displays temperature, feels-like temperature, weather condition, humidity, wind speed, pressure and visibility.
- Celsius/Fahrenheit toggle.
- Remembers the last searched city using `localStorage`.
- Shows recent searches and lets the user search them again.
- Home, About and Contact pages using React Router.
- Loading, empty and error states.
- Responsive layout for desktop and mobile screens.

## Setup

1. Install Node.js (LTS).
2. Extract the ZIP file.
3. Open the extracted `weather-app-assignment` folder in VS Code.
4. Open the terminal in that folder and run:

   ```bash
   npm install
   ```

5. In the project root (the same folder as `package.json`), copy `.env.example` and rename the copy to `.env`.
6. Get an API key from https://openweathermap.org/api and add it to `.env`:

   ```env
   VITE_WEATHER_API_KEY=your_actual_api_key
   ```

   Do not add quotes. Do not share or commit your API key. The `.env` file is excluded by `.gitignore`.

7. Start the development server:

   ```bash
   npm run dev
   ```

8. Open the local URL printed in the terminal (usually https://my-firebase-project-3cd5f.web.app/contact)
## Important notes

- The project ZIP intentionally does not contain a personal API key. You must add your own key.
- New OpenWeatherMap keys may take some time to activate.
- If you change `.env`, stop the Vite server with `Ctrl + C` and run `npm run dev` again.
- If Vite reports that another process is already using the project, use the terminal where it is running and press `Ctrl + C`. Avoid repeatedly starting duplicate servers.

## Project structure

```text
weather-app-assignment/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── WeatherCard.jsx
│   │   └── WeatherDetails.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   ├── services/
│   │   └── weatherService.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```
