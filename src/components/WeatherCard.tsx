import React from 'react';
import { IoSearchSharp } from 'react-icons/io5';
import { useCountry } from '../contexts/CountryContext';
import './WeatherCard.css';

const WeatherCard: React.FC = () => {
  const { 
    searchTerm, 
    handleSearch, 
    weatherData, 
    weatherLoading, 
    countryData, 
    searchSuggestions, 
    showSuggestions, 
    selectCountry, 
    clearSuggestions 
  } = useCountry();
  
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

  // Use real weather data or fallback to default
  const currentTemp = weatherData?.main?.temp || 19;
  const weatherMain = weatherData?.weather?.[0]?.main || 'Clear';
  const weatherDescription = weatherData?.weather?.[0]?.description || 'Sunny/Partly Cloudy';
  const humidity = weatherData?.main?.humidity || 66;
  const windSpeed = weatherData?.wind?.speed || 7;
  const pressure = weatherData?.main?.pressure || 1013;

  // const backgroundType = getBackgroundType(weatherMain, currentTemp);

  return (
    <div className="weather-card">
      
      <div className="weather-background">
        <div className="mountain-shape"></div>
      </div>
      
      <div className="weather-content">
        <div className="weather-title">
          <div className="title-content">
            <div className="weather-icon-large">{getWeatherIcon(weatherMain)}</div>
            <div className="title-text">
              <h1>{new Date().toLocaleDateString('en-US', { weekday: 'long' })}</h1>
              <h2>{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</h2>
              <h3>{new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}</h3>
            </div>
          </div>
        </div>
        <div className="weather-description">
          {weatherLoading ? 'Loading...' : weatherDescription}
        </div>
        <div className="location-info">
          <div className="city-name">
            {weatherLoading ? 'Loading...' : (weatherData?.name || countryData?.capital?.[0] || 'Unknown City')}
          </div>
          <div className="country-name">
            {weatherLoading ? 'Loading...' : (countryData?.name?.common || 'Unknown Country')}
          </div>
        </div>
        <div className="temperature">
          {weatherLoading ? '...' : Math.round(currentTemp)}°C
        </div>
        
        <div className="weather-metrics">
          <div className="metric-card precipitation">
            <span className="metric-label">Pressure</span>
            <span className="metric-value">{weatherLoading ? '...' : pressure} hPa</span>
          </div>
          <div className="metric-card humidity">
            <span className="metric-label">Humidity</span>
            <span className="metric-value">{weatherLoading ? '...' : humidity}%</span>
          </div>
          <div className="metric-card wind">
            <span className="metric-label">Wind</span>
            <span className="metric-value">{weatherLoading ? '...' : Math.round(windSpeed * 3.6)} km/h</span>
          </div>
        </div>
      </div>
      
      <div className="search-container">
        <div className="search-input-container">
          <IoSearchSharp className="search-icon" />
          <input 
            type="text" 
            placeholder="Search for a country or capital..." 
            className="weather-search"
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            onFocus={() => {
              if (searchSuggestions.length > 0) {
                // Show suggestions if they exist
              }
            }}
            onBlur={() => {
              // Delay hiding suggestions to allow clicking on them
              setTimeout(() => clearSuggestions(), 200);
            }}
          />
          {showSuggestions && searchSuggestions.length > 0 && (
            <div className="search-suggestions">
              {searchSuggestions.map((country, index) => (
                <div 
                  key={index}
                  className="suggestion-item"
                  onClick={() => selectCountry(country)}
                >
                  <div className="suggestion-country">{country.name.common}</div>
                  <div className="suggestion-capital">{country.capital?.[0]}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;

