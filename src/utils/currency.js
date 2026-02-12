/**
 * Simple currency converter logic
 * @param {number} amount - The value to convert
 * @param {number} rate - The exchange rate
 * @returns {string} - Formatted number
 */
export const convertCurrency = (amount, rate) => {
  if (!amount || !rate) return "0.00";
  return (amount * rate).toFixed(2);
};

/**
 * Extracts currency code and name from the RestCountries API object
 * because the API format is: currencies: { INR: { name: "Indian Rupee", symbol: "₹" } }
 */
export const getCurrencyInfo = (countryData) => {
  if (!countryData?.currencies) return { code: 'N/A', name: 'N/A', symbol: '' };
  
  const code = Object.keys(countryData.currencies)[0];
  const { name, symbol } = countryData.currencies[code];
  
  return { code, name, symbol };
};