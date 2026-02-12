import React, { useState, useEffect } from 'react';
import { fetchAllCountries } from '../services/api';
import { getTimeFromOffset } from '../utils/time';
import CountrySearchInput from '../components/common/CountrySearchInput';
import { Globe, Clock as ClockIcon } from 'lucide-react';
import './Clock.css';

const Clock = () => {
  const [indianTime, setIndianTime] = useState("");
  const [countries, setCountries] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [targetTime, setTargetTime] = useState("");

  // 1. Live Indian Clock (IST)
  useEffect(() => {
    const timer = setInterval(() => {
      setIndianTime(new Date().toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour12: false
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 2. Load countries for the world clock search
  useEffect(() => {
    fetchAllCountries().then(data => setCountries(data));
  }, []);

  // 3. Update the searched country's clock every second
  useEffect(() => {
    if (selectedCountry?.timezones?.[0]) {
      const timer = setInterval(() => {
        const offset = selectedCountry.timezones[0];
        setTargetTime(getTimeFromOffset(offset));
      }, 1000);
      return () => clearInterval(timer);
    } else if (selectedCountry) {
      setTargetTime('No timezone data');
    }
  }, [selectedCountry]);

  const handleSearch = () => {
    const found = countries.find(c => 
      c.name.common.toLowerCase() === searchQuery.toLowerCase()
    );
    if (found) {
      setSelectedCountry(found);
    } else {
      alert("Country not found. Try searching for 'Japan' or 'United Kingdom'.");
    }
  };

  return (
    <div className="clock-page">
      <div className="clock-wrapper">
        {/* Top Section: Local Indian Time */}
        <section className="ist-card">
          <div className="card-tag">Current Local Time</div>
          <h1 className="ist-label">INDIA (IST)</h1>
          <div className="ist-time">{indianTime}</div>
          <p className="ist-date">{new Date().toDateString()}</p>
        </section>

        {/* Bottom Section: World Clock Search */}
        <section className="world-clock-box">
          <h2>World Clock Explorer</h2>
          <div className="search-bar">
            <CountrySearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search country (e.g., France)..."
            />
            <button onClick={handleSearch} className="search-btn">
              <ClockIcon size={20} />
            </button>
          </div>

          {selectedCountry && (
            <div className="world-result-card">
              <div className="result-info">
                <img src={selectedCountry.flags.svg} alt="flag" className="small-flag" />
                <h3>{selectedCountry.name.common}</h3>
              </div>
              <div className="world-time">{targetTime}</div>
              <span className="timezone-tag">{selectedCountry.timezones?.[0] || 'N/A'}</span>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Clock;