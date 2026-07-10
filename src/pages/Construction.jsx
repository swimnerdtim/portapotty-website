import { Link } from 'react-router-dom';
import './ServicePage.css';

function Construction() {
  return (
    <div className="service-page">
      <section className="service-hero">
        <div className="container">
          <h1>Construction Site Porta Potty Rental | Norfolk & Virginia Beach</h1>
          <p className="service-subtitle">
            OSHA-compliant portable toilets for construction sites across Hampton Roads. Weekly service • ADA units • Hand wash stations • Long-term discounts
          </p>
          <a href="tel:757-XXX-XXXX" className="btn btn-primary btn-large">📞 Get Quote: (757) XXX-XXXX</a>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Construction Porta Potty Rentals Hampton Roads</h2>
          <p>
            Keep your job site OSHA compliant with reliable portable toilet rentals from Hampton Roads Porta Potty. 
            We serve construction sites throughout Norfolk, Virginia Beach, Chesapeake, and Suffolk with clean units, 
            on-time service, and competitive long-term pricing.
          </p>

          <h3>OSHA Porta Potty Requirements</h3>
          <p>
            OSHA requires one toilet for every 20 workers on construction sites. We help contractors stay compliant 
            with proper toilet-to-worker ratios and can provide ADA-accessible units for sites with public access.
          </p>

          <div className="requirements-grid">
            <div className="req-card">
              <strong>1-20 workers:</strong> 1 standard porta potty minimum
            </div>
            <div className="req-card">
              <strong>21-40 workers:</strong> 2 porta potties required
            </div>
            <div className="req-card">
              <strong>41-60 workers:</strong> 3 porta potties required
            </div>
            <div className="req-card">
              <strong>60+ workers:</strong> 1 additional unit per 20 workers
            </div>
          </div>

          <h3>Construction Site Units Available</h3>
          <div className="grid grid-3">
            <div className="card">
              <h4>Standard Construction Unit</h4>
              <p className="price-tag">$XXX/week</p>
              <ul>
                <li>Weekly service included</li>
                <li>Toilet paper & sanitizer</li>
                <li>Durable construction</li>
                <li>Weather-resistant</li>
              </ul>
            </div>

            <div className="card">
              <h4>Hand Wash Station</h4>
              <p className="price-tag">$XXX/week</p>
              <ul>
                <li>Foot-pump operation</li>
                <li>Soap dispenser</li>
                <li>Paper towels</li>
                <li>Pairs with any unit</li>
              </ul>
            </div>

            <div className="card">
              <h4>ADA Accessible Unit</h4>
              <p className="price-tag">$XXX/week</p>
              <ul>
                <li>Wheelchair accessible</li>
                <li>Grab bars installed</li>
                <li>Spacious interior</li>
                <li>OSHA compliant</li>
              </ul>
            </div>
          </div>

          <h3>Long-Term Construction Rental Benefits</h3>
          <ul className="benefits-list">
            <li>✓ <strong>Volume Discounts:</strong> Save on 3+ month rentals</li>
            <li>✓ <strong>Weekly Service:</strong> Pump, clean, restock every week</li>
            <li>✓ <strong>No Delivery Fees:</strong> Free delivery & pickup on long-term contracts</li>
            <li>✓ <strong>Flexible Scheduling:</strong> Add or remove units as crew size changes</li>
            <li>✓ <strong>24/7 Support:</strong> Emergency service if issues arise</li>
          </ul>

          <h3>Popular Construction Sites We Serve</h3>
          <ul className="location-list">
            <li>Residential new builds and developments</li>
            <li>Commercial construction projects</li>
            <li>Road work and infrastructure</li>
            <li>Renovation and remodel sites</li>
            <li>Military and government projects</li>
            <li>Utility and telecommunications work</li>
          </ul>

          <div className="service-cta-box">
            <h3>Get Your Construction Site Quote</h3>
            <p>Tell us your crew size, project duration, and location - we'll provide a competitive quote within minutes.</p>
            <a href="tel:757-XXX-XXXX" className="btn btn-primary btn-large">📞 Call (757) XXX-XXXX</a>
            <Link to="/contact" className="btn btn-secondary btn-large">Request Written Quote</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Construction;
