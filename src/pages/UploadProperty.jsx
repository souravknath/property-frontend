import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AddressAutocomplete from '../components/AddressAutocomplete';
import './UploadProperty.css';

export default function UploadProperty() {
  const [userProfile, setUserProfile] = useState({
    // User Preferences (Amazon/Netflix style)
    preferredLocations: [],
    budgetRange: { min: '', max: '' },
    investmentExperience: '',
    propertyInterests: [],
    notifications: {
      email: true,
      sms: false,
      push: true
    },
    // User Profile Info
    firstName: '',
    lastName: '',
    phone: '',
    company: '',
    profession: '',
    bio: ''
  });

  const [formData, setFormData] = useState({
    // Basic Property Info
    title: '',
    description: '',
    price: '',
    location: '',
    type: '',
    category: '',
    
    // Property Details
    bedrooms: '',
    bathrooms: '',
    area: '',
    yearBuilt: '',
    parking: '',
    flooring: '',
    heating: '',
    cooling: '',
    
    // Property Features
    amenities: [],
    features: [],
    nearbyFacilities: [],
    
    // Media & Documents
    images: [],
    videos: [],
    documents: [],
    virtualTour: '',
    
    // Financial Details
    maintenanceFee: '',
    propertyTax: '',
    hoa: '',
    utilities: '',
    
    // Contact & Availability
    contactPreference: 'email',
    availability: '',
    showingInstructions: '',
    
    // Tags for personalization
    tags: [],
    targetAudience: []
  });
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [propertyTypes, setPropertyTypes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [coordinates, setCoordinates] = useState({ lat: null, lng: null });
  const navigate = useNavigate();

  // Load user profile and master data on component mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError('Please login to upload properties');
      return;
    }

    // Load user profile
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const user = JSON.parse(userData);
        setUserProfile(prev => ({
          ...prev,
          firstName: user.name?.split(' ')[0] || '',
          lastName: user.name?.split(' ').slice(1).join(' ') || ''
        }));
      } catch (err) {
        console.error('Error parsing user data:', err);
      }
    }

    // Load property types and categories
    const loadMasterData = async () => {
      try {
        const [typesRes, categoriesRes] = await Promise.all([
          fetch('http://localhost:5000/api/master-data/types'),
          fetch('http://localhost:5000/api/master-data/categories')
        ]);

        if (typesRes.ok) {
          const typesData = await typesRes.json();
          setPropertyTypes(typesData.data || []);
        }

        if (categoriesRes.ok) {
          const categoriesData = await categoriesRes.json();
          setCategories(categoriesData.data || []);
        }
      } catch (err) {
        console.error('Error loading master data:', err);
        // Fallback to hardcoded values
        setPropertyTypes([
          { name: 'Flat' }, { name: 'House' }, { name: 'Plot' }, 
          { name: 'Commercial' }, { name: 'Villa' }, { name: 'Penthouse' }, 
          { name: 'Studio' }, { name: 'Duplex' }
        ]);
        setCategories([
          { name: 'Buy' }, { name: 'Rent' }, { name: 'Commercial' }, 
          { name: 'PG/Hostel' }, { name: 'New Project' }
        ]);
      }
    };

    loadMasterData();
  }, []);

  const experienceLevels = ['First-time investor', 'Beginner (1-2 properties)', 'Intermediate (3-10 properties)', 'Experienced (10+ properties)', 'Professional investor'];
  const propertyInterests = ['Residential', 'Commercial', 'Industrial', 'Hospitality', 'Retail', 'Office', 'Mixed-use', 'Land development'];
  const amenitiesList = ['Swimming Pool', 'Gym', 'Garden', 'Parking', 'Security', 'Elevator', 'Balcony', 'Furnished', 'Pet-friendly', 'Laundry'];
  const featuresList = ['Fireplace', 'Walk-in Closet', 'Hardwood Floors', 'Granite Counters', 'Stainless Appliances', 'Central Air', 'Basement', 'Attic'];
  const facilitiesList = ['School', 'Hospital', 'Shopping Mall', 'Public Transport', 'Restaurant', 'Gym', 'Park', 'Bank', 'Gas Station'];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        [name]: checked ? [...(prev[name] || []), value] : (prev[name] || []).filter(item => item !== value)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleProfileChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setUserProfile(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: type === 'checkbox' ? checked : value
        }
      }));
    } else if (type === 'checkbox') {
      setUserProfile(prev => ({
        ...prev,
        [name]: checked ? [...(prev[name] || []), value] : (prev[name] || []).filter(item => item !== value)
      }));
    } else {
      setUserProfile(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    // In a real app, you'd upload to a cloud service
    const imageUrls = files.map(file => URL.createObjectURL(file));
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...imageUrls]
    }));
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const nextStep = () => {
    // Removed step navigation
  };

  const prevStep = () => {
    // Removed step navigation
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const token = localStorage.getItem('token');
    if (!token) {
      setError('Please login to upload properties');
      setLoading(false);
      return;
    }

    // Validate required fields
    if (!formData.title || !formData.price || !formData.location || !formData.type || !formData.category) {
      setError('Please fill in all required fields: Title, Price, Location, Type, and Category');
      setLoading(false);
      return;
    }

    try {
      // Prepare data that matches backend API
      const propertyData = {
        title: formData.title,
        description: formData.description,
        price: parseFloat(formData.price),
        location: formData.location,
        type: formData.type,
        category: formData.category,
        bedrooms: formData.bedrooms ? parseInt(formData.bedrooms) : null,
        bathrooms: formData.bathrooms ? parseInt(formData.bathrooms) : null,
        area: formData.area ? parseFloat(formData.area) : null,
        imageUrl: formData.images[0] || '' // Use first image as main image
      };

      const res = await fetch('http://localhost:5000/api/properties', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(propertyData)
      });

      const data = await res.json();

      if (res.ok) {
        alert('Property uploaded successfully!');
        // Reset form
        setFormData({
          title: '',
          description: '',
          price: '',
          location: '',
          type: '',
          category: '',
          bedrooms: '',
          bathrooms: '',
          area: '',
          yearBuilt: '',
          parking: '',
          flooring: '',
          heating: '',
          cooling: '',
          amenities: [],
          features: [],
          nearbyFacilities: [],
          images: [],
          videos: [],
          documents: [],
          virtualTour: '',
          maintenanceFee: '',
          propertyTax: '',
          hoa: '',
          utilities: '',
          contactPreference: 'email',
          availability: '',
          showingInstructions: '',
          tags: [],
          targetAudience: []
        });
        navigate('/property-search');
      } else {
        setError(data.message || data.errors?.[0]?.msg || 'Failed to upload property');
      }
    } catch (err) {
      console.error('Upload error:', err);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Render different steps
  const renderStepContent = () => {
    return (
      <div className="all-sections-content">
        {/* Section 1: Basic Property Information */}
        <div className="section-content">
          <h3>📋 Basic Property Information</h3>
          <div className="form-grid">
            <div className="form-group full-width">
              <label>Property Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder="e.g., Luxury Hotel Complex - Prime Houston Location"
              />
            </div>

            <div className="form-group full-width">
              <label>Property Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                placeholder="Describe your property in detail..."
              />
            </div>

            <div className="form-group">
              <label>Property Type *</label>
              <select name="type" value={formData.type} onChange={handleChange} required>
                <option value="">Select Property Type</option>
                {propertyTypes.map(type => (
                  <option key={type.name} value={type.name}>{type.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Category *</label>
              <select name="category" value={formData.category} onChange={handleChange} required>
                <option value="">Select Category</option>
                {categories.map(category => (
                  <option key={category.name} value={category.name}>{category.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Price ($) *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                placeholder="5000000"
              />
            </div>

            <div className="form-group full-width">
              <label>Location *</label>
              <AddressAutocomplete
                value={formData.location}
                onChange={handleChange}
                placeholder="Start typing an address in Texas..."
                required
                onCoordinatesChange={(coords) => {
                  setCoordinates({ lat: coords.lat, lng: coords.lng });
                  console.log('Selected coordinates:', coords);
                }}
              />
              <small className="help-text">
                🔍 Type at least 3 characters to search for Texas addresses
              </small>
            </div>
          </div>
        </div>

        {/* Section 2: Property Details */}
        <div className="section-content">
          <h3>🏠 Property Details</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Bedrooms</label>
              <input
                type="number"
                name="bedrooms"
                value={formData.bedrooms}
                onChange={handleChange}
                placeholder="3"
                min="0"
              />
            </div>

            <div className="form-group">
              <label>Bathrooms</label>
              <input
                type="number"
                name="bathrooms"
                value={formData.bathrooms}
                onChange={handleChange}
                placeholder="2"
                min="0"
              />
            </div>

            <div className="form-group">
              <label>Area (sq ft)</label>
              <input
                type="number"
                name="area"
                value={formData.area}
                onChange={handleChange}
                placeholder="1200"
                min="0"
              />
            </div>

            <div className="form-group">
              <label>Year Built</label>
              <input
                type="number"
                name="yearBuilt"
                value={formData.yearBuilt}
                onChange={handleChange}
                placeholder="2020"
                min="1900"
                max="2025"
              />
            </div>

            <div className="form-group">
              <label>Parking Spaces</label>
              <input
                type="number"
                name="parking"
                value={formData.parking}
                onChange={handleChange}
                placeholder="2"
                min="0"
              />
            </div>

            <div className="form-group">
              <label>Flooring Type</label>
              <select name="flooring" value={formData.flooring} onChange={handleChange}>
                <option value="">Select Flooring</option>
                <option value="Marble">Marble</option>
                <option value="Hardwood">Hardwood</option>
                <option value="Tile">Tile</option>
                <option value="Carpet">Carpet</option>
                <option value="Laminate">Laminate</option>
              </select>
            </div>

            <div className="form-group">
              <label>Heating</label>
              <select name="heating" value={formData.heating} onChange={handleChange}>
                <option value="">Select Heating</option>
                <option value="Central">Central Heating</option>
                <option value="Individual">Individual Units</option>
                <option value="None">No Heating</option>
              </select>
            </div>

            <div className="form-group">
              <label>Cooling</label>
              <select name="cooling" value={formData.cooling} onChange={handleChange}>
                <option value="">Select Cooling</option>
                <option value="Central AC">Central AC</option>
                <option value="Window AC">Window AC</option>
                <option value="Split AC">Split AC</option>
                <option value="None">No AC</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 3: Features & Amenities */}
        <div className="section-content">
          <h3>✨ Features & Amenities</h3>
          
          <div className="feature-section">
            <h4>Property Amenities</h4>
            <div className="checkbox-grid horizontal-layout">
              {amenitiesList.map(amenity => (
                <label key={amenity} className="checkbox-item">
                  <input
                    type="checkbox"
                    name="amenities"
                    value={amenity}
                    checked={formData.amenities.includes(amenity)}
                    onChange={handleChange}
                  />
                  <span className="checkmark"></span>
                  {amenity}
                </label>
              ))}
            </div>
          </div>

          <div className="feature-section">
            <h4>Special Features</h4>
            <div className="checkbox-grid horizontal-layout">
              {featuresList.map(feature => (
                <label key={feature} className="checkbox-item">
                  <input
                    type="checkbox"
                    name="features"
                    value={feature}
                    checked={formData.features.includes(feature)}
                    onChange={handleChange}
                  />
                  <span className="checkmark"></span>
                  {feature}
                </label>
              ))}
            </div>
          </div>

          <div className="feature-section">
            <h4>Nearby Facilities</h4>
            <div className="checkbox-grid horizontal-layout">
              {facilitiesList.map(facility => (
                <label key={facility} className="checkbox-item">
                  <input
                    type="checkbox"
                    name="nearbyFacilities"
                    value={facility}
                    checked={formData.nearbyFacilities.includes(facility)}
                    onChange={handleChange}
                  />
                  <span className="checkmark"></span>
                  {facility}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Section 4: Media & Financial Details */}
        <div className="section-content">
          <h3>📸 Media & Financial Details</h3>
          
          <div className="media-section">
            <h4>Property Images</h4>
            <div className="image-upload">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                id="image-upload"
                className="file-input"
              />
              <label htmlFor="image-upload" className="upload-button">
                📤 Upload Images
              </label>
              
              <div className="image-preview">
                {formData.images.map((image, index) => (
                  <div key={index} className="image-item">
                    <img src={image} alt={`Property ${index + 1}`} />
                    <button type="button" onClick={() => removeImage(index)} className="remove-btn">✕</button>
                  </div>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Virtual Tour URL</label>
              <input
                type="url"
                name="virtualTour"
                value={formData.virtualTour}
                onChange={handleChange}
                placeholder="https://example.com/virtual-tour"
              />
            </div>
          </div>

          <div className="financial-section">
            <h4>Financial Information</h4>
            <div className="form-grid">
              <div className="form-group">
                <label>Maintenance Fee ($/month)</label>
                <input
                  type="number"
                  name="maintenanceFee"
                  value={formData.maintenanceFee}
                  onChange={handleChange}
                  placeholder="500"
                />
              </div>

              <div className="form-group">
                <label>Property Tax ($/year)</label>
                <input
                  type="number"
                  name="propertyTax"
                  value={formData.propertyTax}
                  onChange={handleChange}
                  placeholder="25000"
                />
              </div>

              <div className="form-group">
                <label>HOA Fees ($/month)</label>
                <input
                  type="number"
                  name="hoa"
                  value={formData.hoa}
                  onChange={handleChange}
                  placeholder="200"
                />
              </div>

              <div className="form-group">
                <label>Utilities ($/month)</label>
                <input
                  type="number"
                  name="utilities"
                  value={formData.utilities}
                  onChange={handleChange}
                  placeholder="300"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 5: Personalization & Preferences */}
        <div className="section-content personalization-full-width">
          <h3>👤 Personalization & Preferences</h3>
          <p className="personalization-intro">
            Help us provide better property recommendations by sharing your preferences (similar to Amazon & Netflix)
          </p>
          
          <div className="personalization-section">
            <h4>Your Profile</h4>
            <div className="form-grid">
              <div className="form-group">
                <label>First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={userProfile.firstName}
                  onChange={handleProfileChange}
                  placeholder="John"
                />
              </div>

              <div className="form-group">
                <label>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={userProfile.lastName}
                  onChange={handleProfileChange}
                  placeholder="Doe"
                />
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={userProfile.phone}
                  onChange={handleProfileChange}
                  placeholder="(832) 607-1579"
                />
              </div>

              <div className="form-group">
                <label>Company</label>
                <input
                  type="text"
                  name="company"
                  value={userProfile.company}
                  onChange={handleProfileChange}
                  placeholder="ABC Realty"
                />
              </div>

              <div className="form-group">
                <label>Investment Experience</label>
                <select
                  name="investmentExperience"
                  value={userProfile.investmentExperience}
                  onChange={handleProfileChange}
                >
                  <option value="">Select Experience</option>
                  {experienceLevels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Budget Range ($)</label>
                <div className="budget-range">
                  <input
                    type="number"
                    name="budgetRange.min"
                    value={userProfile.budgetRange.min}
                    onChange={handleProfileChange}
                    placeholder="Min"
                  />
                  <span>to</span>
                  <input
                    type="number"
                    name="budgetRange.max"
                    value={userProfile.budgetRange.max}
                    onChange={handleProfileChange}
                    placeholder="Max"
                  />
                </div>
              </div>
            </div>

            <div className="form-group full-width">
              <label>Bio / About You</label>
              <textarea
                name="bio"
                value={userProfile.bio}
                onChange={handleProfileChange}
                rows="3"
                placeholder="Tell us about yourself and your property interests..."
              />
            </div>
          </div>

          <div className="preferences-section">
            <h4>Property Interests</h4>
            <div className="checkbox-grid horizontal-layout">
              {propertyInterests.map(interest => (
                <label key={interest} className="checkbox-item">
                  <input
                    type="checkbox"
                    name="propertyInterests"
                    value={interest}
                    checked={userProfile.propertyInterests.includes(interest)}
                    onChange={handleProfileChange}
                  />
                  <span className="checkmark"></span>
                  {interest}
                </label>
              ))}
            </div>
          </div>

          <div className="notifications-section">
            <h4>Notification Preferences</h4>
            <div className="notification-grid horizontal-layout">
              <label className="checkbox-item">
                <input
                  type="checkbox"
                  name="notifications.email"
                  checked={userProfile.notifications.email}
                  onChange={handleProfileChange}
                />
                <span className="checkmark"></span>
                Email Notifications
              </label>
              <label className="checkbox-item">
                <input
                  type="checkbox"
                  name="notifications.sms"
                  checked={userProfile.notifications.sms}
                  onChange={handleProfileChange}
                />
                <span className="checkmark"></span>
                SMS Notifications
              </label>
              <label className="checkbox-item">
                <input
                  type="checkbox"
                  name="notifications.push"
                  checked={userProfile.notifications.push}
                  onChange={handleProfileChange}
                />
                <span className="checkmark"></span>
                Push Notifications
              </label>
            </div>
          </div>

          <div className="contact-section">
            <h4>Contact & Availability</h4>
            <div className="form-grid">
              <div className="form-group">
                <label>Preferred Contact Method</label>
                <select
                  name="contactPreference"
                  value={formData.contactPreference}
                  onChange={handleChange}
                >
                  <option value="email">Email</option>
                  <option value="phone">Phone</option>
                  <option value="whatsapp">WhatsApp</option>
                </select>
              </div>

              <div className="form-group">
                <label>Availability</label>
                <input
                  type="text"
                  name="availability"
                  value={formData.availability}
                  onChange={handleChange}
                  placeholder="Mon-Fri 9AM-6PM"
                />
              </div>
            </div>

            <div className="form-group full-width">
              <label>Showing Instructions</label>
              <textarea
                name="showingInstructions"
                value={formData.showingInstructions}
                onChange={handleChange}
                rows="3"
                placeholder="Special instructions for property viewings..."
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="upload-property-page">
      <div className="upload-container">
        <div className="upload-header">
          <h1>🏠 Upload Property - Complete Form</h1>
          <p className="header-subtitle">Fill out all sections to list your property</p>
        </div>

        {!localStorage.getItem('token') ? (
          <div className="auth-required">
            <h2>Authentication Required</h2>
            <p>You need to be logged in to upload properties.</p>
            <button 
              onClick={() => navigate('/login')} 
              className="login-btn"
            >
              Go to Login
            </button>
          </div>
        ) : (
          <form className="upload-form" onSubmit={handleSubmit}>
            {renderStepContent()}

            <div className="form-navigation">
              <button type="submit" disabled={loading} className="submit-btn">
                {loading ? 'Uploading...' : '🚀 Upload Property'}
              </button>
            </div>

            {error && (
              <div className="error">
                {error}
                {error.includes('login') && (
                  <button 
                    onClick={() => navigate('/login')} 
                    className="error-login-btn"
                  >
                    Go to Login
                  </button>
                )}
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
