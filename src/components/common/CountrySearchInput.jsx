import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useCountriesList } from '../../hooks/useCountriesList';

/**
 * Reusable country search input with 5 suggestion dropdown.
 * Props:
 * - value: string
 * - onChange: (next: string) => void
 * - placeholder?: string
 * - className?: string (applied to wrapper)
 */
const CountrySearchInput = ({ value, onChange, placeholder, className = '' }) => {
  const countries = useCountriesList();
  const [isFocused, setIsFocused] = useState(false);

  const suggestions = useMemo(() => {
    const q = (value || '').trim().toLowerCase();
    if (!q) return [];
    return countries
      .filter((c) => c?.name?.common && c.name.common.toLowerCase().includes(q))
      .slice(0, 5);
  }, [countries, value]);

  const handleSelect = (name) => {
    onChange(name);
    setIsFocused(false);
  };

  return (
    <div className={`country-search-wrapper ${className}`}>
      <Search className="country-search-icon" size={18} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="country-search-input"
        onFocus={() => setIsFocused(true)}
        onBlur={() => {
          // Small timeout so click on suggestion still registers
          setTimeout(() => setIsFocused(false), 120);
        }}
      />
      {isFocused && suggestions.length > 0 && (
        <ul className="country-suggestions">
          {suggestions.map((c) => (
            <li
              key={c.cca3}
              className="country-suggestion-item"
              onMouseDown={(e) => {
                e.preventDefault();
                handleSelect(c.name.common);
              }}
            >
              <span className="country-suggestion-name">{c.name.common}</span>
              <span className="country-suggestion-region">{c.region}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CountrySearchInput;

