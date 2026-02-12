import React, { useState } from 'react';
import { fetchCountryByName, fetchWeatherData, fetchForecastData } from '../services/api';
import Loader from '../components/layout/Loader';
import CountrySearchInput from '../components/common/CountrySearchInput';
import { Search, Wind, Droplets, Thermometer } from 'lucide-react';
import './Weather.css';

const Weather = () => {
  const [countryInput, setCountryInput] = useState('');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getWeatherByCountry = async () => {
    const name = countryInput.trim();
    if (!name) {
      setError('Please enter a country name.');
      return;
    }
    setError('');
    setLoading(true);
    setWeather(null);
    setForecast([]);
    try {
      const country = await fetchCountryByName(name);
      const capital = country.capital?.[0];
      if (!capital) {
        setError('No capital city found for this country.');
        setLoading(false);
        return;
      }
      const [current, future] = await Promise.all([
        fetchWeatherData(capital),
        fetchForecastData(capital),
      ]);
      if (!current) {
        setError('Weather data unavailable for this country.');
        setLoading(false);
        return;
      }
      setWeather(current);
      if (future?.list) {
        setForecast(future.list.filter((_, i) => i % 8 === 0));
      }
    } catch (err) {
      setError('Country not found. Check spelling and try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="weather-page">
      <div className="weather-container">
        <div className="weather-search-bar">
          <CountrySearchInput
            value={countryInput}
            onChange={setCountryInput}
            placeholder="Enter country (e.g. Japan, France)"
          />
          <button type="button" onClick={getWeatherByCountry}>
            <Search size={20} />
          </button>
        </div>

        {error && <p className="weather-error">{error}</p>}

        {weather && (
          <div className="weather-content">
            <div className="weather-main-card">
              <div className="main-left">
                <h1>{weather.name}</h1>
                <p className="description">{weather.weather[0].description}</p>
                <div className="temp-display">
                  <span className="current-temp">{Math.round(weather.main.temp)}°C</span>
                </div>
              </div>
              <div className="main-right-stats">
                <div className="w-stat-box">
                  <Droplets size={24} color="#38bdf8" />
                  <div>
                    <p>{weather.main.humidity}%</p>
                    <span>Humidity</span>
                  </div>
                </div>
                <div className="w-stat-box">
                  <Wind size={24} color="#38bdf8" />
                  <div>
                    <p>{weather.wind.speed} m/s</p>
                    <span>Wind Speed</span>
                  </div>
                </div>
                <div className="w-stat-box">
                  <Thermometer size={24} color="#38bdf8" />
                  <div>
                    <p>{Math.round(weather.main.feels_like)}°C</p>
                    <span>Feels Like</span>
                  </div>
                </div>
              </div>
            </div>

            {forecast.length > 0 && (
              <>
                <h2 className="forecast-title">5-Day Forecast</h2>
                <div className="forecast-grid">
                  {forecast.map((day, index) => (
                    <div className="forecast-card" key={index}>
                      <p className="day-name">
                        {new Date(day.dt_txt).toLocaleDateString('en-US', { weekday: 'short' })}
                      </p>
                      <img
                        src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                        alt="weather"
                      />
                      <p className="day-temp">{Math.round(day.main.temp)}°C</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {!weather && !error && (
          <p className="weather-hint">Enter a country name to see weather in its capital city.</p>
        )}
      </div>
    </div>
  );
};

export default Weather;
