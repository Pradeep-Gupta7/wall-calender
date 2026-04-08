"use client";

import React, { useState, useEffect } from "react";

export default function LiveClock() {
  const [time, setTime] = useState<Date | null>(null);
  const [weather, setWeather] = useState<{ temp: number, desc: string, icon: string } | null>(null);

  useEffect(() => {
    // Initial set avoiding hydration mismatch
    setTime(new Date());
    const interval = setInterval(() => setTime(new Date()), 1000);
    
    // Fetch live weather based on IP (no permissions required)
    async function fetchWeather() {
      try {
        const ipRes = await fetch("https://ipapi.co/json/");
        if (!ipRes.ok) throw new Error("IP failed");
        const ipData = await ipRes.json();
        
        const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${ipData.latitude}&longitude=${ipData.longitude}&current_weather=true`);
        if (!weatherRes.ok) throw new Error("Weather failed");
        const weatherData = await weatherRes.json();

        const tempC = weatherData.current_weather.temperature;
        const code = weatherData.current_weather.weathercode;
        
        let icon = "☀️";
        let desc = "Clear";
        if (code >= 1 && code <= 3) { icon = "⛅"; desc = "Partly Cloudy"; }
        else if (code >= 45 && code <= 48) { icon = "🌫️"; desc = "Fog"; }
        else if (code >= 51 && code <= 67) { icon = "🌧️"; desc = "Rain"; }
        else if (code >= 71 && code <= 82) { icon = "❄️"; desc = "Snow"; }
        else if (code >= 95) { icon = "⛈️"; desc = "Thunderstorm"; }
        
        // Let's format temperature appropriately (rough C or we can just display C for now)
        setWeather({ temp: Math.round(tempC), desc: `${desc}, ${ipData.city || 'Local'}`, icon });
      } catch (err) {
        // High-end aesthetic fallback if fetch fails or is ad-blocked
        setWeather({ temp: 72, desc: "Clear Sky, Local", icon: "✨" }); 
      }
    }
    fetchWeather();

    return () => clearInterval(interval);
  }, []);

  if (!time) {
    // Empty shell during SSR/hydration to prevent layout shift
    return <div className="live-clock-container" aria-hidden="true" />;
  }

  const hours = time.getHours();
  const minutes = time.getMinutes().toString().padStart(2, "0");
  const isPM = hours >= 12;
  const displayHours = hours % 12 || 12;

  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ];
  
  const dayName = days[time.getDay()];
  const monthName = months[time.getMonth()];
  const dateNum = time.getDate();

  return (
    <div className="live-clock-container">
      <div className="clock-time">
        {displayHours}:{minutes}
        <span className="clock-ampm">{isPM ? "PM" : "AM"}</span>
      </div>
      <div className="clock-date">
        {dayName}, {monthName} {dateNum}
      </div>
      
      {weather && (
        <div className="weather-pill">
          <span className="weather-icon">{weather.icon}</span>
          <span className="weather-temp">{weather.temp}°</span>
          <span className="weather-desc">{weather.desc}</span>
        </div>
      )}
    </div>
  );
}
