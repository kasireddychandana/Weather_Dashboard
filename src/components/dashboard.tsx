import React from 'react';
import Sidebar from './Sidebar';
import WeatherCard from './WeatherCard';
import ForecastCard from './ForecastCard';
import PrecipitationCard from './PrecipitationCard';
import WeatherInfoCards from './WeatherInfoCards';
import { CountryProvider, useCountry } from '../contexts/CountryContext';
import './Dashboard.css';

const DashboardContent: React.FC = () => {
  const { weatherData } = useCountry();
  
  // Get weather data for background animations
  const temperature = weatherData?.main?.temp || 19;
  const weatherMain = weatherData?.weather?.[0]?.main || 'Clear';
  
  const getBackgroundType = (weatherMain: string, temp: number) => {
    if (weatherMain.toLowerCase() === 'snow') {
      return 'snowy';
    } else if (weatherMain.toLowerCase() === 'thunderstorm') {
      return 'thunderstorm';
    } else if (weatherMain.toLowerCase() === 'rain') {
      return 'cloudy-rainy';
    } else if (weatherMain.toLowerCase() === 'clouds') {
      return temp > 20 ? 'sunny-cloudy' : 'sunny-partly-cloudy';
    } else if (weatherMain.toLowerCase() === 'clear') {
      return 'sunny';
    } else {
      return temp > 20 ? 'sunny-partly-cloudy' : 'sunny-cloudy';
    }
  };

  const backgroundType = getBackgroundType(weatherMain, temperature);

  return (
    <div className="dashboard">
      <Sidebar />
      
      <div className="main-content">
        <div className="content-wrapper">
          <WeatherCard />
          
          <div className="middle-section">
            <ForecastCard />
            <PrecipitationCard />
          </div>
          
          <div className="right-section">
            <WeatherInfoCards />
          </div>
        </div>
      </div>
      
      <div className="background-elements">
        {/* Dynamic background elements based on weather */}
        {backgroundType === 'sunny' && (
          <>
            <div className="sun-background">☀️</div>
          </>
        )}
        
        {backgroundType === 'sunny-partly-cloudy' && (
          <>
            <div className="sun-background">☀️</div>
            <div className="cloud cloud-1">☁️</div>
            <div className="cloud cloud-2">☁️</div>
            <div className="cloud cloud-3">☁️</div>
            <div className="cloud cloud-4">☁️</div>
            <div className="cloud cloud-5">☁️</div>
            <div className="cloud cloud-6">☁️</div>
            <div className="cloud cloud-7">☁️</div>
            <div className="cloud cloud-8">☁️</div>
            <div className="cloud cloud-9">☁️</div>
            <div className="cloud cloud-10">☁️</div>
          </>
        )}
        
        {backgroundType === 'sunny-cloudy' && (
          <>
            <div className="sun-background">☀️</div>
            <div className="cloud cloud-1">☁️</div>
            <div className="cloud cloud-2">☁️</div>
            <div className="cloud cloud-3">☁️</div>
            <div className="cloud cloud-4">☁️</div>
            <div className="cloud cloud-5">☁️</div>
            <div className="cloud cloud-6">☁️</div>
            <div className="cloud cloud-7">☁️</div>
            <div className="cloud cloud-8">☁️</div>
            <div className="cloud cloud-9">☁️</div>
            <div className="cloud cloud-10">☁️</div>
            <div className="cloud cloud-11">☁️</div>
            <div className="cloud cloud-12">☁️</div>
            <div className="cloud cloud-13">☁️</div>
            <div className="cloud cloud-14">☁️</div>
            <div className="cloud cloud-15">☁️</div>
          </>
        )}
        
        {backgroundType === 'cloudy-rainy' && (
          <>
            <div className="cloud cloud-1">☁️</div>
            <div className="cloud cloud-2">☁️</div>
            <div className="cloud cloud-3">☁️</div>
            <div className="cloud cloud-4">☁️</div>
            <div className="cloud cloud-5">☁️</div>
            <div className="cloud cloud-6">☁️</div>
            <div className="cloud cloud-7">☁️</div>
            <div className="cloud cloud-8">☁️</div>
            <div className="cloud cloud-9">☁️</div>
            <div className="cloud cloud-10">☁️</div>
            <div className="cloud cloud-11">☁️</div>
            <div className="cloud cloud-12">☁️</div>
            <div className="cloud cloud-13">☁️</div>
            <div className="cloud cloud-14">☁️</div>
            <div className="cloud cloud-15">☁️</div>
            <div className="cloud cloud-16">☁️</div>
            <div className="cloud cloud-17">☁️</div>
            <div className="cloud cloud-18">☁️</div>
            <div className="cloud cloud-19">☁️</div>
            <div className="cloud cloud-20">☁️</div>
          </>
        )}
        
        {/* Rain drops only show for rainy weather */}
        {backgroundType === 'cloudy-rainy' && (
          <>
            <div className="rain-drops rain-drops-1">
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
            </div>
            
            <div className="rain-drops rain-drops-2">
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
            </div>
            
            <div className="rain-drops rain-drops-3">
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
            </div>
            
            <div className="rain-drops rain-drops-4">
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
            </div>
            
            <div className="rain-drops rain-drops-5">
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
            </div>
            
            <div className="rain-drops rain-drops-6">
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
            </div>
            
            <div className="rain-drops rain-drops-7">
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
            </div>
            
            <div className="rain-drops rain-drops-8">
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
            </div>
            
            <div className="rain-drops rain-drops-9">
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
            </div>
            
            <div className="rain-drops rain-drops-10">
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
            </div>
            
            <div className="rain-drops rain-drops-11">
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
            </div>
            
            <div className="rain-drops rain-drops-12">
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
            </div>
            
            <div className="rain-drops rain-drops-13">
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
            </div>
            
            <div className="rain-drops rain-drops-14">
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
            </div>
            
            <div className="rain-drops rain-drops-15">
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
              <div className="drop">💧</div>
            </div>
          </>
        )}
        
        {/* Snowflakes only show for snowy weather */}
        {backgroundType === 'snowy' && (
          <>
            <div className="snowflakes snowflakes-1">
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
            </div>
            
            <div className="snowflakes snowflakes-2">
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
            </div>
            
            <div className="snowflakes snowflakes-3">
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
            </div>
            
            <div className="snowflakes snowflakes-4">
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
            </div>
            
            <div className="snowflakes snowflakes-5">
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
            </div>
            
            <div className="snowflakes snowflakes-6">
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
            </div>
            
            <div className="snowflakes snowflakes-7">
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
            </div>
            
            <div className="snowflakes snowflakes-8">
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
              <div className="snowflake">❄️</div>
            </div>
          </>
        )}
        
        {/* Thunderstorm effects only show for thunderstorm weather */}
        {backgroundType === 'thunderstorm' && (
          <>
            <div className="thunderstorm-clouds">
              <div className="thunder-cloud thunder-cloud-1">☁️</div>
              <div className="thunder-cloud thunder-cloud-2">☁️</div>
              <div className="thunder-cloud thunder-cloud-3">☁️</div>
              <div className="thunder-cloud thunder-cloud-4">☁️</div>
              <div className="thunder-cloud thunder-cloud-5">☁️</div>
              <div className="thunder-cloud thunder-cloud-6">☁️</div>
              <div className="thunder-cloud thunder-cloud-7">☁️</div>
              <div className="thunder-cloud thunder-cloud-8">☁️</div>
              <div className="thunder-cloud thunder-cloud-9">☁️</div>
              <div className="thunder-cloud thunder-cloud-10">☁️</div>
            </div>
            
            <div className="lightning-bolts">
              <div className="lightning lightning-1">⚡</div>
              <div className="lightning lightning-2">⚡</div>
              <div className="lightning lightning-3">⚡</div>
              <div className="lightning lightning-4">⚡</div>
              <div className="lightning lightning-5">⚡</div>
            </div>
            
            <div className="thunderstorm-rain">
              <div className="thunder-rain-drops thunder-rain-1">
                <div className="thunder-drop">💧</div>
                <div className="thunder-drop">💧</div>
                <div className="thunder-drop">💧</div>
                <div className="thunder-drop">💧</div>
                <div className="thunder-drop">💧</div>
              </div>
              
              <div className="thunder-rain-drops thunder-rain-2">
                <div className="thunder-drop">💧</div>
                <div className="thunder-drop">💧</div>
                <div className="thunder-drop">💧</div>
                <div className="thunder-drop">💧</div>
                <div className="thunder-drop">💧</div>
              </div>
              
              <div className="thunder-rain-drops thunder-rain-3">
                <div className="thunder-drop">💧</div>
                <div className="thunder-drop">💧</div>
                <div className="thunder-drop">💧</div>
                <div className="thunder-drop">💧</div>
                <div className="thunder-drop">💧</div>
              </div>
              
              <div className="thunder-rain-drops thunder-rain-4">
                <div className="thunder-drop">💧</div>
                <div className="thunder-drop">💧</div>
                <div className="thunder-drop">💧</div>
                <div className="thunder-drop">💧</div>
                <div className="thunder-drop">💧</div>
              </div>
              
              <div className="thunder-rain-drops thunder-rain-5">
                <div className="thunder-drop">💧</div>
                <div className="thunder-drop">💧</div>
                <div className="thunder-drop">💧</div>
                <div className="thunder-drop">💧</div>
                <div className="thunder-drop">💧</div>
              </div>
            </div>
          </>
        )}
        
      </div>
    </div>
  );
};

const Dashboard: React.FC = () => {
  return (
    <CountryProvider>
      <DashboardContent />
    </CountryProvider>
  );
};

export default Dashboard;
