import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

interface Country {
  name: {
    common: string;
  };
  capital: string[];
}

interface WeatherData {
  main: {
    temp: number;
    temp_min?: number;
    temp_max?: number;
    humidity: number;
    pressure: number;
  };
  weather: Array<{
    main: string;
    description: string;
    icon: string;
  }>;
  wind: {
    speed: number;
  };
  name: string;
  sys: {
    country: string;
  };
  dt_txt?: string;
}

interface CountryContextType {
  countryData: Country | null;
  allCountries: Country[];
  weatherData: WeatherData | null;
  forecastData: WeatherData[];
  loading: boolean;
  weatherLoading: boolean;
  searchTerm: string;
  searchError: string;
  searchSuggestions: Country[];
  showSuggestions: boolean;
  handleSearch: (searchValue: string) => void;
  selectCountry: (country: Country) => void;
  clearSuggestions: () => void;
}

const CountryContext = createContext<CountryContextType | undefined>(undefined);

export const useCountry = () => {
  const context = useContext(CountryContext);
  if (context === undefined) {
    throw new Error('useCountry must be used within a CountryProvider');
  }
  return context;
};

interface CountryProviderProps {
  children: ReactNode;
}

export const CountryProvider: React.FC<CountryProviderProps> = ({ children }) => {
  const [countryData, setCountryData] = useState<Country | null>(null);
  const [allCountries, setAllCountries] = useState<Country[]>([]);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [forecastData, setForecastData] = useState<WeatherData[]>([]);
  const [loading, setLoading] = useState(true);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchError, setSearchError] = useState('');
  const [searchSuggestions, setSearchSuggestions] = useState<Country[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const fetchWeatherData = async (cityName: string) => {
    setWeatherLoading(true);
    try {
      const apiKey = '7608ac9a18a43ffe736b6ad6281ba7dc';
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${apiKey}&units=metric`
      );
      
      if (response.ok) {
        const data = await response.json();
        setWeatherData(data.list[0]); // Current weather (first item)
        setForecastData(data.list.slice(1, 6)); // Next 5 forecast items
      } else {
        console.error('Weather API error:', response.status);
      }
    } catch (error) {
      console.error('Error fetching weather data:', error);
    } finally {
      setWeatherLoading(false);
    }
  };

  useEffect(() => {
    const fetchCountryData = async () => {
      try {
        const response = await fetch('https://restcountries.com/v3.1/all?fields=name,capital');
        const countries: Country[] = await response.json();
        
        setAllCountries(countries);
        
        // Get a random country from the list initially
        const randomIndex = Math.floor(Math.random() * countries.length);
        const randomCountry = countries[randomIndex];
        
        setCountryData(randomCountry);
        
        // Fetch weather data for the random country's capital
        if (randomCountry.capital && randomCountry.capital[0]) {
          fetchWeatherData(randomCountry.capital[0]);
        }
      } catch (error) {
        console.error('Error fetching country data:', error);
        // Fallback to default values
        setCountryData({
          name: { common: 'Pakistan' },
          capital: ['Karachi']
        });
        fetchWeatherData('Karachi');
      } finally {
        setLoading(false);
      }
    };

    fetchCountryData();
  }, []);

  const handleSearch = (searchValue: string) => {
    setSearchTerm(searchValue);
    setSearchError('');
    
    if (!searchValue.trim()) {
      setSearchSuggestions([]);
      setShowSuggestions(false);
      // If search is empty, show random country
      const randomIndex = Math.floor(Math.random() * allCountries.length);
      const randomCountry = allCountries[randomIndex];
      setCountryData(randomCountry);
      
      // Fetch weather data for random country's capital
      if (randomCountry.capital && randomCountry.capital[0]) {
        fetchWeatherData(randomCountry.capital[0]);
      }
      return;
    }

    // Find all matching countries
    const matchingCountries = allCountries.filter(country => {
      const countryName = country.name.common.toLowerCase();
      const capitalName = country.capital?.[0]?.toLowerCase() || '';
      const searchLower = searchValue.toLowerCase();
      
      return countryName.includes(searchLower) || capitalName.includes(searchLower);
    });

    if (matchingCountries.length > 0) {
      setSearchSuggestions(matchingCountries.slice(0, 8)); // Limit to 8 suggestions
      setShowSuggestions(true);
      
      // If there's an exact match, select it immediately
      const exactMatch = matchingCountries.find(country => {
        const countryName = country.name.common.toLowerCase();
        const capitalName = country.capital?.[0]?.toLowerCase() || '';
        const searchLower = searchValue.toLowerCase();
        
        return countryName === searchLower || capitalName === searchLower;
      });

      if (exactMatch) {
        selectCountry(exactMatch);
        setShowSuggestions(false);
      }
    } else {
      setSearchSuggestions([]);
      setShowSuggestions(false);
      setSearchError(`No country or capital found matching "${searchValue}"`);
    }
  };

  const selectCountry = (country: Country) => {
    setCountryData(country);
    setSearchTerm(country.name.common);
    setSearchSuggestions([]);
    setShowSuggestions(false);
    setSearchError('');
    
    // Fetch weather data for the selected country's capital
    if (country.capital && country.capital[0]) {
      fetchWeatherData(country.capital[0]);
    }
  };

  const clearSuggestions = () => {
    setSearchSuggestions([]);
    setShowSuggestions(false);
  };

  const value: CountryContextType = {
    countryData,
    allCountries,
    weatherData,
    forecastData,
    loading,
    weatherLoading,
    searchTerm,
    searchError,
    searchSuggestions,
    showSuggestions,
    handleSearch,
    selectCountry,
    clearSuggestions
  };

  return (
    <CountryContext.Provider value={value}>
      {children}
    </CountryContext.Provider>
  );
};
