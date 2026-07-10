import { Link } from 'react-router-dom';
import './CityPage.css';

function VirginiaBeach() {
  return (
    <div className="city-page">
      <section className="city-hero">
        <div className="container">
          <h1>Virginia Beach Porta Potty Rental | Fast Delivery</h1>
          <p className="city-subtitle">
            Professional portable toilet rentals serving all of Virginia Beach including Oceanfront, Sandbridge, Town Center, Red Mill, and Chesapeake Bay areas. Same-day delivery available
          </p>
          <a href="tel:757-XXX-XXXX" className="btn btn-primary btn-large">
            📞 Call (757) XXX-XXXX for Quote
          </a>
        </div>
      </section>

      <section className="section">
        <div className="container city-content">
          <div className="city-main">
            <h2>Porta Potty Rental Virginia Beach, VA</h2>
            <p>
              Hampton Roads Porta Potty provides fast, reliable portable toilet rentals throughout Virginia Beach. 
              From beachfront weddings and Oceanfront construction projects to corporate events at Town Center and 
              home renovations in Great Neck, we deliver clean, well-maintained porta potties when and where you need them.
            </p>

            <h3>Virginia Beach Areas We Serve</h3>
            <div className="neighborhoods">
              <div className="neighborhood-column">
                <ul>
                  <li>Oceanfront (23451)</li>
                  <li>Sandbridge (23456)</li>
                  <li>Town Center (23462)</li>
                  <li>Great Neck (23454)</li>
                  <li>Kempsville (23464)</li>
                </ul>
              </div>
              <div className="neighborhood-column">
                <ul>
                  <li>Red Mill (23455)</li>
                  <li>Princess Anne (23456)</li>
                  <li>Hilltop (23454)</li>
                  <li>Chesapeake Bay (23451)</li>
                  <li>All VB zip codes</li>
                </ul>
              </div>
            </div>

            <h3>Popular Uses in Virginia Beach</h3>
            <ul className="uses-list">
              <li><strong>Beach Weddings:</strong> Oceanfront and Sandbridge ceremony and reception sites</li>
              <li><strong>Construction:</strong> Residential and commercial builds throughout Virginia Beach</li>
              <li><strong>Events:</strong> Neptune Festival, Rock 'n' Roll Marathon, corporate events at Convention Center</li>
              <li><strong>Vacation Rentals:</strong> Emergency needs for Sandbridge and Oceanfront properties</li>
            </ul>

            <h3>Available Porta Potty Options</h3>
            <div className="city-units">
              <div className="city-unit-card">
                <h4>Standard Unit</h4>
                <p className="unit-price-small">From $XXX/week</p>
                <p>Construction sites, long-term rentals</p>
              </div>
              <div className="city-unit-card">
                <h4>Deluxe with Sink</h4>
                <p className="unit-price-small">From $XXX/week</p>
                <p>Beach events, upscale projects</p>
              </div>
              <div className="city-unit-card">
                <h4>Luxury Trailers</h4>
                <p className="unit-price-small">Call for quote</p>
                <p>Oceanfront weddings, VIP events</p>
              </div>
            </div>

            <h3>Same-Day Delivery in Virginia Beach</h3>
            <p>
              Need a porta potty fast? We offer same-day delivery across Virginia Beach when you call before noon. 
              Perfect for last-minute events, construction emergencies, or unexpected vacation rental needs.
            </p>
          </div>

          <aside className="city-sidebar">
            <div className="sidebar-card">
              <h3>Get a Quote</h3>
              <p>Fast delivery across Virginia Beach</p>
              <a href="tel:757-XXX-XXXX" className="sidebar-phone">(757) XXX-XXXX</a>
              <Link to="/contact" className="btn btn-secondary" style={{marginTop: '16px', display: 'block'}}>Request Quote</Link>
            </div>

            <div className="sidebar-card">
              <h3>Other Areas</h3>
              <ul className="sidebar-list">
                <li><Link to="/norfolk">Norfolk</Link></li>
                <li><Link to="/chesapeake">Chesapeake</Link></li>
                <li><Link to="/suffolk">Suffolk</Link></li>
              </ul>
            </div>

            <div className="sidebar-features">
              <div className="feature-badge">✓ Beach Event Specialists</div>
              <div className="feature-badge">✓ Luxury Trailers Available</div>
              <div className="feature-badge">✓ Same-Day Service</div>
            </div>
          </aside>
        </div>
      </section>

      <section className="city-cta">
        <div className="container">
          <h2>Porta Potty Rental Virginia Beach - Call Now</h2>
          <p>Serving Oceanfront, Sandbridge, Town Center & all of Virginia Beach, VA</p>
          <a href="tel:757-XXX-XXXX" className="btn btn-primary btn-large">📞 (757) XXX-XXXX</a>
        </div>
      </section>
    </div>
  );
}

export default VirginiaBeach;
