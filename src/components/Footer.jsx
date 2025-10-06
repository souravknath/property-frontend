import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      {/* Hidden sections - commented out for now */}
      {/* 
      <div className="footer-content">
        <div className="footer-section">
          <h3>About RealEstate</h3>
          <p>As the largest platform connecting property buyers and sellers across the United States...</p>
          <a href="#" className="read-more">Read more</a>
        </div>
        
        <div className="footer-section">
          <h3>Properties in USA</h3>
          <div className="footer-links">
            <a href="#">Property in New York</a>
            <a href="#">Property in Los Angeles</a>
            <a href="#">Property in Chicago</a>
            <a href="#">Property in Houston</a>
            <a href="#">Property in Phoenix</a>
            <a href="#">Property in Philadelphia</a>
            <a href="#">Property in San Antonio</a>
            <a href="#">Property in San Diego</a>
          </div>
        </div>
        
        <div className="footer-section">
          <h3>New Projects in USA</h3>
          <div className="footer-links">
            <a href="#">New Projects in New York</a>
            <a href="#">New Projects in Los Angeles</a>
            <a href="#">New Projects in Chicago</a>
            <a href="#">New Projects in Houston</a>
            <a href="#">New Projects in Phoenix</a>
            <a href="#">New Projects in Philadelphia</a>
            <a href="#">New Projects in San Antonio</a>
            <a href="#">New Projects in San Diego</a>
          </div>
        </div>
        
        <div className="footer-section">
          <h3>Property Services</h3>
          <div className="footer-links">
            <a href="#">Home Loan</a>
            <a href="#">Home Interior</a>
          </div>
        </div>
        
        <div className="footer-section">
          <h3>More from our Network</h3>
          <div className="footer-links">
            <a href="#">CNN Real Estate</a>
            <a href="#">Fox Business</a>
          </div>
          <div className="app-links">
            <a href="#" className="app-store">
              <img src="/google-play.png" alt="Get it on Google Play" />
            </a>
            <a href="#" className="app-store">
              <img src="/app-store.png" alt="Download on the App Store" />
            </a>
          </div>
          <div className="social-links">
            <a href="#" className="social-link facebook">📘</a>
            <a href="#" className="social-link twitter">🐦</a>
            <a href="#" className="social-link linkedin">💼</a>
            <a href="#" className="social-link youtube">📺</a>
            <a href="#" className="social-link instagram">📷</a>
          </div>
        </div>
      </div>
      */}
      
      <div className="footer-bottom">
        {/* Hidden links section */}
        {/*
        <div className="footer-bottom-links">
          <a href="#">Sitemap</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Whistle Blower Policy</a>
          <a href="#">Blog</a>
          <a href="#">Careers</a>
          <a href="#">Testimonials</a>
          <a href="#">Unsubscribe</a>
          <a href="#">Help Center</a>
          <a href="#">Sales Enquiry</a>
          <a href="#">Buy Services</a>
          <a href="#">News</a>
        </div>
        
        <div className="footer-disclaimer">
          <p>
            Disclaimer: RealEstate Services Limited is only an intermediary offering its platform to advertise properties of Seller for a Customer/Buyer/User coming on its Website and is not and cannot be a party to or privy to or control in any manner any transactions between the Seller and the Customer/Buyer/User. All the offers and discounts on this Website have been extended by...
            <a href="#" className="read-more">Read more</a>
          </p>
        </div>
        */}
        
        {/* Keep only the copyright section visible */}
        <div className="footer-copyright">
          <p>All trademarks, logos and names are properties of their respective owners. All Rights Reserved. © Copyright 2025 RealEstate Services Limited.</p>
        </div>
      </div>
    </footer>
  );
}
