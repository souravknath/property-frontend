import React, { useState, useEffect, useRef } from 'react';
import './AddressAutocomplete.css';

const AddressAutocomplete = ({ 
  value = '', 
  onChange, 
  placeholder = '', 
  required = false,
  className = "",
  onCoordinatesChange = null
}) => {
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);
  const debounceRef = useRef(null);
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);

  // Simple input change handler
  const handleInputChange = (e) => {
    const newValue = e.target.value;
    
    // Create the event object for parent
    const event = {
      target: {
        name: 'location',
        value: newValue
      }
    };
    
    // Call parent onChange
    if (onChange) {
      onChange(event);
    }
    
    // Handle autocomplete search
    if (newValue.length >= 3) {
      // Clear previous debounce
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
      
      // Set new debounce for search
      debounceRef.current = setTimeout(() => {
        searchAddresses(newValue);
      }, 500);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  // Search for addresses
  const searchAddresses = async (query) => {
    setIsLoading(true);
    
    try {
      // Using OpenStreetMap Nominatim API
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?` +
        `q=${encodeURIComponent(query + ', Texas')}&` +
        `countrycodes=us&` +
        `format=json&` +
        `addressdetails=1&` +
        `limit=5`,
        {
          headers: {
            'User-Agent': 'AmitMehtaInc-PropertyApp/1.0'
          }
        }
      );
      
      if (response.ok) {
        const data = await response.json();
        const formattedSuggestions = data
          .filter(item => item.address && 
                  (item.address.state?.toLowerCase().includes('texas') || 
                   item.display_name?.toLowerCase().includes('texas')))
          .slice(0, 5)
          .map(item => ({
            display_name: item.display_name,
            address: formatAddress(item),
            lat: parseFloat(item.lat),
            lng: parseFloat(item.lon)
          }));
        
        setSuggestions(formattedSuggestions);
        setShowSuggestions(formattedSuggestions.length > 0);
      } else {
        // Fallback to Texas cities
        const fallbackSuggestions = getTexasFallbackSuggestions(query);
        setSuggestions(fallbackSuggestions);
        setShowSuggestions(fallbackSuggestions.length > 0);
      }
    } catch (error) {
      console.error('Address search error:', error);
      // Fallback to Texas cities
      const fallbackSuggestions = getTexasFallbackSuggestions(query);
      setSuggestions(fallbackSuggestions);
      setShowSuggestions(fallbackSuggestions.length > 0);
    } finally {
      setIsLoading(false);
    }
  };

  // Format address for display
  const formatAddress = (nominatimResult) => {
    const addr = nominatimResult.address || {};
    const parts = [];
    
    if (addr.house_number) parts.push(addr.house_number);
    if (addr.road) parts.push(addr.road);
    if (addr.city || addr.town || addr.village) {
      parts.push(addr.city || addr.town || addr.village);
    }
    if (addr.state) parts.push('TX');
    if (addr.postcode) parts.push(addr.postcode);
    
    return parts.join(', ') || nominatimResult.display_name;
  };

  // Fallback suggestions for Texas cities when API is unavailable
  const getTexasFallbackSuggestions = (query) => {
    const texasCities = [
      { name: 'Houston', zip: '77001', lat: 29.7604, lng: -95.3698 },
      { name: 'Dallas', zip: '75201', lat: 32.7767, lng: -96.7970 },
      { name: 'San Antonio', zip: '78201', lat: 29.4241, lng: -98.4936 },
      { name: 'Austin', zip: '73301', lat: 30.2672, lng: -97.7431 },
      { name: 'Fort Worth', zip: '76101', lat: 32.7555, lng: -97.3308 },
      { name: 'Pasadena', zip: '77501', lat: 29.6911, lng: -95.2091 },
      { name: 'Arlington', zip: '76001', lat: 32.7357, lng: -97.1081 },
      { name: 'Plano', zip: '75023', lat: 33.0198, lng: -96.6989 }
    ];

    return texasCities
      .filter(city => 
        city.name.toLowerCase().includes(query.toLowerCase())
      )
      .slice(0, 5)
      .map(city => ({
        display_name: `${city.name}, Texas, United States`,
        address: `${city.name}, TX ${city.zip}`,
        lat: city.lat,
        lng: city.lng
      }));
  };

  // Handle suggestion click
  const handleSuggestionClick = (suggestion) => {
    // Update parent with new value
    const event = {
      target: {
        name: 'location',
        value: suggestion.address
      }
    };
    
    if (onChange) {
      onChange(event);
    }
    
    // Pass coordinates to parent
    if (onCoordinatesChange) {
      onCoordinatesChange({
        lat: suggestion.lat,
        lng: suggestion.lng,
        address: suggestion.address
      });
    }
    
    // Hide suggestions
    setShowSuggestions(false);
    setSuggestions([]);
  };

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        inputRef.current && 
        !inputRef.current.contains(event.target) &&
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`address-autocomplete ${className}`}>
      <input
        ref={inputRef}
        type="text"
        name="location"
        value={value}
        onChange={handleInputChange}
        placeholder={placeholder}
        required={required}
        autoComplete="off"
        className="address-input"
      />
      
      {isLoading && (
        <div className="loading-indicator">
          <span>🔍 Searching...</span>
        </div>
      )}
      
      {showSuggestions && suggestions.length > 0 && (
        <div ref={suggestionsRef} className="suggestions-dropdown">
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              className="suggestion-item"
              onClick={() => handleSuggestionClick(suggestion)}
            >
              <div className="suggestion-address">
                {suggestion.address}
              </div>
              <div className="suggestion-full">
                {suggestion.display_name}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AddressAutocomplete;