import React, { createContext, useState, useContext, useEffect } from 'react';

// 1. Create the Context
const FavoritesContext = createContext();

// 2. Create the Provider component
export const FavoritesProvider = ({ children }) => {
  // Initialize state from LocalStorage with a safety check
  const [favorites, setFavorites] = useState(() => {
    try {
      const savedFavorites = localStorage.getItem('world_explorer_favs');
      // If data exists, parse it; otherwise, return an empty array
      return savedFavorites ? JSON.parse(savedFavorites) : [];
    } catch (error) {
      console.error("Failed to load favorites from localStorage:", error);
      return [];
    }
  });

  // 3. Sync with LocalStorage whenever the favorites list changes
  useEffect(() => {
    localStorage.setItem('world_explorer_favs', JSON.stringify(favorites));
  }, [favorites]);

  /**
   * toggleFavorite: The "Brain" of the like button.
   * It either adds a country to the list or removes it if it's already there.
   */
  const toggleFavorite = (country) => {
    setFavorites((prevFavs) => {
      // Use cca3 (unique 3-letter code) to check if the country is already liked
      const isAlreadyFav = prevFavs.some((fav) => fav.cca3 === country.cca3);
      
      if (isAlreadyFav) {
        // If it exists, filter it out (Unlike)
        return prevFavs.filter((fav) => fav.cca3 !== country.cca3);
      } else {
        // If it's new, add it to the array (Like)
        return [...prevFavs, country];
      }
    });
  };

  /**
   * isFavorite: A helper function for your UI.
   * Pass it a cca3 code, and it returns true/false so you can color your heart icon.
   */
  const isFavorite = (cca3) => {
    return favorites.some((fav) => fav.cca3 === cca3);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

// 4. Custom hook for easy usage in other components
export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};