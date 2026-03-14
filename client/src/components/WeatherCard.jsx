import React from 'react';
import { Droplets, Wind, Thermometer } from 'lucide-react';

const WeatherCard = ({ data }) => {
  if (!data) return null;

  return (
    <div className="glass-panel p-8 w-full max-w-md mx-auto text-white animate-slide-up">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-bold tracking-wider">{data.city}</h2>
          <p className="text-lg opacity-80">{data.country}</p>
        </div>
        <div className="flex flex-col items-center">
          <img 
            src={`https://openweathermap.org/img/wn/${data.iconCode}@2x.png`} 
            alt={data.description} 
            className="w-20 h-20 drop-shadow-lg"
          />
          <span className="capitalize text-sm font-medium">{data.description}</span>
        </div>
      </div>

      <div className="flex justify-center items-center mb-8">
        <h1 className="text-7xl font-light tracking-tighter drop-shadow-md">
          {data.temperature}°
        </h1>
      </div>

      <div className="grid grid-cols-3 gap-4 border-t border-white border-opacity-20 pt-6">
        <div className="flex flex-col items-center">
          <Thermometer size={24} className="mb-2 opacity-80" />
          <span className="text-sm font-medium">Feels Like</span>
          <span className="font-bold text-lg">{data.feelsLike}°</span>
        </div>
        <div className="flex flex-col items-center border-l border-r border-white border-opacity-20">
          <Droplets size={24} className="mb-2 opacity-80" />
          <span className="text-sm font-medium">Humidity</span>
          <span className="font-bold text-lg">{data.humidity}%</span>
        </div>
        <div className="flex flex-col items-center">
          <Wind size={24} className="mb-2 opacity-80" />
          <span className="text-sm font-medium">Wind</span>
          <span className="font-bold text-lg">{data.wind} m/s</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
