import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchCountryByName, fetchWeatherData } from '../services/api';
import Loader from '../components/layout/Loader';
import { Thermometer, Wind, Droplets, MapPin, ArrowLeft, Users, Globe, Clock } from 'lucide-react';
import './CountryDetails.css';

const CountryDetails = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const [country, setCountry] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getDetailedData = async () => {
      try {
        // 1. Get Country Info
        const countryData = await fetchCountryByName(name);
        setCountry(countryData);

        // 2. Get Weather Info using the Capital
        if (countryData?.capital) {
          const weatherData = await fetchWeatherData(countryData.capital[0]);
          setWeather(weatherData);
        }
      } catch (error) {
        console.error("Error fetching details:", error);
      } finally {
        setLoading(false);
      }
    };

    getDetailedData();
  }, [name]);

  if (loading) return <Loader />;
  if (!country) return (
    <div className="details-wrapper">
      <button className="back-btn" onClick={() => navigate(-1)}><ArrowLeft size={20} /> Back</button>
      <p className="error">Country not found.</p>
    </div>
  );

  return (
    <div className="details-wrapper">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} /> Back to Exploration
      </button>

      <div className="details-grid">
        {/* Left Column: Visuals */}
        <div className="visual-section">
          <img
            src={country.flags?.svg || country.flags?.png}
            alt={country.name?.common || 'Country flag'}
            className="detail-flag"
          />
          <div className="map-container">
            <h3>Geographic Location</h3>
            <iframe
              title="map"
              src={`https://maps.google.com/maps?q=${country.name.common}&t=&z=5&ie=UTF8&iwloc=&output=embed`}
              frameBorder="0"
            ></iframe>
          </div>
        </div>

        {/* Right Column: Information */}
        <div className="info-section">
          <h1 className="detail-title">{country.name.common}</h1>
          <p className="native-name">Native Name: {Object.values(country.name.nativeName || {})[0]?.common}</p>

          <div className="stats-grid">
            <div className="stat-item">
              <MapPin color="#38bdf8" />
              <div><span>Capital</span><p>{country.capital?.[0] || 'N/A'}</p></div>
            </div>
            <div className="stat-item">
              <Users color="#38bdf8" />
              <div><span>Population</span><p>{country.population.toLocaleString()}</p></div>
            </div>
            <div className="stat-item">
              <Globe color="#38bdf8" />
              <div><span>Region</span><p>{country.region} ({country.subregion})</p></div>
            </div>
            <div className="stat-item">
              <Clock color="#38bdf8" />
              <div><span>Timezone</span><p>{(country.timezones || []).join(', ') || 'N/A'}</p></div>
            </div>
          </div>

          {/* Real-time Weather Panel */}
          <div className="weather-panel">
            <h3>Live Weather in {country.capital?.[0]}</h3>
            {weather ? (
              <div className="weather-stats">
                <div className="w-stat">
                  <Thermometer />
                  <p>{weather.main.temp}°C</p>
                  <span>Temperature</span>
                </div>
                <div className="w-stat">
                  <span className="weather-condition">☁</span>
                  <p className="weather-desc">{weather.weather?.[0]?.description || 'N/A'}</p>
                  <span>Weather Condition</span>
                </div>
                <div className="w-stat">
                  <Droplets />
                  <p>{weather.main.humidity}%</p>
                  <span>Humidity</span>
                </div>
                <div className="w-stat">
                  <Wind />
                  <p>{weather.wind.speed} m/s</p>
                  <span>Wind Speed</span>
                </div>
              </div>
            ) : (
              <p className="no-weather">Weather data unavailable for this region.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDetails;