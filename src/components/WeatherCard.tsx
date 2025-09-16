import React, { useEffect } from 'react';
import { IoSearchSharp } from 'react-icons/io5';
import { useCountry } from '../contexts/CountryContext';
import './WeatherCard.css';

const WeatherCard: React.FC = () => {
  const { 
    searchTerm, 
    handleSearch, 
    performDirectSearch,
    weatherData, 
    weatherLoading, 
    cityData,
    countryData, 
    allCountries,
    searchSuggestions, 
    showSuggestions, 
    searchLoading,
    selectCountry, 
    selectCity,
    clearSuggestions 
  } = useCountry();
  
  // Debug logging
  useEffect(() => {
    console.log('WeatherCard - showSuggestions:', showSuggestions, 'searchSuggestions.length:', searchSuggestions.length);
    if (searchSuggestions.length > 0) {
      console.log('WeatherCard - suggestions:', searchSuggestions);
    }
  }, [showSuggestions, searchSuggestions]);

  // Debug suggestion rendering
  useEffect(() => {
    console.log('WeatherCard - Should render suggestions:', showSuggestions && searchSuggestions.length > 0);
    if (showSuggestions && searchSuggestions.length > 0) {
      console.log('WeatherCard - Rendering suggestions:', searchSuggestions);
    }
  }, [showSuggestions, searchSuggestions]);

  // Debug search term changes
  useEffect(() => {
    console.log('WeatherCard - searchTerm changed:', searchTerm);
  }, [searchTerm]);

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
  const feelsLike = weatherData?.main?.feels_like || currentTemp;
  const weatherMain = weatherData?.weather?.[0]?.main || 'Clear';
  const weatherDescription = weatherData?.weather?.[0]?.description || 'Sunny/Partly Cloudy';
  const humidity = weatherData?.main?.humidity || 66;
  const windSpeed = weatherData?.wind?.speed || 7;
  const pressure = weatherData?.main?.pressure || 1013;
  const visibility = weatherData?.visibility || 10000;
  const cloudiness = weatherData?.clouds?.all || 0;
  const rain1h = weatherData?.rain?.['1h'] || 0;
  const snow1h = weatherData?.snow?.['1h'] || 0;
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
            {weatherLoading ? 'Loading...' : (cityData?.name || weatherData?.name || countryData?.capital?.[0] || 'Unknown Location')}
            {!weatherLoading && cityData?.locationType && (
              <span className="location-type">
                {cityData.locationType === 'city' ? '🏙️' : 
                 cityData.locationType === 'town' ? '🏘️' : 
                 cityData.locationType === 'village' ? '🏡' : '🏘️'}
              </span>
            )}
          </div>
          <div className="country-name">
            {weatherLoading ? 'Loading...' : (cityData?.country || countryData?.name?.common || 'Unknown Country')}
            {!weatherLoading && cityData?.population && (
              <span className="population-info">
                • {cityData.population.toLocaleString()} people
              </span>
            )}
          </div>
        </div>
        <div className="temperature">
          {weatherLoading ? '...' : Math.round(currentTemp)}°C
        </div>
      
        <div className="weather-metrics">
        <div className="metric-card pressure">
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
          <div className="metric-card feels-like">
            <span className="metric-label">Feels Like</span>
            <span className="metric-value">{weatherLoading ? '...' : Math.round(feelsLike)}°C</span>
          </div>
          <div className="metric-card visibility">
            <span className="metric-label">Visibility</span>
            <span className="metric-value">{weatherLoading ? '...' : Math.round(visibility / 1000)} km</span>
          </div>
          <div className="metric-card clouds">
            <span className="metric-label">Cloudiness</span>
            <span className="metric-value">{weatherLoading ? '...' : cloudiness}%</span>
          </div>
          {rain1h > 0 && (
            <div className="metric-card rain">
              <span className="metric-label">Rain (1h)</span>
              <span className="metric-value">{weatherLoading ? '...' : rain1h} mm</span>
            </div>
          )}
          {snow1h > 0 && (
            <div className="metric-card snow">
              <span className="metric-label">Snow (1h)</span>
              <span className="metric-value">{weatherLoading ? '...' : snow1h} mm</span>
            </div>
          )}
        </div>
      </div>
      
      <div className="search-container">
        <div className="search-input-container">
          <IoSearchSharp className="search-icon" />
          <input 
            type="text" 
            placeholder="Search for a city, village, town, or country..." 
            className="weather-search"
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                performDirectSearch(searchTerm);
              }
            }}
            onFocus={() => {
              console.log('Search input focused, suggestions:', searchSuggestions.length);
              // Suggestions should already be shown if they exist
            }}
            onBlur={(e) => {
              console.log('Search input blurred, delaying clear suggestions');
              // Check if the blur is caused by clicking on a suggestion
              const relatedTarget = e.relatedTarget as HTMLElement;
              if (!relatedTarget || !relatedTarget.closest('.search-suggestions')) {
                // Delay hiding suggestions to allow clicking on them
                setTimeout(() => clearSuggestions(), 200);
              }
            }}
          />
          {showSuggestions && (searchSuggestions.length > 0 || searchLoading) && (
            <div className="search-suggestions" style={{ zIndex: 1000 }}>
              {searchLoading ? (
                <div className="suggestion-item">
                  <div className="suggestion-content">
                    <div className="suggestion-icon">⏳</div>
                    <div className="suggestion-details">
                      <div className="suggestion-name">Searching...</div>
                      <div className="suggestion-type">Please wait</div>
                    </div>
                  </div>
                </div>
              ) : (
                searchSuggestions.map((suggestion, index) => (
                <div 
                  key={index}
                  className="suggestion-item"
                  onMouseDown={(e) => {
                    // Prevent the input from losing focus when clicking on suggestions
                    e.preventDefault();
                  }}
                  onClick={() => {
                    console.log('Suggestion clicked:', suggestion);
                    if (suggestion.type === 'city' || suggestion.type === 'capital') {
                      selectCity(suggestion.name);
                    } else {
                      const country = allCountries.find(c => c.name.common === suggestion.name);
                      if (country) {
                        selectCountry(country);
                      }
                    }
                  }}
                >
                  <div className="suggestion-content">
                    <div className="suggestion-icon">
                      {suggestion.type === 'city' ? '🏙️' : 
                       suggestion.type === 'capital' ? '🏛️' : 
                       suggestion.type === 'country' ? '🌍' : '🏘️'}
                    </div>
                    <div className="suggestion-details">
                      <div className="suggestion-name">{suggestion.name}</div>
                      <div className="suggestion-type">
                        {suggestion.type === 'city' ? 'City' : 
                         suggestion.type === 'capital' ? 'Capital' : 
                         suggestion.type === 'country' ? 'Country' : 'Location'}
                        {suggestion.country && suggestion.type !== 'country' && ` • ${suggestion.country}`}
                        {suggestion.population && suggestion.population > 0 && (
                          <span className="suggestion-population">
                            • {suggestion.population.toLocaleString()} people
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;

