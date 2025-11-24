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
    feels_like: number;
    humidity: number;
    pressure: number;
    sea_level?: number;
    grnd_level?: number;
    temp_kf?: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  wind: {
    speed: number;
    deg: number;
    gust?: number;
  };
  clouds: {
    all: number;
  };
  rain?: {
    '1h'?: number;
    '3h'?: number;
  };
  snow?: {
    '1h'?: number;
    '3h'?: number;
  };
  visibility: number;
  pop?: number; // Probability of precipitation
  dt: number;
  dt_txt?: string;
  name: string;
  sys: {
    country: string;
    sunrise: number;
    sunset: number;
    type?: number;
    id?: number;
  };
  coord?: {
    lat: number;
    lon: number;
  };
  timezone?: number;
  id?: number;
  cod?: number;
}

interface CityData {
  name: string;
  country: string;
  countryCode: string;
  population?: number;
  locationType?: 'city' | 'town' | 'village' | 'settlement';
}

interface SuggestionItem {
  type: 'country' | 'city' | 'capital';
  name: string;
  country?: string;
  countryCode?: string;
  population?: number;
  locationType?: 'city' | 'town' | 'village' | 'settlement';
}

interface CountryContextType {
  countryData: Country | null;
  cityData: CityData | null;
  allCountries: Country[];
  weatherData: WeatherData | null;
  forecastData: WeatherData[];
  loading: boolean;
  weatherLoading: boolean;
  searchTerm: string;
  searchError: string;
  searchSuggestions: SuggestionItem[];
  showSuggestions: boolean;
  searchLoading: boolean;
  handleSearch: (searchValue: string) => void;
  selectCountry: (country: Country) => void;
  selectCity: (cityName: string) => void;
  performDirectSearch: (searchValue: string) => void;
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
  const [cityData, setCityData] = useState<CityData | null>(null);
  const [allCountries, setAllCountries] = useState<Country[]>([]);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [forecastData, setForecastData] = useState<WeatherData[]>([]);
  const [loading, setLoading] = useState(true);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchError, setSearchError] = useState('');
  const [searchSuggestions, setSearchSuggestions] = useState<SuggestionItem[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchTimeout, setSearchTimeout] = useState<number | null>(null);
  const [searchLoading, setSearchLoading] = useState(false);

  // Function to determine location type based on population and name patterns
  const determineLocationType = (name: string, population?: number): 'city' | 'town' | 'village' | 'settlement' => {
    if (population) {
      if (population >= 100000) return 'city';
      if (population >= 10000) return 'town';
      if (population >= 1000) return 'village';
      return 'settlement';
    }
    
    // Fallback to name patterns for common village/town indicators
    const lowerName = name.toLowerCase();
    if (lowerName.includes('village') || lowerName.includes('ville') || lowerName.includes('dorf')) {
      return 'village';
    }
    if (lowerName.includes('town') || lowerName.includes('burg') || lowerName.includes('ville')) {
      return 'town';
    }
    if (lowerName.includes('city') || lowerName.includes('stadt') || lowerName.includes('ville')) {
      return 'city';
    }
    
    // Default to city for major locations, town for others
    return name.length > 10 ? 'city' : 'town';
  };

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
        
        // Extract city information from the API response
        const cityInfo: CityData = {
          name: data.city.name,
          country: data.city.country,
          countryCode: data.city.country,
          population: data.city.population,
          locationType: determineLocationType(data.city.name, data.city.population)
        };
        setCityData(cityInfo);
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

  // Function to search for cities using OpenWeatherMap Geocoding API
  const searchCities = async (searchValue: string): Promise<SuggestionItem[]> => {
    try {
      const apiKey = '7608ac9a18a43ffe736b6ad6281ba7dc';
      const response = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(searchValue)}&limit=10&appid=${apiKey}`
      );
      
      console.log('Searching for cities with:', searchValue);
      
      if (response.ok) {
        const data = await response.json();
        console.log('Geocoding API response for "' + searchValue + '":', data);
        
        if (Array.isArray(data) && data.length > 0) {
          const suggestions = data.map((location: any) => {
            // Ensure we have the required fields
            if (!location.name) {
              console.warn('Location missing name:', location);
              return null;
            }
            
            // Convert country code to full country name
            // OpenWeatherMap returns ISO 3166-1 alpha-2 country codes
            const getCountryName = (countryCode: string) => {
              console.log('🔍 Processing country code:', countryCode, 'Type:', typeof countryCode);
              
              if (!countryCode) return 'Unknown';
              
              // Convert to string and clean up any "0" characters
              let cleanCountryCode = countryCode.toString();
              console.log('📝 After toString:', cleanCountryCode);
              
              // Remove any trailing "0" characters
              cleanCountryCode = cleanCountryCode.replace(/0+$/, '');
              console.log('✂️ After removing trailing 0:', cleanCountryCode);
              
              // Remove any leading "0" characters
              cleanCountryCode = cleanCountryCode.replace(/^0+/, '');
              console.log('✂️ After removing leading 0:', cleanCountryCode);
              
              // If the result is empty or too short, try to extract just the letters
              if (cleanCountryCode.length < 2) {
                cleanCountryCode = countryCode.toString().replace(/[^A-Za-z]/g, '');
                console.log('🔤 After extracting letters:', cleanCountryCode);
              }
              
              // Ensure we have a valid 2-letter country code
              const finalCountryCode = cleanCountryCode.length >= 2 ? cleanCountryCode.substring(0, 2).toUpperCase() : cleanCountryCode.toUpperCase();
              console.log('🎯 Final country code:', finalCountryCode);
              
              // Common country code mappings
              const countryCodeMap: { [key: string]: string } = {
                'FR': 'France',
                'IT': 'Italy',
                'DK': 'Denmark',
                'DE': 'Germany',
                'ES': 'Spain',
                'GB': 'United Kingdom',
                'US': 'United States',
                'CA': 'Canada',
                'AU': 'Australia',
                'JP': 'Japan',
                'IN': 'India',
                'CN': 'China',
                'BR': 'Brazil',
                'RU': 'Russia',
                'MX': 'Mexico',
                'AR': 'Argentina',
                'ZA': 'South Africa',
                'EG': 'Egypt',
                'NG': 'Nigeria',
                'KE': 'Kenya',
                'MA': 'Morocco',
                'TN': 'Tunisia',
                'DZ': 'Algeria',
                'LY': 'Libya',
                'SD': 'Sudan',
                'ET': 'Ethiopia',
                'UG': 'Uganda',
                'TZ': 'Tanzania',
                'GH': 'Ghana',
                'CI': 'Ivory Coast',
                'SN': 'Senegal',
                'ML': 'Mali',
                'BF': 'Burkina Faso',
                'NE': 'Niger',
                'TD': 'Chad',
                'CM': 'Cameroon',
                'CF': 'Central African Republic',
                'CD': 'Democratic Republic of the Congo',
                'CG': 'Republic of the Congo',
                'AO': 'Angola',
                'ZM': 'Zambia',
                'ZW': 'Zimbabwe',
                'BW': 'Botswana',
                'NA': 'Namibia',
                'SZ': 'Eswatini',
                'LS': 'Lesotho',
                'MG': 'Madagascar',
                'MU': 'Mauritius',
                'SC': 'Seychelles',
                'KM': 'Comoros',
                'DJ': 'Djibouti',
                'SO': 'Somalia',
                'ER': 'Eritrea',
                'SS': 'South Sudan',
                'NL': 'Netherlands',
                'BE': 'Belgium',
                'CH': 'Switzerland',
                'AT': 'Austria',
                'SE': 'Sweden',
                'NO': 'Norway',
                'FI': 'Finland',
                'PL': 'Poland',
                'CZ': 'Czech Republic',
                'HU': 'Hungary',
                'RO': 'Romania',
                'BG': 'Bulgaria',
                'HR': 'Croatia',
                'SI': 'Slovenia',
                'SK': 'Slovakia',
                'LT': 'Lithuania',
                'LV': 'Latvia',
                'EE': 'Estonia',
                'IE': 'Ireland',
                'PT': 'Portugal',
                'GR': 'Greece',
                'CY': 'Cyprus',
                'MT': 'Malta',
                'LU': 'Luxembourg',
                'IS': 'Iceland',
                'AD': 'Andorra',
                'MC': 'Monaco',
                'SM': 'San Marino',
                'VA': 'Vatican City',
                'LI': 'Liechtenstein'
              };
              
              const result = countryCodeMap[finalCountryCode] || finalCountryCode;
              console.log('🏆 Final country name result:', result);
              return result;
            };
            
            const mappedCountry = getCountryName(location.country);
            
            const suggestion = {
              type: 'city' as const,
              name: location.name,
              country: mappedCountry || 'Unknown',
              countryCode: location.country || '',
              population: location.population || 0,
              locationType: determineLocationType(location.name, location.population)
            };
            
            console.log('📦 Final suggestion object:', suggestion);
            return suggestion;
          }).filter(Boolean); // Remove null entries
          
          console.log('City suggestions found:', suggestions.length, suggestions);
          return suggestions;
        } else {
          console.log('No city data returned from API or empty array');
        }
      } else {
        console.error('Geocoding API error:', response.status, response.statusText);
        const errorText = await response.text();
        console.error('Error response body:', errorText);
      }
    } catch (error) {
      console.error('Error searching for cities:', error);
    }
    return [];
  };

  // Local search for cities with better partial matching
  const searchLocalCities = async (searchValue: string): Promise<SuggestionItem[]> => {
    // Common Indian cities that might not be well covered by the API
    const commonCities = [
      'Tirumala', 'Tirupati', 'Hyderabad', 'Bangalore', 'Chennai', 'Mumbai', 'Delhi', 'Kolkata',
      'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane',
      'Bhopal', 'Visakhapatnam', 'Pimpri-Chinchwad', 'Patna', 'Vadodara', 'Ghaziabad',
      'Ludhiana', 'Agra', 'Nashik', 'Faridabad', 'Meerut', 'Rajkot', 'Kalyan-Dombivali',
      'Vasai-Virar', 'Varanasi', 'Srinagar', 'Aurangabad', 'Navi Mumbai', 'Solapur',
      'Vijayawada', 'Kolhapur', 'Amritsar', 'Noida', 'Ranchi', 'Howrah', 'Coimbatore',
      'Raipur', 'Jabalpur', 'Gwalior', 'Chandigarh', 'Tiruchirappalli', 'Mysore',
      'Bhubaneswar', 'Kochi', 'Bhavnagar', 'Salem', 'Warangal', 'Guntur', 'Bhiwandi',
      'Amravati', 'Nanded', 'Kolhapur', 'Sangli', 'Malegaon', 'Ulhasnagar', 'Jalgaon',
      'Latur', 'Ahmadnagar', 'Dhule', 'Ichalkaranji', 'Parbhani', 'Jalna', 'Bhusawal',
      'Panvel', 'Satara', 'Beed', 'Yavatmal', 'Kamptee', 'Gondia', 'Barshi', 'Achalpur',
      'Osmanabad', 'Nandurbar', 'Wardha', 'Udgir', 'Hinganghat'
    ];
    
    const searchLower = searchValue.toLowerCase();
    const matches = commonCities
      .filter(city => city.toLowerCase().includes(searchLower))
      .slice(0, 5) // Limit to 5 local matches
      .map(city => ({
        type: 'city' as const,
        name: city,
        country: 'India',
        countryCode: 'IN',
        locationType: determineLocationType(city, 0)
      }));
    
    console.log('Local city matches for "' + searchValue + '":', matches);
    return matches;
  };

  // Fallback search using weather API
  const searchWeatherAPI = async (searchValue: string): Promise<SuggestionItem[]> => {
    try {
      const apiKey = '7608ac9a18a43ffe736b6ad6281ba7dc';
      console.log('Trying weather API fallback for:', searchValue);
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(searchValue)}&appid=${apiKey}&units=metric`
      );
      
      if (response.ok) {
        const data = await response.json();
        console.log('Weather API fallback response for "' + searchValue + '":', data);
        
        if (data.city && data.city.name) {
          // Convert country code to full country name
          const getCountryName = (countryCode: string) => {
            if (!countryCode) return 'Unknown';
            
            // Convert to string and clean up any "0" characters
            let cleanCountryCode = countryCode.toString();
            
            // Remove any trailing "0" characters
            cleanCountryCode = cleanCountryCode.replace(/0+$/, '');
            
            // Remove any leading "0" characters
            cleanCountryCode = cleanCountryCode.replace(/^0+/, '');
            
            // If the result is empty or too short, try to extract just the letters
            if (cleanCountryCode.length < 2) {
              cleanCountryCode = countryCode.toString().replace(/[^A-Za-z]/g, '');
            }
            
            // Ensure we have a valid 2-letter country code
            const finalCountryCode = cleanCountryCode.length >= 2 ? cleanCountryCode.substring(0, 2).toUpperCase() : cleanCountryCode.toUpperCase();
            
            const countryCodeMap: { [key: string]: string } = {
              'FR': 'France', 'IT': 'Italy', 'DK': 'Denmark', 'DE': 'Germany', 'ES': 'Spain',
              'GB': 'United Kingdom', 'US': 'United States', 'CA': 'Canada', 'AU': 'Australia',
              'JP': 'Japan', 'IN': 'India', 'CN': 'China', 'BR': 'Brazil', 'RU': 'Russia',
              'MX': 'Mexico', 'AR': 'Argentina', 'ZA': 'South Africa', 'EG': 'Egypt',
              'NG': 'Nigeria', 'KE': 'Kenya', 'MA': 'Morocco', 'TN': 'Tunisia', 'DZ': 'Algeria',
              'LY': 'Libya', 'SD': 'Sudan', 'ET': 'Ethiopia', 'UG': 'Uganda', 'TZ': 'Tanzania',
              'GH': 'Ghana', 'CI': 'Ivory Coast', 'SN': 'Senegal', 'ML': 'Mali', 'BF': 'Burkina Faso',
              'NE': 'Niger', 'TD': 'Chad', 'CM': 'Cameroon', 'CF': 'Central African Republic',
              'CD': 'Democratic Republic of the Congo', 'CG': 'Republic of the Congo', 'AO': 'Angola',
              'ZM': 'Zambia', 'ZW': 'Zimbabwe', 'BW': 'Botswana', 'NA': 'Namibia', 'SZ': 'Eswatini',
              'LS': 'Lesotho', 'MG': 'Madagascar', 'MU': 'Mauritius', 'SC': 'Seychelles',
              'KM': 'Comoros', 'DJ': 'Djibouti', 'SO': 'Somalia', 'ER': 'Eritrea', 'SS': 'South Sudan',
              'NL': 'Netherlands', 'BE': 'Belgium', 'CH': 'Switzerland', 'AT': 'Austria',
              'SE': 'Sweden', 'NO': 'Norway', 'FI': 'Finland', 'PL': 'Poland', 'CZ': 'Czech Republic',
              'HU': 'Hungary', 'RO': 'Romania', 'BG': 'Bulgaria', 'HR': 'Croatia', 'SI': 'Slovenia',
              'SK': 'Slovakia', 'LT': 'Lithuania', 'LV': 'Latvia', 'EE': 'Estonia', 'IE': 'Ireland',
              'PT': 'Portugal', 'GR': 'Greece', 'CY': 'Cyprus', 'MT': 'Malta', 'LU': 'Luxembourg',
              'IS': 'Iceland', 'AD': 'Andorra', 'MC': 'Monaco', 'SM': 'San Marino',
              'VA': 'Vatican City', 'LI': 'Liechtenstein'
            };
            return countryCodeMap[finalCountryCode] || finalCountryCode;
          };
          
          return [{
            type: 'city' as const,
            name: data.city.name,
            country: getCountryName(data.city.country) || 'Unknown',
            countryCode: data.city.country || '',
            population: data.city.population || 0,
            locationType: determineLocationType(data.city.name, data.city.population)
          }];
        } else {
          console.log('Weather API response missing city data');
        }
      } else {
        console.log('Weather API fallback failed:', response.status, response.statusText);
        const errorText = await response.text();
        console.log('Error response body:', errorText);
      }
    } catch (error) {
      console.error('Error in weather API fallback:', error);
    }
    return [];
  };

  const handleSearch = (searchValue: string) => {
    setSearchTerm(searchValue);
    setSearchError('');
    
    // Clear previous timeout
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }
    
    if (!searchValue.trim()) {
      setSearchSuggestions([]);
      setShowSuggestions(false);
      setSearchLoading(false);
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

    // Only search if user has typed at least 2 characters
    if (searchValue.length < 2) {
      setSearchSuggestions([]);
      setShowSuggestions(false);
      setSearchLoading(false);
      return;
    }

    // Debounce the search to avoid too many API calls
    const timeout = setTimeout(async () => {
      console.log('Starting search for:', searchValue);
      setSearchLoading(true);
      const suggestions: SuggestionItem[] = [];
      
      // Search for cities first using geocoding API
      const citySuggestions = await searchCities(searchValue);
      console.log('City suggestions from geocoding API:', citySuggestions.length);
      suggestions.push(...citySuggestions);
      
      // If no city suggestions found, try weather API as fallback
      if (citySuggestions.length === 0) {
        console.log('No city suggestions, trying weather API fallback');
        const weatherSuggestions = await searchWeatherAPI(searchValue);
        console.log('Weather API suggestions:', weatherSuggestions.length);
        suggestions.push(...weatherSuggestions);
      }
      
      // Add local filtering for better partial matches
      // This helps when API doesn't return good partial matches
      const localCityMatches = await searchLocalCities(searchValue);
      console.log('Local city matches:', localCityMatches.length);
      suggestions.push(...localCityMatches);
      
      // Search for countries and capitals with better partial matching
      const searchLower = searchValue.toLowerCase();
      const matchingCountries = allCountries.filter(country => {
        const countryName = country.name.common.toLowerCase();
        const capitalName = country.capital?.[0]?.toLowerCase() || '';
        
        // More flexible matching - check if search term is contained in the name
        return countryName.includes(searchLower) || capitalName.includes(searchLower);
      });

      // Add country suggestions with better partial matching
      const countrySuggestions: SuggestionItem[] = matchingCountries
        .filter(country => {
          const countryName = country.name.common.toLowerCase();
          return countryName.includes(searchLower) && countryName !== searchLower;
        })
        .slice(0, 3)
        .map(country => ({
          type: 'country',
          name: country.name.common,
          country: country.name.common
        }));

      // Add capital suggestions with better partial matching
      const capitalSuggestions: SuggestionItem[] = matchingCountries
        .filter(country => {
          const capitalName = country.capital?.[0]?.toLowerCase() || '';
          const countryName = country.name.common.toLowerCase();
          return capitalName.includes(searchLower) && 
                 capitalName !== countryName && 
                 capitalName !== searchLower;
        })
        .slice(0, 3)
        .map(country => ({
          type: 'capital',
          name: country.capital?.[0] || '',
          country: country.name.common
        }));
      
      suggestions.push(...countrySuggestions);
      suggestions.push(...capitalSuggestions);
      
      console.log('All suggestions for "' + searchValue + '":', suggestions); // Debug log
      
      if (suggestions.length > 0) {
        // Remove duplicates based on name (case-insensitive)
        // Prioritize cities over countries/capitals if they have the same name
        const uniqueSuggestions = suggestions.filter((suggestion, index, self) => {
          const existingIndex = self.findIndex(s => 
            s.name.toLowerCase() === suggestion.name.toLowerCase()
          );
          
          if (existingIndex === index) {
            return true; // First occurrence, keep it
          }
          
          // If we found a duplicate, prioritize based on type
          const existing = self[existingIndex];
          const priority = { 'city': 3, 'capital': 2, 'country': 1 };
          return priority[suggestion.type] > priority[existing.type];
        });
        
        const limitedSuggestions = uniqueSuggestions.slice(0, 8); // Limit to 8 suggestions total
        console.log('Unique suggestions:', limitedSuggestions);
        setSearchSuggestions(limitedSuggestions);
        setShowSuggestions(true);
        
        // Only auto-select if it's a very clear exact match and user has typed enough characters
        const exactMatch = uniqueSuggestions.find(suggestion => 
          suggestion.name.toLowerCase() === searchValue.toLowerCase()
        );

        // Disable auto-selection to always show suggestions
        // This allows users to see all available options and choose manually
        // Auto-selection was causing issues with cities like "tirumala" and "tirupati"
        console.log('Showing all suggestions. Exact match found:', !!exactMatch, 'searchValue length:', searchValue.length, 'unique suggestions count:', uniqueSuggestions.length);
        
        // Note: Auto-selection is disabled to improve user experience
        // Users can manually click on their preferred suggestion
      } else {
        console.log('No suggestions found, clearing suggestions');
        setSearchSuggestions([]);
        setShowSuggestions(false);
        setSearchError(`No city, village, town, or country found matching "${searchValue}"`);
      }
      
      setSearchLoading(false);
    }, 300); // 300ms debounce

    setSearchTimeout(timeout);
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

  const selectCity = (cityName: string) => {
    setSearchTerm(cityName);
    setSearchSuggestions([]);
    setShowSuggestions(false);
    setSearchError('');
    
    // Fetch weather data for the selected city
    fetchWeatherData(cityName);
  };

  // Direct search function for when user presses Enter or clicks search
  const performDirectSearch = async (searchValue: string) => {
    if (!searchValue.trim()) return;
    
    setSearchError('');
    setWeatherLoading(true);
    
    try {
      // Try weather API directly first
      const apiKey = '7608ac9a18a43ffe736b6ad6281ba7dc';
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(searchValue)}&appid=${apiKey}&units=metric`
      );
      
      if (response.ok) {
        const data = await response.json();
        console.log('Direct search successful for:', searchValue, data);
        
        // Update city data
        const cityInfo: CityData = {
          name: data.city.name,
          country: data.city.country,
          countryCode: data.city.country,
          population: data.city.population,
          locationType: determineLocationType(data.city.name, data.city.population)
        };
        setCityData(cityInfo);
        
        // Update weather data
        setWeatherData(data.list[0]);
        setForecastData(data.list.slice(1, 6));
        
        setSearchError('');
        setSearchSuggestions([]);
        setShowSuggestions(false);
      } else {
        console.error('Direct search failed:', response.status, response.statusText);
        setSearchError(`Location "${searchValue}" not found. Please try a different search term.`);
      }
    } catch (error) {
      console.error('Error in direct search:', error);
      setSearchError(`Error searching for "${searchValue}". Please try again.`);
    } finally {
      setWeatherLoading(false);
    }
  };

  const clearSuggestions = () => {
    setSearchSuggestions([]);
    setShowSuggestions(false);
  };

  const value: CountryContextType = {
    countryData,
    cityData,
    allCountries,
    weatherData,
    forecastData,
    loading,
    weatherLoading,
    searchTerm,
    searchError,
    searchSuggestions,
    showSuggestions,
    searchLoading,
    handleSearch,
    selectCountry,
    selectCity,
    performDirectSearch,
    clearSuggestions
  };

  return (
    <CountryContext.Provider value={value}>
      {children}
    </CountryContext.Provider>
  );
};
