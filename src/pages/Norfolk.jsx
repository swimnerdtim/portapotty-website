import { Link } from 'react-router-dom';
import './CityPage.css';

function Norfolk() {
  return (
    <div className="city-page">
      <section className="city-hero">
        <div className="container">
          <h1>Norfolk, VA Porta Potty Rental | Same-Day Delivery</h1>
          <p className="city-subtitle">
            Professional portable toilet rentals serving all of Norfolk, VA including Downtown, Ghent, Ocean View, Wards Corner, and Norfolk Naval Base. Fast delivery • Clean units • Local service
          </p>
          <a href="tel:757-XXX-XXXX" className="btn btn-primary btn-large">
            📞 Call (757) XXX-XXXX for Quote
          </a>
        </div>
      </section>

      <section className="section">
        <div className="container city-content">
          <div className="city-main">
            <h2>Porta Potty Rental Norfolk, Virginia</h2>
            <p>
              Looking for reliable porta potty rental in Norfolk, VA? Hampton Roads Porta Potty provides same-day 
              delivery of clean, well-maintained portable toilets to construction sites, events, and properties 
              throughout Norfolk and surrounding areas.
            </p>

            <p>
              We serve every neighborhood in Norfolk - from busy construction sites near the Norfolk Naval Station 
              to outdoor weddings in Town Point Park, corporate events at the Norfolk Waterside District, and 
              renovation projects in historic Ghent. As a locally owned company, we know Norfolk inside and out.
            </p>

            <h3>Areas We Serve in Norfolk, VA</h3>
            <div className="neighborhoods">
              <div className="neighborhood-column">
                <ul>
                  <li>Downtown Norfolk (23510)</li>
                  <li>Ghent (23507)</li>
                  <li>Ocean View (23503)</li>
                  <li>Wards Corner (23502)</li>
                  <li>Larchmont (23508)</li>
                </ul>
              </div>
              <div className="neighborhood-column">
                <ul>
                  <li>Colonial Place (23517)</li>
                  <li>Bayview (23503)</li>
                  <li>Norfolk Naval Base (23511)</li>
                  <li>Berkley (23523)</li>
                  <li>All Norfolk zip codes</li>
                </ul>
              </div>
            </div>

            <h3>Common Uses for Porta Potties in Norfolk</h3>
            <ul className="uses-list">
              <li><strong>Construction Sites:</strong> Home renovations, new builds, and commercial construction near Old Dominion University, Harbor Park, and throughout Norfolk</li>
              <li><strong>Events:</strong> Outdoor festivals at Town Point Park, concerts at the Norfolk Scope, weddings at Pagoda & Oriental Garden</li>
              <li><strong>Military Projects:</strong> Work at Norfolk Naval Station, NAB Little Creek, and military housing areas</li>
              <li><strong>Emergency Services:</strong> Water main breaks, sewer issues, and disaster response throughout Norfolk</li>
              <li><strong>Renovations:</strong> Historic home updates in Ghent, Colonial Place, and Larchmont where plumbing is temporarily unavailable</li>
            </ul>

            <h3>Porta Potty Options Available in Norfolk</h3>
            <div className="city-units">
              <div className="city-unit-card">
                <h4>Standard Porta Potty</h4>
                <p className="unit-price-small">Starting at $XXX/week</p>
                <p>Perfect for construction sites and job sites across Norfolk. Includes weekly service, toilet paper, and hand sanitizer.</p>
              </div>

              <div className="city-unit-card">
                <h4>Deluxe Porta Potty with Sink</h4>
                <p className="unit-price-small">Starting at $XXX/week</p>
                <p>Upgraded unit with built-in hand washing station. Ideal for events, weddings, and upscale projects in Norfolk.</p>
              </div>

              <div className="city-unit-card">
                <h4>ADA Handicap Accessible</h4>
                <p className="unit-price-small">Starting at $XXX/week</p>
                <p>Wheelchair-accessible units required for public events and large construction projects in Norfolk, VA.</p>
              </div>

              <div className="city-unit-card">
                <h4>Luxury Restroom Trailers</h4>
                <p className="unit-price-small">Call for quote</p>
                <p>VIP bathroom trailers with flushing toilets, AC/heat, and full amenities for premium Norfolk events.</p>
              </div>
            </div>

            <h3>Same-Day Porta Potty Delivery in Norfolk</h3>
            <p>
              Need a porta potty in Norfolk today? We offer same-day delivery when you call by noon. Whether it's 
              an emergency rental for a water outage, a last-minute construction site need near Norfolk International 
              Terminal, or an unexpected event at Harbor Park, we've got you covered.
            </p>

            <h3>Why Norfolk Contractors & Event Planners Choose Us</h3>
            <ul className="benefits-list">
              <li>✓ <strong>Fast Delivery:</strong> Same-day service available throughout Norfolk</li>
              <li>✓ <strong>Local Knowledge:</strong> We know Norfolk roads, neighborhoods, and access requirements</li>
              <li>✓ <strong>Military-Friendly:</strong> Experience serving Norfolk Naval Base and military projects</li>
              <li>✓ <strong>Always Clean:</strong> Every unit sanitized before delivery to your Norfolk location</li>
              <li>✓ <strong>Reliable Service:</strong> Weekly maintenance and 24/7 emergency support</li>
              <li>✓ <strong>Competitive Pricing:</strong> Transparent rates with no hidden fees for Norfolk deliveries</li>
            </ul>

            <h3>Frequently Asked Questions - Norfolk</h3>
            <div className="city-faq">
              <div className="faq-question">
                <strong>How quickly can you deliver a porta potty to Norfolk?</strong>
                <p>We offer same-day delivery when you call before noon. For guaranteed morning delivery in Norfolk, we recommend booking one day in advance.</p>
              </div>

              <div className="faq-question">
                <strong>Do you serve Norfolk Naval Station?</strong>
                <p>Yes, we have experience delivering to Norfolk Naval Base and military projects. We can coordinate base access and meet all security requirements.</p>
              </div>

              <div className="faq-question">
                <strong>What's the cost for porta potty rental in Norfolk, VA?</strong>
                <p>Standard units start around $XXX per week with weekly service. Exact pricing depends on unit type, rental duration, and service frequency. Call for a free quote specific to your Norfolk location.</p>
              </div>

              <div className="faq-question">
                <strong>Can you deliver to Ocean View or Ghent?</strong>
                <p>Absolutely! We serve every neighborhood in Norfolk including Ocean View, Ghent, Downtown, Wards Corner, Larchmont, Colonial Place, and all surrounding areas.</p>
              </div>
            </div>
          </div>

          <aside className="city-sidebar">
            <div className="sidebar-card">
              <h3>Get a Quote</h3>
              <p>Call now for same-day porta potty delivery in Norfolk, VA</p>
              <a href="tel:757-XXX-XXXX" className="sidebar-phone">
                (757) XXX-XXXX
              </a>
              <Link to="/contact" className="btn btn-secondary" style={{marginTop: '16px', display: 'block'}}>
                Request Free Quote
              </Link>
            </div>

            <div className="sidebar-card">
              <h3>Service Areas</h3>
              <ul className="sidebar-list">
                <li><Link to="/virginia-beach">Virginia Beach</Link></li>
                <li><Link to="/chesapeake">Chesapeake</Link></li>
                <li><Link to="/suffolk">Suffolk</Link></li>
              </ul>
            </div>

            <div className="sidebar-card">
              <h3>Our Services</h3>
              <ul className="sidebar-list">
                <li><Link to="/construction">Construction Rentals</Link></li>
                <li><Link to="/events">Event Rentals</Link></li>
                <li><Link to="/contact">Emergency Service</Link></li>
              </ul>
            </div>

            <div className="sidebar-features">
              <div className="feature-badge">✓ Same-Day Delivery</div>
              <div className="feature-badge">✓ Locally Owned</div>
              <div className="feature-badge">✓ Clean Units Guaranteed</div>
              <div className="feature-badge">✓ 24/7 Emergency Service</div>
            </div>
          </aside>
        </div>
      </section>

      <section className="city-cta">
        <div className="container">
          <h2>Ready to Rent a Porta Potty in Norfolk?</h2>
          <p>Fast delivery • Clean units • Reliable service across all of Norfolk, VA</p>
          <a href="tel:757-XXX-XXXX" className="btn btn-primary btn-large">
            📞 Call (757) XXX-XXXX Now
          </a>
        </div>
      </section>
    </div>
  );
}

export default Norfolk;
