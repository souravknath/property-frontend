
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Home.css';
import { useAnimateOnScroll } from '../hooks/useLazyLoad';

const testimonials = [
  { text: "Found my dream home in just 2 weeks!", author: "Priya Sharma", rating: 5 },
  { text: "Excellent service and support throughout.", author: "Raj Patel", rating: 5 },
  { text: "Best property platform in India!", author: "Anjali Singh", rating: 4 },
];

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const navigate = useNavigate();

  // Animation hooks
  const { elementRef: heroRef, isVisible: heroVisible } = useAnimateOnScroll();
  const { elementRef: ctaRef, isVisible: ctaVisible } = useAnimateOnScroll();
  const { elementRef: brokerRef, isVisible: brokerVisible } = useAnimateOnScroll();

  // Dynamic effects and animations
  useEffect(() => {
    // Testimonial carousel
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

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
        </div>
      </section>

      {/* Real Estate Broker Section */}
      <section className="broker-section" ref={brokerRef}>
        <div className={`broker-content ${brokerVisible ? 'animate-in' : ''}`}>
          <div className="broker-info">
            <div className="broker-header animate-item" data-delay="0">
              <h2>Your Trusted Real Estate Broker</h2>
              <div className="broker-subtitle">Amit Mehta Inc. - Commercial Real Estate Specialists</div>
            </div>
            
            <div className="broker-details">
              <div className="broker-credentials animate-item" data-delay="100">
                <h3>Professional Credentials</h3>
                <ul>
                  <li>✓ Licensed Real Estate Broker - Texas License #123456</li>
                  <li>✓ Certified Commercial Investment Member (CCIM)</li>
                  <li>✓ 15+ Years Commercial Real Estate Experience</li>
                  <li>✓ Member of International Association of Business Brokers (IABB)</li>
                  <li>✓ TREC Certified Professional</li>
                </ul>
              </div>

              <div className="broker-services animate-item" data-delay="200">
                <h3>Our Services</h3>
                <div className="services-grid">
                  <div className="service-item animate-service" data-delay="300">
                    <span className="service-icon">🏢</span>
                    <div>
                      <h4>Commercial Sales</h4>
                      <p>Expert guidance for buying and selling commercial properties</p>
                    </div>
                  </div>
                  <div className="service-item animate-service" data-delay="400">
                    <span className="service-icon">🔑</span>
                    <div>
                      <h4>Leasing Services</h4>
                      <p>Comprehensive leasing solutions for landlords and tenants</p>
                    </div>
                  </div>
                  <div className="service-item animate-service" data-delay="500">
                    <span className="service-icon">📊</span>
                    <div>
                      <h4>Market Analysis</h4>
                      <p>Detailed market research and property valuations</p>
                    </div>
                  </div>
                  <div className="service-item animate-service" data-delay="600">
                    <span className="service-icon">🤝</span>
                    <div>
                      <h4>Investment Advisory</h4>
                      <p>Strategic investment consultation for commercial properties</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="broker-specialties animate-item" data-delay="700">
                <h3>Property Specialties</h3>
                <div className="specialties-list">
                  <span className="specialty-tag">Hospitality Properties</span>
                  <span className="specialty-tag">Retail Spaces</span>
                  <span className="specialty-tag">Office Buildings</span>
                  <span className="specialty-tag">Industrial Properties</span>
                  <span className="specialty-tag">Mixed-Use Developments</span>
                  <span className="specialty-tag">Investment Properties</span>
                </div>
              </div>

              <div className="broker-contact animate-item" data-delay="800">
                <h3>Contact Our Expert Team</h3>
                <div className="contact-info">
                  <div className="contact-item">
                    <span className="contact-icon">📞</span>
                    <span>(555) 123-4567</span>
                  </div>
                  <div className="contact-item">
                    <span className="contact-icon">✉️</span>
                    <span>info@amitmehtainc.com</span>
                  </div>
                  <div className="contact-item">
                    <span className="contact-icon">🌐</span>
                    <span>Licensed in Texas & Nationwide Network</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="broker-achievements">
            <div className="achievement-card animate-achievement" data-delay="300">
              <div className="achievement-number">$250M+</div>
              <div className="achievement-label">Total Sales Volume</div>
            </div>
            <div className="achievement-card animate-achievement" data-delay="400">
              <div className="achievement-number">500+</div>
              <div className="achievement-label">Successful Transactions</div>
            </div>
            <div className="achievement-card animate-achievement" data-delay="500">
              <div className="achievement-number">98%</div>
              <div className="achievement-label">Client Satisfaction Rate</div>
            </div>
            <div class="achievement-card animate-achievement" data-delay="600">
              <div className="achievement-number">15+</div>
              <div className="achievement-label">Years of Experience</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
