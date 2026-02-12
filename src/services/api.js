import axios from 'axios';

const COUNTRIES_URL = 'https://restcountries.com/v3.1';
const WEATHER_URL = 'https://api.openweathermap.org/data/2.5';
const WEATHER_KEY = import.meta.env.VITE_WEATHER_KEY;
// Frankfurter only supports a limited set of ECB currencies.
// Use a broader, no-key currency feed instead.
const CURRENCY_API_BASE =
  'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies';

export const fetchAllCountries = async () => {
  try {
    // Request only fields we actually use (smaller + faster + fewer failures).
    const response = await axios.get(`${COUNTRIES_URL}/all`, {
      params: {
        fields: 'name,cca3,flags,region,population,capital,currencies,timezones,languages,subregion',
      },
      timeout: 15000,
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching all countries:", error);
    throw error;
  }
};

export const fetchCountryByName = async (name) => {
  try {
    const safeName = encodeURIComponent(name);

    // 1) Try strict exact match first.
    try {
      const exact = await axios.get(`${COUNTRIES_URL}/name/${safeName}?fullText=true`);
      const exactCountry = exact.data?.[0];
      if (exactCountry) return exactCountry;
    } catch {
      // ignore and fall back to fuzzy search below
    }

    // 2) Fallback fuzzy match (handles "United States" etc.)
    const fuzzy = await axios.get(`${COUNTRIES_URL}/name/${safeName}`);
    const fuzzyCountry = fuzzy.data?.[0];
    if (!fuzzyCountry) throw new Error(`Country not found: ${name}`);
    return fuzzyCountry;
  } catch (error) {
    console.error(`Error fetching country: ${name}`, error);
    throw error;
  }
};

export const fetchWeatherData = async (city) => {
  try {
    const response = await axios.get(`${WEATHER_URL}/weather`, {
      params: { q: city, units: 'metric', appid: WEATHER_KEY },
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching weather for: ${city}`, error);
    return null;
  }
};

export const fetchForecastData = async (city) => {
  try {
    const response = await axios.get(`${WEATHER_URL}/forecast`, {
      params: { q: city, units: 'metric', appid: WEATHER_KEY },
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching forecast for: ${city}`, error);
    return null;
  }
};

export const fetchExchangeRates = async (from, to) => {
  try {
    const fromCode = String(from || '').trim().toLowerCase();
    const toCode = String(to || '').trim().toLowerCase();
    if (!fromCode || !toCode) throw new Error('Missing currency code');

    // Response shape example:
    // { "date": "2026-02-11", "usd": { "inr": 83.12, ... } }
    const response = await axios.get(`${CURRENCY_API_BASE}/${fromCode}.json`);
    const rate = response.data?.[fromCode]?.[toCode];
    if (typeof rate !== 'number') throw new Error(`Rate not found for ${fromCode}->${toCode}`);

    // Keep a similar shape to the old consumer code.
    return { rates: { [String(to).trim().toUpperCase()]: rate } };
  } catch (error) {
    console.error("Error fetching exchange rates:", error);
    throw error;
  }
};