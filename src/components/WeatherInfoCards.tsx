import React from 'react';
import { useCountry } from '../contexts/CountryContext';
import './WeatherInfoCards.css';

const WeatherInfoCards: React.FC = () => {
  const { countryData, cityData, weatherData, loading, weatherLoading } = useCountry();

  const getWeatherDescription = (weatherMain: string, temp: number, humidity: number) => {
    const descriptions = {
      'Clear': `Perfect sunny day with clear skies and ${temp > 25 ? 'warm' : 'pleasant'} temperatures. Great weather for outdoor activities!`,
      'Clouds': `Partly cloudy skies with ${temp > 20 ? 'comfortable' : 'cool'} conditions. Some clouds may bring occasional shade.`,
      'Rain': `Rainy weather with ${humidity > 70 ? 'high humidity' : 'moderate humidity'}. Don't forget your umbrella!`,
      'Snow': `Snowy conditions with freezing temperatures. Bundle up and stay warm in this winter weather.`,
      'Thunderstorm': `Stormy weather with thunder and lightning. Stay indoors and avoid outdoor activities.`,
      'Mist': `Misty conditions with reduced visibility. Drive carefully and use headlights.`,
      'Fog': `Foggy weather limiting visibility. Take extra precautions when traveling.`,
      'Drizzle': `Light drizzle with ${humidity > 75 ? 'high humidity' : 'moderate humidity'}. A gentle rain is falling.`,
      'Haze': `Hazy conditions with reduced air quality. Consider limiting outdoor activities.`
    };
    
    return descriptions[weatherMain as keyof typeof descriptions] || 
           `Current weather conditions with ${temp > 25 ? 'warm' : temp < 15 ? 'cool' : 'mild'} temperatures.`;
  };

  if (loading) {
    return (
      <div className="weather-info-cards">
        <div className="info-card thursday-forecast">
          <h4>Thursday</h4>
          <p>Loading...</p>
          <div className="temperature">22°C</div>
        </div>
        
        <div className="info-card wind-graph">
          <h4>Wind</h4>
          <div className="wind-bars">
            <div className="wind-bar">
              <span className="wind-icon">→</span>
              <span className="wind-speed">11 mph</span>
            </div>
            <div className="wind-bar">
              <span className="wind-icon">→</span>
              <span className="wind-speed">13 mph</span>
            </div>
          </div>
        </div>
        
        <div className="info-card rain-alert">
          <div className="alert-icon">🌧️</div>
          <div className="alert-content">
            <h4>Loading...</h4>
            <p>Minimum Temperature 15°C</p>
          </div>
        </div>
        
        <div className="info-card dashboard-info">
          <h4>Weather Dashboard</h4>
          <p className="info-text">
            Loading current weather conditions and generating personalized weather insights for you.
          </p>
        </div>
      </div>
    );
  }

  const cityName = cityData?.name || countryData?.capital?.[0] || 'Karachi';
  const countryName = cityData?.country || countryData?.name?.common || 'Pakistan';
  const locationType = cityData?.locationType;
  
  // Get current weather data
  const currentTemp = weatherData?.main?.temp || 22;
  const feelsLike = weatherData?.main?.feels_like || currentTemp;
  const currentWindSpeed = weatherData?.wind?.speed || 11;
  const currentHumidity = weatherData?.main?.humidity || 66;
  const pressure = weatherData?.main?.pressure || 1013;
  const visibility = weatherData?.visibility || 10000;
  const cloudiness = weatherData?.clouds?.all || 0;
  const weatherMain = weatherData?.weather?.[0]?.main || 'Clear';
  
  // Get current date
  const currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <div className="weather-info-cards">
      <div className="info-card thursday-forecast">
        <h4>{currentDate}</h4>
        <p>
          {cityName}
          {locationType && (
            <span className="location-type">
              {locationType === 'city' ? ' 🏙️' : 
               locationType === 'town' ? ' 🏘️' : 
               locationType === 'village' ? ' 🏡' : ' 🏘️'}
            </span>
          )}
          , {countryName}
        </p>
        <div className="temperature">{weatherLoading ? '...' : Math.round(currentTemp)}°C</div>
      </div>
      
      <div className="info-card wind-graph">
        <h4>Wind & Atmosphere</h4>
        <div className="wind-bars">
          <div className="wind-bar">
            <span className="wind-icon">💨</span>
            <span className="wind-speed">{weatherLoading ? '...' : Math.round(currentWindSpeed * 3.6)} km/h</span>
          </div>
          <div className="wind-bar">
            <span className="wind-icon">🌫️</span>
            <span className="wind-speed">{weatherLoading ? '...' : Math.round(visibility / 1000)} km visibility</span>
          </div>
          <div className="wind-bar">
            <span className="wind-icon">☁️</span>
            <span className="wind-speed">{weatherLoading ? '...' : cloudiness}% clouds</span>
          </div>
        </div>
      </div>
      
      <div className="info-card rain-alert">
        <div className="alert-icon">{weatherMain === 'Rain' ? '🌧️' : weatherMain === 'Snow' ? '❄️' : '☁️'}</div>
        <div className="alert-content">
          <h4>{weatherMain === 'Rain' ? 'Heavy Rain' : weatherMain === 'Snow' ? 'Snow Alert' : 'Weather Alert'} in {cityName}</h4>
          <p>Humidity: {weatherLoading ? '...' : currentHumidity}% • Pressure: {weatherLoading ? '...' : pressure} hPa</p>
          <p>Feels like: {weatherLoading ? '...' : Math.round(feelsLike)}°C</p>
        </div>
      </div>
      
      <div className="info-card dashboard-info">
        <h4>Weather Dashboard</h4>
        <p className="info-text">
          {weatherLoading ? 'Loading weather insights...' : getWeatherDescription(weatherMain, currentTemp, currentHumidity)}
        </p>
      </div>
    </div>
  );
};

export default WeatherInfoCards;
