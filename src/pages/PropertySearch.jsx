import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './PropertySearch.css';
import Map from '../components/Map';
import '../components/Map.css';

export default function PropertySearch() {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [totalResults, setTotalResults] = useState(0);
  const [filters, setFilters] = useState({
    forRent: false,
    forSale: true,
    rentRange: 'Not Available (USD)',
    spaceSize: 'Not Available',
    salePrice: '$0 to $0 (USD)',
    sortBy: 'Recommended'
  });

  const [priceRange, setPriceRange] = useState([0, 100]);
  const [searchQuery, setSearchQuery] = useState('');
  const [masterData, setMasterData] = useState({
    types: [],
    categories: []
  });

  // Debounce function to prevent excessive API calls
  const useDebounce = (value, delay) => {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
      const handler = setTimeout(() => {
        setDebouncedValue(value);
      }, delay);

      return () => {
        clearTimeout(handler);
      };
    }, [value, delay]);

    return debouncedValue;
  };

  // Debounced filters and price range
  const debouncedFilters = useDebounce(filters, 300);
  const debouncedPriceRange = useDebounce(priceRange, 300);
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  // Fetch master data (types and categories)
  useEffect(() => {
    const fetchMasterData = async () => {
      try {
        const [typesRes, categoriesRes] = await Promise.all([
          fetch('http://localhost:5000/api/master/types'),
          fetch('http://localhost:5000/api/master/categories')
        ]);
        
        if (typesRes.ok && categoriesRes.ok) {
          const types = await typesRes.json();
          const categories = await categoriesRes.json();
          setMasterData({ types, categories });
        }
      } catch (err) {
        console.warn('Failed to fetch master data:', err);
      }
    };

    fetchMasterData();
  }, []);

  // Fetch properties from backend with server-side filtering
  const fetchPropertiesWithFilters = async (currentFilters = filters, currentPriceRange = priceRange, currentSearchQuery = searchQuery) => {
    try {
      setLoading(true);
      
      // Build query parameters
      const params = new URLSearchParams();
      
      // Add search query
      if (currentSearchQuery.trim()) {
        params.append('search', currentSearchQuery.trim());
      }
      
      // Add filter parameters
      if (currentFilters.forRent) params.append('forRent', 'true');
      if (currentFilters.forSale) params.append('forSale', 'true');
      if (currentFilters.sortBy !== 'Recommended') params.append('sortBy', currentFilters.sortBy);
      
      // Add price range (convert from 0-100 scale to actual prices in USD)
      const minPrice = (currentPriceRange[0] / 100) * 10000000; // Scale to 0-10M
      const maxPrice = (currentPriceRange[1] / 100) * 10000000;
      if (minPrice > 0) params.append('minPrice', minPrice.toString());
      if (maxPrice < 10000000) params.append('maxPrice', maxPrice.toString());
      
      // Add space size filter
      if (currentFilters.spaceSize !== 'Not Available') {
        switch (currentFilters.spaceSize) {
          case 'Under 1,000 SF':
            params.append('maxArea', '1000');
            break;
          case '1,000 - 5,000 SF':
            params.append('minArea', '1000');
            params.append('maxArea', '5000');
            break;
          case '5,000 - 10,000 SF':
            params.append('minArea', '5000');
            params.append('maxArea', '10000');
            break;
          case '10,000+ SF':
            params.append('minArea', '10000');
            break;
        }
      }
      
      const queryString = params.toString();
      const url = `http://localhost:5000/api/properties${queryString ? `?${queryString}` : ''}`;
      
      const response = await fetch(url);
      
      if (response.ok) {
        const data = await response.json();
        setProperties(data.properties || data); // Handle both new and old response formats
        setTotalResults(data.total || (data.properties ? data.properties.length : data.length));
      } else {
        // Fallback to static data if backend is not available
        console.warn('Backend not available, using static data');
        const staticData = getStaticProperties();
        const filteredData = filterStaticData(staticData, currentFilters, currentPriceRange, currentSearchQuery);
        setProperties(filteredData);
        setTotalResults(filteredData.length);
      }
    } catch (err) {
      console.warn('Failed to fetch from backend, using static data:', err);
      const staticData = getStaticProperties();
      const filteredData = filterStaticData(staticData, currentFilters, currentPriceRange, currentSearchQuery);
      setProperties(filteredData);
      setTotalResults(filteredData.length);
    } finally {
      setLoading(false);
    }
  };

  // Fetch properties from backend
  useEffect(() => {
    fetchPropertiesWithFilters();
  }, []);

  // Refetch when debounced filters change
  useEffect(() => {
    if (!loading) { // Avoid double fetch on initial load
      fetchPropertiesWithFilters(debouncedFilters, debouncedPriceRange, debouncedSearchQuery);
    }
  }, [debouncedFilters, debouncedPriceRange, debouncedSearchQuery]);

  // Filter static data based on current filters and search query
  const filterStaticData = (data, currentFilters, currentPriceRange, currentSearchQuery) => {
    return data.filter(property => {
      // Search query filter
      if (currentSearchQuery.trim()) {
        const query = currentSearchQuery.toLowerCase();
        const searchableText = [
          property.location,
          property.title,
          property.type,
          property.description,
          property.category
        ].join(' ').toLowerCase();
        
        if (!searchableText.includes(query)) {
          return false;
        }
      }

      // Price range filter
      const minPrice = (currentPriceRange[0] / 100) * 10000000;
      const maxPrice = (currentPriceRange[1] / 100) * 10000000;
      if (property.price < minPrice || property.price > maxPrice) {
        return false;
      }

      // Category filters
      if (currentFilters.forRent && property.category !== 'Rent') {
        return false;
      }
      if (currentFilters.forSale && property.category !== 'Buy') {
        return false;
      }

      return true;
    });
  };

  // Static fallback data
  const getStaticProperties = () => [
    {
      id: 1,
      title: 'Hospitality Property',
      price: 4500000,
      location: '2601 Spencer Hwy, Pasadena, TX',
      type: 'Commercial',
      category: 'Buy',
      area: 36580,
      lat: 29.6911, lng: -95.2091, // Pasadena, TX coordinates
      imageUrl: 'https://images.unsplash.com/photo-1555636222-cae831e670b3?auto=format&fit=crop&w=400&q=80',
      description: 'HOSPITALITY - FOR SALE'
    },
    {
      id: 2,
      title: 'Houston Hotel Complex',
      price: 2500000,
      location: '13611 Rankin Cor W, Houston, TX',
      type: 'Commercial',
      category: 'Buy',
      area: 21655,
      lat: 29.7372, lng: -95.4618, // Houston SW coordinates
      imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=400&q=80',
      description: 'HOSPITALITY - FOR SALE'
    },
    {
      id: 3,
      title: 'Southwest Hotel',
      price: 6500000,
      location: '11230 Southwest Fwy, Houston, TX',
      type: 'Commercial',
      category: 'Buy',
      area: 50545,
      lat: 29.7012, lng: -95.4618, // Southwest Houston coordinates
      imageUrl: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=400&q=80',
      description: 'HOSPITALITY - FOR SALE'
    },
    {
      id: 4,
      title: 'Normandy Hotel',
      price: 6000000,
      location: '930 Normandy St, Houston, TX',
      type: 'Commercial',
      category: 'Buy',
      area: 27101,
      lat: 29.7755, lng: -95.3863, // North Houston coordinates
      imageUrl: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=400&q=80',
      description: 'HOSPITALITY - FOR SALE'
    },
    {
      id: 5,
      title: 'Commercial Property',
      price: 2500000,
      location: 'Commercial Property, Houston, TX',
      type: 'Commercial',
      category: 'Buy',
      area: 25000,
      lat: 29.7604, lng: -95.3698, // Downtown Houston coordinates
      imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80',
      description: 'SUBJECT PROPERTY FOR SALE'
    },
    {
      id: 6,
      title: 'Modern Hotel Complex',
      price: 7750000,
      location: 'Modern Hotel Complex, Texas',
      type: 'Commercial',
      category: 'Buy',
      area: 45000,
      lat: 29.8174, lng: -95.4018, // North Texas coordinates
      imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80',
      description: 'HOSPITALITY - FOR SALE'
    }
  ];

  const formatPrice = (price) => {
    if (typeof price === 'number') {
      return `$${(price / 1000000).toFixed(1)}M USD`;
    }
    return price;
  };

  const formatArea = (area) => {
    if (typeof area === 'number') {
      return `${area.toLocaleString()} SF`;
    }
    return area;
  };

  const handlePropertyClick = (propertyId) => {
    navigate(`/property/${propertyId}`);
  };

  const handleResetFilters = () => {
    setFilters({
      forRent: false,
      forSale: true,
      rentRange: 'Not Available (USD)',
      spaceSize: 'Not Available',
      salePrice: '$0 to $0 (USD)',
      sortBy: 'Recommended'
    });
    setPriceRange([0, 100]);
  };

  const getUniqueLocations = () => {
    const locations = properties.map(p => {
      const city = p.location?.split(',').pop()?.trim();
      return city;
    }).filter(Boolean);
    return [...new Set(locations)];
  };

  if (loading) {
    return <div className="loading">Loading properties...</div>;
  }

  return (
    <div className="property-search">
      {/* Sidebar Filters */}
      <div className="filters-sidebar">
        <div className="results-header">
          <h2 className="results-count">{totalResults}</h2>
          <p className="results-label">RESULTS</p>
          <button className="reset-btn" onClick={handleResetFilters}>RESET</button>
        </div>

        {/* Property Type Filters */}
        <div className="filter-section">
          <div className="checkbox-group">
            <label className="checkbox-item">
              <input 
                type="checkbox" 
                checked={filters.forRent}
                onChange={(e) => setFilters({...filters, forRent: e.target.checked})}
              />
              <span className="checkmark rent"></span>
              For Rent
            </label>
            <label className="checkbox-item">
              <input 
                type="checkbox" 
                checked={filters.forSale}
                onChange={(e) => setFilters({...filters, forSale: e.target.checked})}
              />
              <span className="checkmark sale"></span>
              For Sale
            </label>
          </div>
        </div>

        {/* Rent Range */}
        <div className="filter-section">
          <h3>RENT RANGE</h3>
          <select 
            value={filters.rentRange}
            onChange={(e) => setFilters({...filters, rentRange: e.target.value})}
          >
            <option>Not Available (USD)</option>
            <option>$0 - $10</option>
            <option>$10 - $25</option>
            <option>$25 - $50</option>
            <option>$50+</option>
          </select>
          <p className="filter-label">$/SF/Year</p>
        </div>

        {/* Space Size */}
        <div className="filter-section">
          <h3>SPACE SIZE</h3>
          <select
            value={filters.spaceSize}
            onChange={(e) => setFilters({...filters, spaceSize: e.target.value})}
          >
            <option>Not Available</option>
            <option>Under 1,000 SF</option>
            <option>1,000 - 5,000 SF</option>
            <option>5,000 - 10,000 SF</option>
            <option>10,000+ SF</option>
          </select>
          <p className="filter-label">Square Feet</p>
        </div>

        {/* Sale Price */}
        <div className="filter-section">
          <h3>SALE PRICE</h3>
          <select
            value={filters.salePrice}
            onChange={(e) => setFilters({...filters, salePrice: e.target.value})}
          >
            <option>$0 to $0 (USD)</option>
            <option>Under $1M</option>
            <option>$1M - $5M</option>
            <option>$5M - $10M</option>
            <option>$10M+</option>
          </select>
          
          {/* Price Range Slider */}
          <div className="price-slider">
            <div className="slider-container">
              <input
                type="range"
                min="0"
                max="100"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                className="slider"
              />
              <input
                type="range"
                min="0"
                max="100"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="slider"
              />
            </div>
          </div>
          <p className="filter-label">Total $</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Search Bar */}
        <div className="search-section">
          <div className="search-bar">
            <div className="search-input-container">
              <input
                type="text"
                placeholder="Search by location, property type, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <button 
                className="search-button"
                onClick={() => setSearchQuery('')}
                style={{ display: searchQuery ? 'block' : 'none' }}
              >
                ✕
              </button>
            </div>
            <div className="search-icon">🔍</div>
          </div>
        </div>

        {/* Sort Controls */}
        <div className="sort-controls">
          <label>SORT BY:</label>
          <select
            value={filters.sortBy}
            onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
          >
            <option>Recommended</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Square Feet</option>
            <option>Recently Added</option>
          </select>
        </div>

        {/* Property Grid */}
        <div className="property-grid">
          {properties.map(property => (
            <div 
              key={property.id} 
              className="property-card"
              onClick={() => handlePropertyClick(property.id)}
              style={{ cursor: 'pointer' }}
            >
              <div className="property-image">
                <img src={property.imageUrl || property.image} alt={property.description || property.type} />
                <div className="property-price">{formatPrice(property.price)}</div>
                <div className="property-type">{property.description || `${property.type} - FOR ${property.category.toUpperCase()}`}</div>
              </div>
              <div className="property-details">
                <h3 className="property-address">{property.location || property.address}</h3>
                <div className="property-info">
                  <span className="property-sqft">{formatArea(property.area) || property.sqft}</span>
                  <span className="separator">|</span>
                  <span className="property-cap-rate">Request Cap Rate</span>
                </div>
              </div>
            </div>
          ))}
          {properties.length === 0 && !loading && (
            <div className="no-results">
              <h3>No properties found</h3>
              <p>Try adjusting your filters to see more results.</p>
            </div>
          )}
        </div>
      </div>

      {/* Map */}
      <div className="map-container">
        <Map 
          properties={properties.map(property => ({
            ...property,
            address: property.location
          }))}
          center={[29.7604, -95.3698]} // Houston, TX
          zoom={11}
          height="100%"
          onPropertyClick={(property) => handlePropertyClick(property.id)}
          className="property-search-map"
        />
      </div>
    </div>
  );
}
