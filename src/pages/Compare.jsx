import React, { useState } from 'react';
import { fetchCountryByName } from '../services/api';
import Loader from '../components/layout/Loader';
import CountrySearchInput from '../components/common/CountrySearchInput';
import { Scale, ArrowRightLeft } from 'lucide-react';
import './Compare.css';

const Compare = () => {
  const [countryAInput, setCountryAInput] = useState('');
  const [countryBInput, setCountryBInput] = useState('');
  const [countryA, setCountryA] = useState(null);
  const [countryB, setCountryB] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCompare = async () => {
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
    try {
      const [dataA, dataB] = await Promise.all([
        fetchCountryByName(nameA),
        fetchCountryByName(nameB),
      ]);
      setCountryA(dataA);
      setCountryB(dataB);
    } catch (err) {
      setError('Could not find one or both countries. Check spelling and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="compare-page">
      <div className="compare-header">
        <Scale size={40} color="#38bdf8" />
        <h1>Compare Countries</h1>
        <p>Enter two countries to view their differences side-by-side.</p>
      </div>

      <div className="selectors-container">
        <div className="compare-input-wrap">
          <CountrySearchInput
            value={countryAInput}
            onChange={setCountryAInput}
            placeholder="First country (e.g. India)"
          />
        </div>

        <div className="vs-circle">VS</div>

        <div className="compare-input-wrap">
          <CountrySearchInput
            value={countryBInput}
            onChange={setCountryBInput}
            placeholder="Second country (e.g. Japan)"
          />
        </div>
      </div>

      <button className="compare-btn" onClick={handleCompare} disabled={loading}>
        {loading ? 'Comparing...' : 'Compare'}
      </button>

      {error && <p className="compare-error">{error}</p>}

      {loading && <Loader />}

      {!loading && countryA && countryB && (
        <div className="comparison-table-wrapper">
          <table className="compare-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>{countryA.name.common}</th>
                <th>{countryB.name.common}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Flag</td>
                <td><img src={countryA.flags.svg} alt="flag" className="table-flag" /></td>
                <td><img src={countryB.flags.svg} alt="flag" className="table-flag" /></td>
              </tr>
              <tr>
                <td>Capital</td>
                <td>{countryA.capital?.[0] || 'N/A'}</td>
                <td>{countryB.capital?.[0] || 'N/A'}</td>
              </tr>
              <tr>
                <td>Population</td>
                <td className={countryA.population > countryB.population ? 'highlight' : ''}>
                  {countryA.population.toLocaleString()}
                </td>
                <td className={countryB.population > countryA.population ? 'highlight' : ''}>
                  {countryB.population.toLocaleString()}
                </td>
              </tr>
              <tr>
                <td>Area (sq km)</td>
                <td className={countryA.area > countryB.area ? 'highlight' : ''}>
                  {(countryA.area || 0).toLocaleString()}
                </td>
                <td className={countryB.area > countryA.area ? 'highlight' : ''}>
                  {(countryB.area || 0).toLocaleString()}
                </td>
              </tr>
              <tr>
                <td>Region</td>
                <td>{countryA.region}</td>
                <td>{countryB.region}</td>
              </tr>
              <tr>
                <td>Languages</td>
                <td>{Object.values(countryA.languages || {}).join(', ') || 'N/A'}</td>
                <td>{Object.values(countryB.languages || {}).join(', ') || 'N/A'}</td>
              </tr>
              <tr>
                <td>Timezone</td>
                <td>{(countryA.timezones || []).join(', ') || 'N/A'}</td>
                <td>{(countryB.timezones || []).join(', ') || 'N/A'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {!loading && !countryA && !countryB && !error && (
        <div className="placeholder-info">
          <ArrowRightLeft size={60} strokeWidth={1} />
          <p>Enter two country names and click Compare to begin.</p>
        </div>
      )}
    </div>
  );
};

export default Compare;
