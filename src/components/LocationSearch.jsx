import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './LocationSearch.css';

export default function LocationSearch() {
  const [searchValue, setSearchValue] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [propertyType, setPropertyType] = useState('House');
  const [showPropertyDropdown, setShowPropertyDropdown] = useState(false);
  const [budget, setBudget] = useState('Budget');
  const [showBudgetDropdown, setShowBudgetDropdown] = useState(false);
  const navigate = useNavigate();
  
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);
  const propertyRef = useRef(null);
  const budgetRef = useRef(null);

  const suggestions = [
    { type: 'location', icon: '📍', text: 'City, Locality', placeholder: true },
    { type: 'area', icon: '👤', text: 'Area (like Downtown Manhattan)' },
    { type: 'project', icon: '🏢', text: 'Project or Builder name' }
  ];

  const popularLocations = [
    'New York',
    'Los Angeles',
    'Chicago',
    'Houston',
    'Phoenix',
    'Philadelphia',
    'San Antonio',
    'San Diego',
    'Dallas',
    'San Jose',
    'Austin',
    'Jacksonville',
    'Fort Worth',
    'Columbus',
    'Charlotte',
    'San Francisco',
    'Indianapolis',
    'Seattle',
    'Denver',
    'Washington DC',
    'Boston',
    'Nashville',
    'Oklahoma City',
    'Las Vegas',
    'Portland',
    'Memphis',
    'Louisville',
    'Baltimore',
    'Milwaukee',
    'Albuquerque',
    'Tucson',
    'Fresno',
    'Mesa',
    'Sacramento',
    'Atlanta',
    'Kansas City',
    'Colorado Springs',
    'Raleigh',
    'Omaha',
    'Miami',
    'Long Beach',
    'Virginia Beach',
    'Oakland',
    'Minneapolis',
    'Tulsa',
    'Tampa',
    'Arlington',
    'New Orleans'
  ];

  const propertyTypes = [
    'House',
    'Apartment',
    'Condo',
    'Townhouse',
    'Villa',
    'Commercial'
  ];

  const budgetOptions = [
    'Budget',
    'Under $200K',
    '$200K - $500K',
    '$500K - $1M',
    '$1M - $2M',
    '$2M - $5M',
    '$5M+'
  ];

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
      if (propertyRef.current && !propertyRef.current.contains(event.target)) {
        setShowPropertyDropdown(false);
      }
      if (budgetRef.current && !budgetRef.current.contains(event.target)) {
        setShowBudgetDropdown(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleInputClick = () => {
    setShowDropdown(true);
    setSearchInput('');
  };

  const handleInputChange = (e) => {
    setSearchInput(e.target.value);
    setShowDropdown(true);
  };

  const handleLocationSelect = (location) => {
    setSearchValue(location);
    setSearchInput('');
    setShowDropdown(false);
  };

  const handleRemoveLocation = () => {
    setSearchValue('');
    setSearchInput('');
    setShowDropdown(true);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const filteredLocations = popularLocations.filter(location =>
    location.toLowerCase().includes(searchInput.toLowerCase())
  );

  const handleSearch = () => {
    navigate('/property-search');
  };

  return (
    <div className="search-bar-container">
      {/* Location Search */}
      <div className="location-search-container" ref={dropdownRef}>
        <div className="location-search-input">
          {searchValue && !showDropdown ? (
            <div className="selected-location">
              <span className="location-icon">📍</span>
              <span className="location-text">{searchValue}</span>
              <button 
                className="remove-location"
                onClick={handleRemoveLocation}
                aria-label="Remove location"
              >
                ✕
              </button>
            </div>
          ) : (
            <div className="input-wrapper">
              <span className="location-icon">📍</span>
              <input
                ref={inputRef}
                type="text"
                value={searchInput}
                onChange={handleInputChange}
                onClick={handleInputClick}
                placeholder="Add more..."
                className="search-input"
              />
            </div>
          )}
        </div>

        {showDropdown && (
          <div className="search-dropdown">
            <div className="dropdown-header">
              <p>You can enter</p>
            </div>
            
            <div className="suggestions-list">
              {suggestions.map((suggestion, index) => (
                <div 
                  key={index} 
                  className={`suggestion-item ${suggestion.placeholder ? 'placeholder' : ''}`}
                >
                  <span className="suggestion-icon">{suggestion.icon}</span>
                  <span className="suggestion-text">{suggestion.text}</span>
                </div>
              ))}
            </div>

            {searchInput && (
              <div className="filtered-locations">
                <div className="dropdown-header">
                  <p>Matching locations</p>
                </div>
                {filteredLocations.map((location, index) => (
                  <div 
                    key={index}
                    className="location-item"
                    onClick={() => handleLocationSelect(location)}
                  >
                    <span className="suggestion-icon">📍</span>
                    <span className="suggestion-text">{location}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Property Type Dropdown */}
      <div className="dropdown-container" ref={propertyRef}>
        <div 
          className="dropdown-trigger"
          onClick={() => setShowPropertyDropdown(!showPropertyDropdown)}
        >
          <span className="dropdown-icon">🏠</span>
          <span className="dropdown-text">{propertyType}</span>
          <span className="dropdown-count">+1</span>
          <span className="dropdown-arrow">▼</span>
        </div>
        
        {showPropertyDropdown && (
          <div className="dropdown-menu">
            {propertyTypes.map((type, index) => (
              <div
                key={index}
                className="dropdown-item"
                onClick={() => {
                  setPropertyType(type);
                  setShowPropertyDropdown(false);
                }}
              >
                {type}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Budget Dropdown */}
      <div className="dropdown-container" ref={budgetRef}>
        <div 
          className="dropdown-trigger"
          onClick={() => setShowBudgetDropdown(!showBudgetDropdown)}
        >
          <span className="dropdown-icon">$</span>
          <span className="dropdown-text">{budget}</span>
          <span className="dropdown-arrow">▼</span>
        </div>
        
        {showBudgetDropdown && (
          <div className="dropdown-menu">
            {budgetOptions.map((option, index) => (
              <div
                key={index}
                className="dropdown-item"
                onClick={() => {
                  setBudget(option);
                  setShowBudgetDropdown(false);
                }}
              >
                {option}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Search Button */}
      <button className="search-button" onClick={handleSearch}>
        <span className="search-icon">🔍</span>
        Search
      </button>
    </div>
  );
}
