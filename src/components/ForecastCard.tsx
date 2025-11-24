import React, { useState } from 'react';
import { useCountry } from '../contexts/CountryContext';
import './ForecastCard.css';

const ForecastCard: React.FC = () => {
  const { weatherData, forecastData, weatherLoading } = useCountry();
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  const getWeatherIcon = (weatherMain: string) => {
    switch (weatherMain.toLowerCase()) {
      case 'clear':
        return '☀️';
      case 'clouds':
        return '☁️';
      case 'rain':
        return '🌧️';
      case 'snow':
        return '❄️';
      case 'thunderstorm':
        return '⛈️';
      case 'mist':
      case 'fog':
        return '🌫️';
      default:
        return '🌤️';
    }
  };

  // Get current weather data
  const currentWeatherMain = weatherData?.weather?.[0]?.main || 'Clear';
  
  // Generate 7-day forecast starting from tomorrow
  const generateWeekForecast = () => {
    const weekData = [];
    const baseTemp = weatherData?.main?.temp || 25;
    
    for (let i = 1; i <= 7; i++) { // Start from tomorrow (day 1)
      const date = new Date();
      date.setDate(date.getDate() + i);
      const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
      const dayNumber = date.getDate();
      
      // Use forecastData if available, otherwise generate realistic data
      const forecastItem = forecastData[i - 1];
      let dayTemp, minTemp, maxTemp, weatherMainForDay;

      if (forecastItem) {
        dayTemp = Math.round(forecastItem.main.temp);
        minTemp = Math.round(forecastItem.main.temp_min || forecastItem.main.temp - 2);
        maxTemp = Math.round(forecastItem.main.temp_max || forecastItem.main.temp + 2);
        weatherMainForDay = forecastItem.weather[0]?.main;
      } else {
        // Generate realistic temperature variation for each day
        const variation = (Math.sin(i * 0.5) * 3) + (Math.random() * 2 - 1);
        dayTemp = Math.round(baseTemp + variation);
        minTemp = Math.round(dayTemp - 2);
        maxTemp = Math.round(dayTemp + 2);
        weatherMainForDay = currentWeatherMain;
      }
      
      weekData.push({
        day: dayName,
        dayNumber,
        temp: dayTemp,
        minTemp,
        maxTemp,
        weather: weatherMainForDay,
        humidity: forecastItem?.main?.humidity || 60,
        windSpeed: forecastItem?.wind?.speed || 5,
        precipitation: forecastItem?.pop || 0,
        description: forecastItem?.weather[0]?.description || 'Clear sky'
      });
    }
    
    return weekData;
  };
  
  const weekForecast = generateWeekForecast();
  const selectedDay = weekForecast[selectedDayIndex];
  const weatherIcon = getWeatherIcon(selectedDay.weather);

  // Generate SVG path based on week forecast temperatures
  const generatePath = (weekData: any[]) => {
    if (weekData.length === 0) return "M 20 80 L 60 40 L 100 20 L 140 30 L 180 10 L 220 15 L 260 5";
    
    const temps = weekData.map(day => day.temp);
    const maxTemp = Math.max(...temps);
    const minTemp = Math.min(...temps);
    const tempRange = maxTemp - minTemp || 1;
    
    const points = weekData.map((day, index) => {
      // Calculate x position to center data points over date labels
      // SVG viewBox is 0 0 300 100, so we use 300 as total width
     // const totalWidth = 300;
      const startX = 20; // Start position (left margin)
      const endX = 280; // End position (right margin)
      const availableWidth = endX - startX; // 260
      const x = startX + (availableWidth / (weekData.length - 1)) * index;
      const y = 80 - ((day.temp - minTemp) / tempRange) * 70;
      return `${x} ${y}`;
    }).join(' L ');
    
    return `M ${points}`;
  };

  const generateAreaPath = (weekData: any[]) => {
    const path = generatePath(weekData);
    const startX = 20;
    const endX = 280;
    return `${path} L ${endX} 100 L ${startX} 100 Z`;
  };

  // Handle day selection
  const handleDayClick = (index: number) => {
    console.log('Day clicked:', index);
    setSelectedDayIndex(index);
  };

  return (
    <div className="forecast-card">
      <div className="forecast-header">
        <h3>{selectedDay.day} {selectedDay.minTemp === selectedDay.maxTemp ? `${selectedDay.minTemp}°C` : `${selectedDay.minTemp}°C - ${selectedDay.maxTemp}°C`}</h3>
        <span className="weather-icon">{weatherIcon}</span>
      </div>
      
      <div className="forecast-details">
        <div className="forecast-description">
          {selectedDay.description}
        </div>
      </div>
      
      <div className="temperature-chart">
        <div className="chart-container">
          <svg viewBox="0 0 300 100" className="temperature-line">
            <defs>
              <linearGradient id="temperatureGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(255, 182, 193, 0.8)" stopOpacity="0.8"/>
                <stop offset="100%" stopColor="rgba(255, 182, 193, 0.2)" stopOpacity="0.2"/>
              </linearGradient>
            </defs>
            <path
              d={generatePath(weekForecast)}
              fill="none"
              stroke="rgba(255, 182, 193, 0.8)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={generateAreaPath(weekForecast)}
              fill="url(#temperatureGradient)"
            />
            {weekForecast.map((day, index) => {
              const temps = weekForecast.map(d => d.temp);
              const maxTemp = Math.max(...temps);
              const minTemp = Math.min(...temps);
              const tempRange = maxTemp - minTemp || 1;
              // Calculate x position to center data points over date labels
              // SVG viewBox is 0 0 300 100, so we use 300 as total width
             // const totalWidth = 300;
              const startX = 20; // Start position (left margin)
              const endX = 280; // End position (right margin)
              const availableWidth = endX - startX; // 260
              const x = startX + (availableWidth / (weekForecast.length - 1)) * index;
              const y = 80 - ((day.temp - minTemp) / tempRange) * 70;
              const isSelected = index === selectedDayIndex;
              
              return (
                <circle 
                  key={index} 
                  cx={x} 
                  cy={y} 
                  r={isSelected ? "6" : "4"} 
                  fill={isSelected ? "rgba(255, 182, 193, 1)" : "rgba(255, 182, 193, 0.8)"}
                  stroke={isSelected ? "#fff" : "none"}
                  strokeWidth="2"
                  style={{ cursor: 'pointer' }}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleDayClick(index);
                  }}
                />
              );
            })}
          </svg>
        </div>
        <div className="temperature-labels">
          {weatherLoading ? (
            <>
              <span>...</span>
              <span>...</span>
              <span>...</span>
              <span>...</span>
              <span>...</span>
              <span>...</span>
              <span>...</span>
            </>
          ) : (
            weekForecast.map((day, index) => (
              <span 
                key={index} 
                className={index === selectedDayIndex ? 'selected-date' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleDayClick(index);
                }}
                style={{ cursor: 'pointer' }}
              >
                {day.dayNumber}
              </span>
            ))
          )}
        </div>
        
        {/* Weather metrics below the dates */}
        <div className="weather-metrics-bottom">
          <div className="weather-metric-item">
            <span className="metric-icon">💧</span>
            <span className="metric-name">Humidity</span>
            <span className="metric-percentage">{selectedDay.humidity}%</span>
          </div>
          <div className="weather-metric-item">
            <span className="metric-icon">💨</span>
            <span className="metric-name">Wind</span>
            <span className="metric-percentage">{Math.round(selectedDay.windSpeed * 3.6)} km/h</span>
          </div>
          <div className="weather-metric-item">
            <span className="metric-icon">🌧️</span>
            <span className="metric-name">Precipitation</span>
            <span className="metric-percentage">{Math.round(selectedDay.precipitation * 100)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForecastCard;
