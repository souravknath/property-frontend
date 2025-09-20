import React from 'react';
import LocationSearch from '../components/LocationSearch';
import './SearchDemo.css';

export default function SearchDemo() {
  return (
    <div className="search-demo-page">
      <div className="demo-container">
        <h1>Location Search Component Demo</h1>
        <p>This is the location search component based on your design requirements.</p>
        
        <div className="demo-section">
          <h2>Location Search</h2>
          <LocationSearch />
        </div>
        
        <div className="features-section">
          <h3>Features:</h3>
          <ul>
            <li>✓ Click to select a location</li>
            <li>✓ Search and filter locations</li>
            <li>✓ Remove selected location</li>
            <li>✓ Dropdown with suggestions</li>
            <li>✓ Responsive design</li>
            <li>✓ Keyboard accessible</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
