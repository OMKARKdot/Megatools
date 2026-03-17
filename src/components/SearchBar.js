import React, { useEffect, useRef } from 'react';



const SearchBar = ({ 
  value = '', 
  onChange, 
  onSearch, 
  placeholder = 'Search tools...', 
  className = '',
  autoFocus = false,
  homeMode = false 
}) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !homeMode) {
      e.preventDefault();
      const query = e.target.value.trim();
      if (query && window) {
        window.location.href = `/home?q=${encodeURIComponent(query)}`;
      }
    }
    if (onSearch) onSearch(e);
  };


  const clearSearch = (e) => {
    e.stopPropagation();
    if (onChange) onChange({ target: { value: '' } });
    inputRef.current?.focus();
  };

  return (
    <div className={`search-button-container ${className}`}>
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          ref={inputRef}
          type="text"
          className="search-input-button"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onKeyDown={handleKeyPress}
          autoFocus={autoFocus}
        />
        {value && (
          <button className="search-clear-btn" onClick={clearSearch} title="Clear search">
            ✕
          </button>
        )}
      </div>
      {homeMode && (
        <button className="search-submit-btn" onClick={onSearch}>
          Search
        </button>
      )}
    </div>
  );
};

export default SearchBar;

