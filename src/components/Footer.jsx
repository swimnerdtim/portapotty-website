import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Hampton Roads Porta Potty</h3>
            <p>Your trusted portable toilet rental company serving Norfolk, Virginia Beach, Chesapeake, and Suffolk.</p>
            <a href="tel:757-XXX-XXXX" className="footer-phone">
              (757) XXX-XXXX
            </a>
          </div>
          
          <div className="footer-section">
            <h4>Service Areas</h4>
            <ul>
              <li><Link to="/norfolk">Norfolk, VA</Link></li>
              <li><Link to="/virginia-beach">Virginia Beach, VA</Link></li>
              <li><Link to="/chesapeake">Chesapeake, VA</Link></li>
              <li><Link to="/suffolk">Suffolk, VA</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li><Link to="/construction">Construction Sites</Link></li>
              <li><Link to="/events">Events & Weddings</Link></li>
              <li><Link to="/contact">Emergency Rentals</Link></li>
              <li><Link to="/contact">Long-Term Rentals</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/contact">Get a Quote</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><a href="tel:757-XXX-XXXX">Call Now</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2026 Hampton Roads Porta Potty. All rights reserved.</p>
          <p>Serving Norfolk, Virginia Beach, Chesapeake, Suffolk & Hampton Roads, VA</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
