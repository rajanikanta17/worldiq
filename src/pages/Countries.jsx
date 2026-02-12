import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchAllCountries } from '../services/api';
import { useFavorites } from '../context/FavoritesContext';
import Loader from '../components/layout/Loader';
import { Filter, ArrowUpDown, Heart } from 'lucide-react';
import CountrySearchInput from '../components/common/CountrySearchInput';
import './Countries.css';

const Countries = () => {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [region, setRegion] = useState("All");
  const [sortOrder, setSortOrder] = useState("none");
  const [error, setError] = useState("");
  
  const { toggleFavorite, isFavorite } = useFavorites();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllCountries()
      .then(data => {
        setError("");
        setCountries(data);
        setFilteredCountries(data);
      })
      .catch(() => {
        setCountries([]);
        setFilteredCountries([]);
        setError("Could not load countries. Check your internet connection (or if RestCountries is blocked) and refresh.");
      })
      .finally(() => setLoading(false));
  }, []);

  // Filter and Sort Logic
  useEffect(() => {
    let result = countries.filter(c => {
      const name = (c?.name?.common || "").toLowerCase();
      const matchesSearch = name.includes(searchTerm.toLowerCase());
      const matchesRegion = region === "All" || c?.region === region;
      return matchesSearch && matchesRegion;
    });

    if (sortOrder === "high") {
      result.sort((a, b) => b.population - a.population);
    } else if (sortOrder === "low") {
      result.sort((a, b) => a.population - b.population);
    }

    setFilteredCountries(result);
  }, [searchTerm, region, sortOrder, countries]);

  if (loading) return <Loader />;

  return (
    <div className="countries-page">
      <div className="controls-section">
        <h1 className="page-title">Explore the World</h1>
        
        <div className="filters-container">
          <CountrySearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search by country name..."
          />

          <div className="dropdown-group">
            <div className="select-wrapper">
              <Filter className="select-icon" size={18} />
              <select onChange={(e) => setRegion(e.target.value)}>
                <option value="All">All Regions</option>
                <option value="Africa">Africa</option>
                <option value="Americas">Americas</option>
                <option value="Asia">Asia</option>
                <option value="Europe">Europe</option>
                <option value="Oceania">Oceania</option>
              </select>
            </div>

            <div className="select-wrapper">
              <ArrowUpDown className="select-icon" size={18} />
              <select onChange={(e) => setSortOrder(e.target.value)}>
                <option value="none">Sort Population</option>
                <option value="high">Highest to Lowest</option>
                <option value="low">Lowest to Highest</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {error && (
        <p style={{ color: '#fca5a5', marginBottom: 16, fontWeight: 600 }}>
          {error}
        </p>
      )}

      <div className="countries-grid">
        {filteredCountries.map(country => (
          <div className="country-card" key={country.cca3}>
            <div className="card-image">
              <img
                src={country.flags?.svg || country.flags?.png}
                alt={country.name?.common || 'Country flag'}
                loading="lazy"
              />
              <button 
                className={`heart-btn ${isFavorite(country.cca3) ? 'active' : ''}`}
                onClick={() => toggleFavorite(country)}
              >
                <Heart fill={isFavorite(country.cca3) ? "red" : "none"} />
              </button>
            </div>
            
            <div className="card-content">
              <h3>{country.name?.common}</h3>
              <p><strong>Region:</strong> {country.region}</p>
              <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
              <button 
                className="details-link"
                onClick={() => navigate(`/country/${country.name?.common}`)}
              >
                View more info
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Countries;