import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './PropertyDetails.css';
import Map from '../components/Map';
import '../components/Map.css';

export default function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showMap, setShowMap] = useState(true); // Show map by default
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: 'Information about the property'
  });

  // Fetch property from backend
  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await fetch(`http://localhost:5000/api/properties/${id}`);
        
        if (response.ok) {
          const data = await response.json();
          setProperty(data);
          setFormData(prev => ({
            ...prev,
            message: `Information about the ${data.type} property at ${data.location}`
          }));
        } else if (response.status === 404) {
          setError('Property not found');
        } else {
          setError('Failed to load property details');
        }
      } catch (err) {
        console.error('Failed to fetch property:', err);
        setError('Failed to connect to server. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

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

  const getImages = () => {
    if (property?.imageUrl) {
      return [property.imageUrl];
    }
    // Default images for demo
    return [
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80'
    ];
  };

  const handlePrevImage = () => {
    const images = getImages();
    setCurrentImageIndex((prev) => 
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    const images = getImages();
    setCurrentImageIndex((prev) => 
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Request submitted successfully!');
  };

  const scrollToMap = () => {
    const mapSection = document.querySelector('.map-section');
    if (mapSection) {
      mapSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getDirections = () => {
    // Use default Texas coordinates if specific coordinates aren't available
    const lat = property?.lat || 29.7604; // Houston, TX default
    const lng = property?.lng || -95.3698;
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(url, '_blank');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading">Loading property details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error">
          <h2>⚠️ {error}</h2>
          <p>Property ID: {id}</p>
          <button onClick={() => navigate('/')} className="back-btn">
            ← Back to Properties
          </button>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="error-container">
        <div className="error">
          <h2>Property not found</h2>
          <p>Property with ID {id} does not exist.</p>
          <button onClick={() => navigate('/')} className="back-btn">
            ← Back to Properties
          </button>
        </div>
      </div>
    );
  }

  const images = getImages();

  return (
    <div className="property-details">
      {/* Header */}
      <div className="property-header">
        <div className="property-title-section">
          <h1 className="property-title">{property.title || `${property.type} Property in ${property.location}`}</h1>
          <div className="property-location">
            {property.location} |
          </div>
        </div>
        <div className="property-price">
          {formatPrice(property.price)}
        </div>
      </div>

      {/* Image Gallery */}
      <div className="image-gallery">
        <div className="main-image-container">
          <img 
            src={images[currentImageIndex]} 
            alt={property.title}
            className="main-image"
          />
          <button className="nav-btn prev-btn" onClick={handlePrevImage}>
            &#8249;
          </button>
          <button className="nav-btn next-btn" onClick={handleNextImage}>
            &#8250;
          </button>
          <div className="image-counter">
            {currentImageIndex + 1}/{images.length}
          </div>
        </div>
      </div>

      <div className="content-wrapper">
        {/* Left Content */}
        <div className="left-content">
          {/* Action Buttons */}
          <div className="action-buttons">
            <button className="action-btn" onClick={scrollToMap}>
              <span className="btn-icon">📍</span>
              VIEW MAP
            </button>
            <button className="action-btn" onClick={getDirections}>
              <span className="btn-icon">🧭</span>
              GET DIRECTIONS
            </button>
          </div>

          {/* Overview */}
          <section className="section">
            <h2 className="section-title">OVERVIEW</h2>
            <p className="overview-text">{property.description || "Beautiful property available for sale."}</p>
          </section>

          {/* For Sale Details */}
          <section className="section">
            <h2 className="section-title">PROPERTY DETAILS</h2>
            <div className="details-grid">
              <div className="detail-row">
                <div className="detail-item">
                  <span className="detail-label">PRICE</span>
                  <span className="detail-value">{formatPrice(property.price)}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">TYPE</span>
                  <span className="detail-value">{property.type}</span>
                </div>
              </div>
              <div className="detail-row">
                <div className="detail-item">
                  <span className="detail-label">CATEGORY</span>
                  <span className="detail-value">{property.category}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">AREA</span>
                  <span className="detail-value">{formatArea(property.area)}</span>
                </div>
              </div>
              {property.bedrooms && (
                <div className="detail-row">
                  <div className="detail-item">
                    <span className="detail-label">BEDROOMS</span>
                    <span className="detail-value">{property.bedrooms}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">BATHROOMS</span>
                    <span className="detail-value">{property.bathrooms || '-'}</span>
                  </div>
                </div>
              )}
              <div className="detail-row">
                <div className="detail-item">
                  <span className="detail-label">LISTED BY</span>
                  <span className="detail-value">{property.user?.name || 'Agent'}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">LISTED ON</span>
                  <span className="detail-value">{new Date(property.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </section>

          {/* Location Map Section */}
          <section className="section">
            <h2 className="section-title">LOCATION</h2>
            <div className="map-section">
              <Map 
                properties={[{
                  ...property,
                  address: property.location,
                  lat: property.lat || 29.7604, // Default to Houston, TX
                  lng: property.lng || -95.3698
                }]}
                center={[property.lat || 29.7604, property.lng || -95.3698]}
                zoom={15}
                height="300px"
                className="property-details-map"
              />
            </div>
          </section>
        </div>

        {/* Right Sidebar */}
        <div className="right-sidebar">
          <div className="agent-card">
            <div className="agent-info">
              <h3 className="agent-name">{property.user?.name || 'Amit Mehta'}</h3>
              <p className="agent-company">Amit Mehta Inc.</p>
              <a href="#" className="more-info-link">More Info &gt;</a>
            </div>
            
            <div className="agent-phone">
              <span className="phone-icon">📞</span>
              <span className="phone-number">832-607-1579</span>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleInputChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="E-mail"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
              <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleInputChange}
                rows="4"
              ></textarea>
              <button type="submit" className="request-info-btn">
                REQUEST INFO
              </button>
              <p className="terms-text">
                By clicking the button, you agree to Showcase's <a href="#">Terms of Use</a> and <a href="#">Privacy Policy</a>.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
