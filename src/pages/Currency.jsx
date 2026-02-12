import React, { useState, useEffect } from 'react';
import { fetchCountryByName, fetchExchangeRates } from '../services/api';
import { getCurrencyInfo } from '../utils/currency';
import Loader from '../components/layout/Loader';
import CountrySearchInput from '../components/common/CountrySearchInput';
import { RefreshCw, ArrowRightLeft, Coins } from 'lucide-react';
import './Currency.css';

const Currency = () => {
  const [countryAInput, setCountryAInput] = useState('');
  const [countryBInput, setCountryBInput] = useState('');
  const [countryA, setCountryA] = useState(null);
  const [countryB, setCountryB] = useState(null);
  const [amount, setAmount] = useState(1);
  const [result, setResult] = useState(0);
  const [rate, setRate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const currA = countryA ? getCurrencyInfo(countryA) : null;
  const currB = countryB ? getCurrencyInfo(countryB) : null;

  const loadCurrencies = async () => {
    const nameA = countryAInput.trim();
    const nameB = countryBInput.trim();
    if (!nameA || !nameB) {
      setError('Please enter both country names.');
      return;
    }
    setError('');
    setLoading(true);
    setCountryA(null);
    setCountryB(null);
    setRate(null);
    try {
      const [dataA, dataB] = await Promise.all([
        fetchCountryByName(nameA),
        fetchCountryByName(nameB),
      ]);
      const infoA = getCurrencyInfo(dataA);
      const infoB = getCurrencyInfo(dataB);
      if (infoA.code === 'N/A' || infoB.code === 'N/A') {
        setError('Could not get currency info for one or both countries.');
        setLoading(false);
        return;
      }
      setCountryA(dataA);
      setCountryB(dataB);
      const ratesData = await fetchExchangeRates(infoA.code, infoB.code);
      const exchangeRate = ratesData.rates[infoB.code];
      setRate(exchangeRate);
      setResult((amount * exchangeRate).toFixed(2));
    } catch (err) {
      setError('Could not find countries or fetch exchange rates. Try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (rate !== null && currA?.code && currB?.code) {
      setResult((amount * rate).toFixed(2));
    }
  }, [amount, rate, currA?.code, currB?.code]);

  const swapCurrencies = () => {
    setCountryAInput(countryBInput);
    setCountryBInput(countryAInput);
    setCountryA(countryB);
    setCountryB(countryA);
    if (rate) setRate(1 / rate);
  };

  if (loading) return <Loader />;

  return (
    <div className="currency-page">
      <div className="currency-card">
        <div className="card-header">
          <Coins size={32} color="#38bdf8" />
          <h1>Currency Converter</h1>
          <p>Get currency info by country and convert between currencies</p>
        </div>

        <div className="country-inputs">
          <div className="input-wrap">
            <CountrySearchInput
              value={countryAInput}
              onChange={setCountryAInput}
              placeholder="Country 1 (e.g. India)"
            />
          </div>
          <button className="swap-btn" onClick={swapCurrencies} title="Swap">
            <ArrowRightLeft size={20} />
          </button>
          <div className="input-wrap">
            <CountrySearchInput
              value={countryBInput}
              onChange={setCountryBInput}
              placeholder="Country 2 (e.g. United States)"
            />
          </div>
        </div>

        <button className="load-currency-btn" onClick={loadCurrencies}>
          Get Currency Info
        </button>

        {error && <p className="currency-error">{error}</p>}

        {currA && currB && (
          <>
            <div className="currency-names">
              <div className="curr-info">
                <span className="curr-label">{countryA.name.common}</span>
                <span className="curr-detail">{currA.name} ({currA.code}) {currA.symbol}</span>
              </div>
              <div className="curr-info">
                <span className="curr-label">{countryB.name.common}</span>
                <span className="curr-detail">{currB.name} ({currB.code}) {currB.symbol}</span>
              </div>
            </div>

            <div className="converter-form">
              <div className="input-group">
                <label>Amount ({currA.code})</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value) || 0)}
                  min="0"
                  step="0.01"
                />
              </div>

              <div className="result-display">
                <div className="result-main">
                  {amount} {currA.code} =
                  <span> {result} {currB.code}</span>
                </div>
                <p className="update-text">
                  <RefreshCw size={12} /> Rate: 1 {currA.code} = {rate} {currB.code}
                </p>
              </div>
            </div>
          </>
        )}

        {!currA && !currB && !error && (
          <p className="currency-hint">Enter two countries and click Get Currency Info to start.</p>
        )}
      </div>
    </div>
  );
};

export default Currency;
