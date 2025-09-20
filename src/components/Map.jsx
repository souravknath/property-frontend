import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom blue property marker icon
const propertyIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTYiIGN5PSIxNiIgcj0iMTYiIGZpbGw9IiMyMTk2RjMiLz4KPHN2ZyB4PSI4IiB5PSI4IiB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM4LjEzIDIgNSA1LjEzIDUgOWMwIDUuMjUgNyAxMyA3IDEzcy03LTcuNzUtNy0xM2MwLTMuODcgMy4xMy03IDctN3ptMCAyYy0xLjEgMC0yIC45LTIgMnMuOSAyIDIgMiAyLS45IDItMi0uOS0yLTItMnoiLz4KPC9zdmc+Cjwvc3ZnPg==',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

// Component to handle map bounds updates
function MapBounds({ properties }) {
  const map = useMap();

  useEffect(() => {
    if (properties && properties.length > 0) {
      const bounds = properties.map(property => {
        let lat = property.coordinates?.lat || property.lat;
        let lng = property.coordinates?.lng || property.lng;
        
        // Apply same default coordinate logic as in markers
        if (!lat || !lng) {
          const location = property.location || property.address || '';
          if (location.toLowerCase().includes('houston')) {
            lat = 29.7604 + (Math.random() - 0.5) * 0.3;
            lng = -95.3698 + (Math.random() - 0.5) * 0.3;
          } else if (location.toLowerCase().includes('pasadena')) {
            lat = 29.6911 + (Math.random() - 0.5) * 0.1;
            lng = -95.2091 + (Math.random() - 0.5) * 0.1;
          } else if (location.toLowerCase().includes('texas') || location.toLowerCase().includes('tx')) {
            lat = 29.7604 + (Math.random() - 0.5) * 0.5;
            lng = -95.3698 + (Math.random() - 0.5) * 0.5;
          } else {
            lat = 29.7604;
            lng = -95.3698;
          }
        }
        
        return [lat, lng];
      }).filter(coord => coord[0] && coord[1]);

      if (bounds.length > 0) {
        map.fitBounds(bounds, { padding: [20, 20] });
      }
    }
  }, [properties, map]);

  return null;
}

const Map = ({ 
  properties = [], 
  center = [29.7604, -95.3698], // Houston, TX default
  zoom = 10,
  height = '400px',
  onPropertyClick = null,
  className = ''
}) => {
  const mapRef = useRef();

  const handleMarkerClick = (property) => {
    if (onPropertyClick) {
      onPropertyClick(property);
    }
  };

  const formatPrice = (price) => {
    if (typeof price === 'number') {
      return `$${(price / 1000000).toFixed(1)}M`;
    }
    return price;
  };

  return (
    <div className={`map-wrapper ${className}`} style={{ height, width: '100%' }}>
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {properties.map((property, index) => {
          // Try to get coordinates from various property fields
          let lat = property.coordinates?.lat || property.lat;
          let lng = property.coordinates?.lng || property.lng;
          
          // If no coordinates, generate default ones based on location string for Texas properties
          if (!lat || !lng) {
            const location = property.location || property.address || '';
            if (location.toLowerCase().includes('houston')) {
              // Houston area coordinates with some randomization
              lat = 29.7604 + (Math.random() - 0.5) * 0.3;
              lng = -95.3698 + (Math.random() - 0.5) * 0.3;
            } else if (location.toLowerCase().includes('pasadena')) {
              lat = 29.6911 + (Math.random() - 0.5) * 0.1;
              lng = -95.2091 + (Math.random() - 0.5) * 0.1;
            } else if (location.toLowerCase().includes('texas') || location.toLowerCase().includes('tx')) {
              // General Texas area with randomization
              lat = 29.7604 + (Math.random() - 0.5) * 0.5;
              lng = -95.3698 + (Math.random() - 0.5) * 0.5;
            } else {
              // Default to Houston center if no location info
              lat = 29.7604;
              lng = -95.3698;
            }
          }

          return (
            <Marker
              key={property.id || index}
              position={[lat, lng]}
              icon={propertyIcon}
              eventHandlers={{
                click: () => handleMarkerClick(property)
              }}
            >
              <Popup>
                <div style={{ minWidth: '200px' }}>
                  <h4 style={{ margin: '0 0 8px 0', fontSize: '14px' }}>
                    {property.title || property.address}
                  </h4>
                  <p style={{ margin: '4px 0', fontSize: '12px', color: '#666' }}>
                    {property.location || property.address}
                  </p>
                  <div style={{ margin: '8px 0' }}>
                    <strong style={{ color: '#2196F3', fontSize: '16px' }}>
                      {formatPrice(property.price)}
                    </strong>
                  </div>
                  {property.area && (
                    <p style={{ margin: '4px 0', fontSize: '12px' }}>
                      {property.area.toLocaleString()} sq ft
                    </p>
                  )}
                  {property.type && (
                    <p style={{ margin: '4px 0', fontSize: '12px' }}>
                      Type: {property.type}
                    </p>
                  )}
                  <button
                    style={{
                      background: '#2196F3',
                      color: 'white',
                      border: 'none',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '12px',
                      marginTop: '8px'
                    }}
                    onClick={() => handleMarkerClick(property)}
                  >
                    View Details
                  </button>
                </div>
              </Popup>
            </Marker>
          );
        })}
        
        <MapBounds properties={properties} />
      </MapContainer>
    </div>
  );
};

export default Map;