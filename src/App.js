import React, { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const fetchWeather = async () => {
    if (!city) return;
    const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
 // replace with your key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();
    setWeather(data);
  };

  return (
    <div className="app" style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🌦 Weather App</h1>
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={fetchWeather}>Get Weather</button>

      {weather && weather.main ? (
        <div>
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>
          <p>🌡 Temp: {weather.main.temp} °C</p>
          <p>☁ Condition: {weather.weather[0].description}</p>
          <p>💨 Wind: {weather.wind.speed} m/s</p>
        </div>
      ) : weather && <p>City not found ❌</p>}
    </div>
  );
}

export default App;
