import React, { useState } from 'react';
import './AgentShowcase.css';

const propertyListings = [
  {
    id: 1,
    location: "Pasadena, TX",
    type: "Hospitality",
    address: "2601 Spencer Hwy",
    price: "$4,500,000 USD",
    category: "HOSPITALITY - FOR SALE",
    sqft: "36,580 SF",
    capRate: "Request Cap Rate"
  },
  {
    id: 2,
    location: "Houston, TX",
    type: "Hospitality",
    address: "13611 Rankin Cor W",
    price: "$2,500,000 USD",
    category: "HOSPITALITY - FOR SALE",
    sqft: "21,655 SF",
    capRate: "Request Cap Rate"
  },
  {
    id: 3,
    location: "Houston, TX",
    type: "Hospitality",
    address: "11230 Southwest Fwy",
    price: "$6,500,000 USD",
    category: "HOSPITALITY - FOR SALE",
    sqft: "50,545 SF",
    capRate: "Request Cap Rate"
  },
  {
    id: 4,
    location: "Houston, TX",
    type: "Hospitality",
    address: "930 Normandy St",
    price: "$6,000,000 USD",
    category: "HOSPITALITY - FOR SALE",
    sqft: "27,101 SF",
    capRate: "Request Cap Rate"
  },
  {
    id: 5,
    location: "Houston, TX",
    type: "Commercial",
    address: "8405 Hempstead Rd",
    price: "$2,500,000 USD",
    category: "COMMERCIAL LAND - FOR SALE",
    sqft: "53,579 SF",
    capRate: null
  },
  {
    id: 6,
    location: "Friendswood, TX",
    type: "Service Station",
    address: "4321 Friendswood Link Rd",
    price: "$7,750,000 USD",
    category: "SERVICE STATION - FOR SALE",
    sqft: "14,000 SF",
    capRate: "Request Cap Rate"
  }
];

export default function AgentShowcase() {
  const [sortBy, setSortBy] = useState('Recommended');
  const [rentRange, setRentRange] = useState('Not Available');
  const [spaceSize, setSpaceSize] = useState('Not Available');
  const [salePrice, setSalePrice] = useState('$2.5M to $7.8M');
  const [capRate, setCapRate] = useState('Not Available');

  return (
    <div className="agent-showcase">
      {/* Header */}
      <div className="showcase-header">
        <div className="agent-info">
          <div className="agent-profile">
            <div className="agent-photo">
              <div className="no-photo">NO PHOTO</div>
            </div>
            <div className="agent-details">
              <h1 className="agent-name">AMIT MEHTA</h1>
              <p className="agent-title">Real Estate Consultant</p>
              <p className="agent-company">Owner<br />Amit Mehta Inc<br />Houston, TX</p>
              <p className="agent-phone">(832) 607-1579</p>
              <button className="request-info-btn">REQUEST INFO</button>
            </div>
          </div>
          
          <div className="agent-about">
            <h3>ABOUT</h3>
            <p>
              Amit Mehta is an independent Broker in the Texas area for more than ten years
              and has helped clients in their pursuit to purchase and sell hospitality
              properties, C Store, QSR, retail restaurant properties, land properties, and land
              development projects. A majority of his history is specializing in commercial real
              estate transactions.
            </p>
            
            <div className="agent-specialties">
              <div className="specialty-item">
                <strong>Specialties:</strong> Investment Sales Broker
              </div>
              <div className="specialty-item">
                <strong>Languages:</strong> Gujarati, Hindi
              </div>
              <div className="specialty-item">
                <strong>Markets:</strong> Dallas/Ft Worth, Houston, San Antonio, Beaumont/Port Arthur, Killeen/Temple/Fort Hood
              </div>
              <div className="specialty-item">
                <strong>Property Types:</strong> Hospitality, Industrial, Land, Office, Retail, SportsAndEntertainment, Specialty, Multifamily, Healthcare
              </div>
              <div className="specialty-item">
                <strong>Education:</strong> BE Electronics From University Of Mumbai India.
              </div>
              <div className="specialty-item">
                <strong>Organizations:</strong> NAR - National Association of Realtors
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search Options */}
      <div className="search-options">
        <button className="search-btn primary">SEARCH FOR RENT</button>
        <button className="search-btn primary">SEARCH FOR SALE</button>
        <button className="search-btn secondary">ADD A LISTING</button>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-row">
          <div className="filter-group">
            <label>For Rent/For Sale</label>
            <div className="filter-controls">
              <label>RENT RANGE</label>
              <select value={rentRange} onChange={(e) => setRentRange(e.target.value)}>
                <option>Not Available (USD)</option>
                <option>$0 - $10</option>
                <option>$10 - $25</option>
                <option>$25 - $50</option>
              </select>
              <span>$/SF/Year</span>
            </div>
          </div>

          <div className="filter-group">
            <label>SPACE SIZE</label>
            <select value={spaceSize} onChange={(e) => setSpaceSize(e.target.value)}>
              <option>Not Available</option>
              <option>1K - 5K SF</option>
              <option>5K - 10K SF</option>
              <option>10K+ SF</option>
            </select>
            <span>Square Feet</span>
          </div>
        </div>

        <div className="filter-row">
          <div className="filter-group">
            <label>SALE PRICE</label>
            <select value={salePrice} onChange={(e) => setSalePrice(e.target.value)}>
              <option>$2.5M to $7.8M (USD)</option>
              <option>Under $1M</option>
              <option>$1M - $2.5M</option>
              <option>$7.8M+</option>
            </select>
            <span>Total $</span>
          </div>

          <div className="filter-group">
            <label>SPACE SIZE</label>
            <select>
              <option>10.8K to 149.9K SF</option>
              <option>Under 10K SF</option>
              <option>150K+ SF</option>
            </select>
            <span>Square Feet</span>
          </div>
        </div>

        <div className="filter-row">
          <div className="filter-group">
            <label>CAP RATE</label>
            <select value={capRate} onChange={(e) => setCapRate(e.target.value)}>
              <option>Not Available</option>
              <option>4% - 6%</option>
              <option>6% - 8%</option>
              <option>8%+</option>
            </select>
          </div>

          <div className="sort-group">
            <label>SORT BY:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option>Recommended</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Square Feet</option>
              <option>Recently Added</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="results-header">
        <div className="results-info">
          <span className="results-count">23 RESULTS</span>
          <button className="reset-btn">RESET</button>
        </div>
        <div className="view-options">
          <button className="view-btn">MAP VIEW</button>
        </div>
      </div>

      {/* Property Listings */}
      <div className="property-listings">
        {propertyListings.map(property => (
          <div key={property.id} className="property-card">
            <div className="property-image">
              <div className="placeholder-image">IMAGE</div>
            </div>
            <div className="property-details">
              <div className="property-header">
                <h3 className="property-location">{property.location} {property.type}</h3>
                <span className="property-price">{property.price}</span>
              </div>
              <div className="property-category">{property.category}</div>
              <div className="property-address">{property.address}, {property.location}</div>
              <div className="property-info">
                <span className="property-sqft">{property.sqft}</span>
                {property.capRate && (
                  <>
                    <span className="separator">|</span>
                    <span className="property-cap-rate">{property.capRate}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button className="page-btn active">1</button>
        <button className="page-btn">2</button>
        <button className="page-btn">3</button>
        <button className="page-btn">Next</button>
      </div>

      {/* Footer */}
      <div className="showcase-footer">
        <div className="footer-links">
          <a href="#">800-613-1303</a>
          <a href="#">Sitemap</a>
          <a href="#">Add a Listing</a>
          <a href="#">Terms of Use</a>
          <a href="#">CRE Information</a>
          <a href="#">Privacy Policy</a>
        </div>
        <p className="copyright">Copyright © 1997-2025 CoStar Realty Information, Inc.</p>
      </div>
    </div>
  );
}
