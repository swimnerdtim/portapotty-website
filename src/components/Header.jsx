import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-top">
        <div className="container">
          <div className="header-top-content">
            <div className="header-contact">
              <span>📞 Same-Day Delivery Available</span>
            </div>
            <a href="tel:757-XXX-XXXX" className="header-phone">
              (757) XXX-XXXX
            </a>
          </div>
        </div>
      </div>
      
      <nav className="nav">
        <div className="container">
          <div className="nav-content">
            <Link to="/" className="logo">
              <span className="logo-icon">🚽</span>
              <span className="logo-text">
                <strong>Hampton Roads</strong> Porta Potty
              </span>
            </Link>
            
            <ul className="nav-menu">
              <li><Link to="/">Home</Link></li>
              <li className="nav-dropdown">
                <span>Service Areas</span>
                <ul className="dropdown-menu">
                  <li><Link to="/norfolk">Norfolk</Link></li>
                  <li><Link to="/virginia-beach">Virginia Beach</Link></li>
                  <li><Link to="/chesapeake">Chesapeake</Link></li>
                  <li><Link to="/suffolk">Suffolk</Link></li>
                </ul>
              </li>
              <li className="nav-dropdown">
                <span>Services</span>
                <ul className="dropdown-menu">
                  <li><Link to="/construction">Construction</Link></li>
                  <li><Link to="/events">Events</Link></li>
                </ul>
              </li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
            
            <a href="tel:757-XXX-XXXX" className="btn btn-primary nav-cta">
              Call Now
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
