import { Link } from 'react-router-dom';
import './CityPage.css';

function Suffolk() {
  return (
    <div className="city-page">
      <section className="city-hero">
        <div className="container">
          <h1>Suffolk, VA Porta Potty Rental | Local Service</h1>
          <p className="city-subtitle">
            Portable toilet rentals for Suffolk VA including Downtown, Harbor View, North Suffolk, and Nansemond. Construction, events & long-term rentals
          </p>
          <a href="tel:757-XXX-XXXX" className="btn btn-primary btn-large">📞 Call (757) XXX-XXXX</a>
        </div>
      </section>

      <section className="section">
        <div className="container city-content">
          <div className="city-main">
            <h2>Porta Potty Rental Suffolk, Virginia</h2>
            <p>
              Professional portable toilet service throughout Suffolk, VA. We serve construction sites, agricultural 
              operations, events, and residential projects across all Suffolk neighborhoods with fast delivery and 
              reliable weekly service.
            </p>

            <h3>Suffolk Areas We Serve</h3>
            <div className="neighborhoods">
              <div className="neighborhood-column">
                <ul>
                  <li>Downtown Suffolk (23434)</li>
                  <li>Harbor View (23435)</li>
                  <li>North Suffolk (23437)</li>
                </ul>
              </div>
              <div className="neighborhood-column">
                <ul>
                  <li>Nansemond (23438)</li>
                  <li>Driver (23432)</li>
                  <li>All Suffolk zip codes</li>
                </ul>
              </div>
            </div>

            <h3>Suffolk Construction & Event Rentals</h3>
            <ul className="uses-list">
              <li><strong>Construction Sites:</strong> Residential builds, commercial projects, road work</li>
              <li><strong>Agricultural:</strong> Farm operations, seasonal work, outdoor facilities</li>
              <li><strong>Events:</strong> Suffolk Peanut Festival, outdoor weddings, community events</li>
            </ul>
          </div>

          <aside className="city-sidebar">
            <div className="sidebar-card">
              <h3>Get Quote</h3>
              <a href="tel:757-XXX-XXXX" className="sidebar-phone">(757) XXX-XXXX</a>
            </div>

            <div className="sidebar-card">
              <h3>Also Serving</h3>
              <ul className="sidebar-list">
                <li><Link to="/norfolk">Norfolk</Link></li>
                <li><Link to="/virginia-beach">Virginia Beach</Link></li>
                <li><Link to="/chesapeake">Chesapeake</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="city-cta">
        <div className="container">
          <h2>Suffolk Porta Potty Rental</h2>
          <a href="tel:757-XXX-XXXX" className="btn btn-primary btn-large">📞 Call Now</a>
        </div>
      </section>
    </div>
  );
}

export default Suffolk;
