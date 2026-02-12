import { useEffect, useState } from 'react';
import { fetchAllCountries } from '../services/api';

// Simple in-memory cache so we only hit the API once per session.
let cachedCountries = null;
let pendingPromise = null;

const loadCountriesOnce = async () => {
  if (cachedCountries) return cachedCountries;
  if (!pendingPromise) {
    pendingPromise = fetchAllCountries()
      .then((data) => {
        cachedCountries = Array.isArray(data) ? data : [];
        return cachedCountries;
      })
      .finally(() => {
        pendingPromise = null;
      });
  }
  return pendingPromise;
};

export const useCountriesList = () => {
  const [countries, setCountries] = useState(cachedCountries || []);

  useEffect(() => {
    if (cachedCountries) return;

    loadCountriesOnce()
      .then((data) => setCountries(data))
      .catch(() => setCountries([]));
  }, []);

  return countries;
};

