import { Link } from 'react-router-dom';
import './CityPage.css';

function Chesapeake() {
  return (
    <div className="city-page">
      <section className="city-hero">
        <div className="container">
          <h1>Chesapeake, VA Porta Potty Rental | Reliable Service</h1>
          <p className="city-subtitle">
            Porta potty rentals for Chesapeake including Greenbrier, Great Bridge, Western Branch, Deep Creek, and South Norfolk. Construction sites, events & emergencies
          </p>
          <a href="tel:757-XXX-XXXX" className="btn btn-primary btn-large">📞 Call (757) XXX-XXXX</a>
        </div>
      </section>

      <section className="section">
        <div className="container city-content">
          <div className="city-main">
            <h2>Portable Toilet Rental Chesapeake, Virginia</h2>
            <p>
              Serving contractors, event planners, and homeowners throughout Chesapeake with clean, reliable 
              porta potty rentals. From construction sites in Greenbrier to events at Chesapeake City Park, 
              we deliver fast and service professionally.
            </p>

            <h3>Chesapeake Service Areas</h3>
            <div className="neighborhoods">
              <div className="neighborhood-column">
                <ul>
                  <li>Greenbrier (23320)</li>
                  <li>Great Bridge (23320)</li>
                  <li>Western Branch (23321)</li>
                  <li>Deep Creek (23323)</li>
                </ul>
              </div>
              <div className="neighborhood-column">
                <ul>
                  <li>South Norfolk (23324)</li>
                  <li>Hickory (23322)</li>
                  <li>Chesapeake Bay area</li>
                  <li>All Chesapeake zip codes</li>
                </ul>
              </div>
            </div>

            <h3>Common Uses in Chesapeake</h3>
            <ul className="uses-list">
              <li><strong>Construction:</strong> New residential developments, commercial builds, renovations</li>
              <li><strong>Events:</strong> Outdoor festivals, sports tournaments, community gatherings</li>
              <li><strong>Emergency Rentals:</strong> Plumbing issues, water outages, sewer repairs</li>
            </ul>

            <h3>Why Chesapeake Contractors Choose Us</h3>
            <ul className="benefits-list">
              <li>✓ Same-day delivery across Chesapeake</li>
              <li>✓ Weekly service included</li>
              <li>✓ ADA-compliant units available</li>
              <li>✓ 24/7 emergency support</li>
            </ul>
          </div>

          <aside className="city-sidebar">
            <div className="sidebar-card">
              <h3>Call for Quote</h3>
              <a href="tel:757-XXX-XXXX" className="sidebar-phone">(757) XXX-XXXX</a>
              <Link to="/contact" className="btn btn-secondary" style={{marginTop: '16px', display: 'block'}}>Get Quote</Link>
            </div>

            <div className="sidebar-card">
              <h3>Nearby Cities</h3>
              <ul className="sidebar-list">
                <li><Link to="/norfolk">Norfolk</Link></li>
                <li><Link to="/virginia-beach">Virginia Beach</Link></li>
                <li><Link to="/suffolk">Suffolk</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="city-cta">
        <div className="container">
          <h2>Chesapeake Porta Potty Rental - Call Today</h2>
          <a href="tel:757-XXX-XXXX" className="btn btn-primary btn-large">📞 (757) XXX-XXXX</a>
        </div>
      </section>
    </div>
  );
}

export default Chesapeake;
