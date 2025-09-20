
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { TabView, TabPanel } from 'primereact/tabview';
import { Rating } from 'primereact/rating';
import { Carousel } from 'primereact/carousel';
import { ProgressSpinner } from 'primereact/progressspinner';
import './Home.css';
import LocationSearch from '../components/LocationSearch';
import { useAnimateOnScroll } from '../hooks/useLazyLoad';

const tabs = [
  { label: 'Buy', color: '#3B82F6', icon: '🏠' },
  { label: 'Rent', color: '#6366F1', icon: '🔑' },
  { label: 'Homes', color: '#10B981', icon: '🏡' },
  { label: 'PG', color: '#F59E0B', icon: '🏢' },
  { label: 'Plot', color: '#8B5CF6', icon: '📍' },
  { label: 'Commercial', color: '#EF4444', icon: '🏬' },
];

const propertyTypes = ['Flat', 'House', 'Plot', 'Commercial', 'Villa'];
const budgets = ['Budget', 'Under 50L', '50L-1Cr', '1Cr-2Cr', '2Cr+'];

const testimonials = [
  { text: "Found my dream home in just 2 weeks!", author: "Priya Sharma", rating: 5 },
  { text: "Excellent service and support throughout.", author: "Raj Patel", rating: 5 },
  { text: "Best property platform in India!", author: "Anjali Singh", rating: 4 },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState('Buy');
  const [type, setType] = useState(propertyTypes[0]);
  const [budget, setBudget] = useState(budgets[0]);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Animation hooks
  const { elementRef: heroRef, isVisible: heroVisible } = useAnimateOnScroll();
  const { elementRef: ctaRef, isVisible: ctaVisible } = useAnimateOnScroll();

  // Dynamic effects and animations
  useEffect(() => {
    // Testimonial carousel
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleTabClick = (tab) => {
    setLoading(true);
    setActiveTab(tab);
    
    // Simulate loading state
    setTimeout(() => {
      setLoading(false);
      if (tab === 'Buy' || tab === 'Rent' || tab === 'Commercial') {
        navigate('/property-search');
      }
    }, 300);
  };

  return (
    <div className="home-page">
      {/* Animated Background */}
      <div className="animated-bg">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>

      <section className="" ref={heroRef}>
        <div className={`hero-content ${heroVisible ? 'animate-in' : ''}`}>
          <div className="stats-banner">
            <div className="stat-item">
              <span className="stat-number">50K+</span>
              <span className="stat-label">Properties</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">1M+</span>
              <span className="stat-label">Happy Customers</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">100+</span>
              <span className="stat-label">Cities</span>
            </div>
          </div>

          <div className="tab-row">
            {tabs.map((tab, index) => (
              <Button
                key={tab.label}
                label={`${tab.icon} ${tab.label}`}
                className={`tab-button ${activeTab === tab.label ? 'active' : ''}`}
                style={activeTab === tab.label ? { 
                  background: `linear-gradient(135deg, ${tab.color}, ${tab.color}dd)`,
                  borderColor: tab.color 
                } : {}}
                onClick={() => handleTabClick(tab.label)}
                loading={loading && activeTab === tab.label}
                disabled={loading}
                aria-pressed={activeTab === tab.label}
                severity={activeTab === tab.label ? 'primary' : 'secondary'}
              />
            ))}
          </div>

          <div className="search-banner-row">
            <div className="search-banner">
              <LocationSearch />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
