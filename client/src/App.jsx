import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import Loader from './components/Loader';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [bgColor, setBgColor] = useState('from-blue-400 to-blue-600');

  const updateTheme = useCallback((condition) => {
    const conditionMap = {
      'Clear': 'from-blue-300 to-yellow-300', // sunny
      'Clouds': 'from-gray-400 to-gray-600',
      'Rain': 'from-blue-700 to-blue-900',
      'Drizzle': 'from-blue-400 to-gray-400',
      'Thunderstorm': 'from-gray-700 to-indigo-900',
      'Snow': 'from-blue-100 to-blue-300',
      'Mist': 'from-gray-300 to-gray-500',
      'Smoke': 'from-gray-500 to-gray-700',
      'Haze': 'from-gray-300 to-gray-500',
      'Dust': 'from-yellow-600 to-yellow-800',
      'Fog': 'from-gray-300 to-gray-500',
      'Sand': 'from-yellow-500 to-yellow-700',
      'Ash': 'from-gray-500 to-gray-700',
      'Squall': 'from-blue-700 to-gray-900',
      'Tornado': 'from-gray-700 to-black',
    };
    
    setBgColor(conditionMap[condition] || 'from-blue-400 to-blue-600');
  }, []);

  const saveToHistory = useCallback((city) => {
    const history = JSON.parse(localStorage.getItem('weatherSearchHistory')) || [];
    const newHistory = [city, ...history.filter(c => c.toLowerCase() !== city.toLowerCase())].slice(0, 5);
    localStorage.setItem('weatherSearchHistory', JSON.stringify(newHistory));
  }, []);

  const fetchWeather = useCallback(async (city) => {
    setLoading(true);
    setError('');
    
    try {
      const response = await axios.get(`/api/weather?city=${city}`);
      setWeatherData(response.data);
      updateTheme(response.data.condition);
      
      // Save to local storage for search history
      saveToHistory(response.data.city); // use normalized city name from API
    } catch (err) {
      if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else {
        setError('Failed to fetch weather data. Please try again.');
      }
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  }, [saveToHistory, updateTheme]);

  // Load last searched city on mount
  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('weatherSearchHistory')) || [];
    if (history.length > 0) {
      fetchWeather(history[0]);
    } else {
      // Default to a city
      fetchWeather('London');
    }
  }, [fetchWeather]);

  return (
    <div className={`relative min-h-screen bg-gradient-to-br ${bgColor} transition-colors duration-1000 ease-in-out py-10 px-4 flex flex-col items-center justify-center font-sans`}>
      <div className="absolute top-5 left-5 z-10 h-11 w-11 rounded-xl bg-white/20 border border-white/40 backdrop-blur-sm shadow-lg flex items-center justify-center">
        <span className="text-white font-black text-sm tracking-wider">JD</span>
      </div>
      <div className="w-full max-w-2xl animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-8 tracking-tight drop-shadow-lg">
          Weather Forecast
        </h1>
        
        <SearchBar onSearch={fetchWeather} />
        
        {loading && <Loader />}
        
        {error && (
          <div className="bg-red-500 bg-opacity-80 text-white p-4 rounded-xl mb-6 text-center animate-slide-up shadow-lg border border-red-400 backdrop-blur-sm mx-auto max-w-md">
            <p className="font-medium">{error}</p>
          </div>
        )}
        
        {weatherData && !loading && (
          <WeatherCard data={weatherData} />
        )}
        
        {/* Simple Search History display */}
        {!loading && !error && JSON.parse(localStorage.getItem('weatherSearchHistory'))?.length > 0 && (
          <div className="mt-8 pt-6 border-t border-white border-opacity-20 text-center text-white opacity-80 max-w-md mx-auto">
            <p className="text-sm mb-3 font-medium tracking-wide uppercase">Recent Searches</p>
            <div className="flex flex-wrap justify-center gap-2">
              {JSON.parse(localStorage.getItem('weatherSearchHistory')).map((city) => (
                <button
                  key={city}
                  onClick={() => fetchWeather(city)}
                  className="px-4 py-1.5 bg-white bg-opacity-10 hover:bg-opacity-30 rounded-full text-sm font-medium transition-all shadow-sm border border-white border-opacity-20 backdrop-blur-sm"
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
