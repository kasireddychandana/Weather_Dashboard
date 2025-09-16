import React from 'react';
import { useCountry } from '../contexts/CountryContext';
import './PrecipitationCard.css';

const PrecipitationCard: React.FC = () => {
  const { weatherData, forecastData, weatherLoading } = useCountry();

  // Calculate precipitation probability from forecast data
  const precipitationProbability = forecastData.length > 0 
    ? Math.round(forecastData.reduce((sum, item) => {
        // OpenWeatherMap doesn't provide precipitation probability directly
        // We'll estimate based on weather conditions
        const weatherMain = item.weather[0]?.main?.toLowerCase() || '';
        if (weatherMain === 'rain' || weatherMain === 'thunderstorm') {
          return sum + 80;
        } else if (weatherMain === 'clouds') {
          return sum + 30;
        } else {
          return sum + 10;
        }
      }, 0) / forecastData.length)
    : 66;

  // Calculate humidity percentage for the donut chart
  //const humidityPercentage = weatherData?.main?.humidity || 80;

  // Generate weather description based on current conditions
  const getWeatherDescription = () => {
    const weatherMain = weatherData?.weather?.[0]?.main || 'Clear';
    
    if (weatherMain.toLowerCase() === 'rain') {
      return 'Expect moderate to heavy rainfall throughout the day with high humidity levels.';
    } else if (weatherMain.toLowerCase() === 'clouds') {
      return 'Cloudy conditions with occasional light precipitation possible.';
    } else if (weatherMain.toLowerCase() === 'clear') {
      return 'Clear skies with minimal precipitation expected.';
    } else {
      return 'Mixed weather conditions with varying precipitation chances.';
    }
  };

  return (
    <div className="precipitation-card">
      <div className="precipitation-header">
        <h3>Precipitation {weatherLoading ? '...' : precipitationProbability}%</h3>
      </div>
      
      <div className="precipitation-content">
        <p className="precipitation-text">
          {weatherLoading ? 'Loading weather data...' : getWeatherDescription()}
        </p>
        
        <div className="donut-chart">
          <div className="donut-chart-inner">
            <div 
              className="donut-chart-outer"
              style={{
                background: `conic-gradient(
                  rgba(255, 182, 193, 0.8) 0deg ${precipitationProbability * 3.6}deg,
                  rgba(255, 255, 255, 0.2) ${precipitationProbability * 3.6}deg 360deg
                )`
              }}
            >
              <div className="donut-chart-center">
                <span className="percentage">{weatherLoading ? '...' : precipitationProbability}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrecipitationCard;
