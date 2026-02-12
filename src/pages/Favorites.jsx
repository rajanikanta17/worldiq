import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { Heart, Plane, Trash2, ArrowRight } from 'lucide-react';
import './Favorites.css';


const Favorites = () => {
  const { favorites, toggleFavorite } = useFavorites();
  const navigate = useNavigate();

  return (
    <div className="favorites-page">
      <div className="fav-header">
        <div className="header-text">
          <h1>My Travel Bucket List</h1>
          <p>You have {favorites.length} countries saved for your next adventure.</p>
        </div>
        <button 
          className="planner-btn" 
          onClick={() => navigate('/travallist')}
        >
          <Plane size={20} />
          Create your personal travel list
        </button>
      </div>

      {favorites.length === 0 ? (
        <div className="empty-favs">
          <div className="empty-icon">🌍</div>
          <h2>Your list is empty</h2>
          <p>Go to the countries page and click the heart icon to start saving favorites!</p>
          <button className="explore-btn" onClick={() => navigate('/countries')}>
            Browse Countries
          </button>
        </div>
      ) : (
        <div className="fav-grid">
          {favorites.map((country) => (
            <div className="fav-card" key={country.cca3}>
              <div className="fav-card-img">
                <img src={country.flags.svg} alt={country.name.common} />
                <button 
                  className="remove-fav" 
                  onClick={() => toggleFavorite(country)}
                  title="Remove from favorites"
                >
                  <Trash2 size={18} />
                </button>
              </div>
              <div className="fav-card-body">
                <h3>{country.name.common}</h3>
                <p>{country.capital?.[0]} • {country.region}</p>
                <button 
                  className="view-btn" 
                  onClick={() => navigate(`/country/${country.name.common}`)}
                >
                  View <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;