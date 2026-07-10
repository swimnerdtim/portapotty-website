import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Norfolk & Virginia Beach Porta Potty Rental | Same-Day Delivery Available</h1>
            <p className="hero-subtitle">
              Reliable portable toilet rentals for construction sites, events, and emergencies across Norfolk, Virginia Beach, Chesapeake, and Suffolk, VA. Clean units • Fast delivery • Local service since [YEAR]
            </p>
            <div className="hero-cta">
              <a href="tel:757-XXX-XXXX" className="btn btn-primary btn-large">
                📞 Call (757) XXX-XXXX
              </a>
              <Link to="/contact" className="btn btn-secondary btn-large">
                Get Free Quote
              </Link>
            </div>
            <div className="hero-trust">
              <div className="trust-badge">✓ Same-Day Delivery</div>
              <div className="trust-badge">✓ 24/7 Emergency Service</div>
              <div className="trust-badge">✓ Locally Owned & Operated</div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="section service-areas">
        <div className="container">
          <h2 className="section-title">Serving Hampton Roads, Virginia</h2>
          <p className="section-subtitle">
            Professional porta potty rental service across Norfolk, Virginia Beach, Chesapeake, Suffolk, and surrounding areas
          </p>
          
          <div className="grid grid-4">
            <Link to="/norfolk" className="area-card card">
              <h3>Norfolk, VA</h3>
              <p>Downtown Norfolk, Ghent, Ocean View & all zip codes: 23502, 23503, 23504, 23505, 23507</p>
              <span className="card-link">Learn More →</span>
            </Link>
            
            <Link to="/virginia-beach" className="area-card card">
              <h3>Virginia Beach, VA</h3>
              <p>Oceanfront, Sandbridge, Town Center & all areas: 23451-23457</p>
              <span className="card-link">Learn More →</span>
            </Link>
            
            <Link to="/chesapeake" className="area-card card">
              <h3>Chesapeake, VA</h3>
              <p>Greenbrier, Great Bridge, Western Branch & all zip codes</p>
              <span className="card-link">Learn More →</span>
            </Link>
            
            <Link to="/suffolk" className="area-card card">
              <h3>Suffolk, VA</h3>
              <p>Downtown Suffolk, Harbor View & surrounding areas</p>
              <span className="card-link">Learn More →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section section-gray services">
        <div className="container">
          <h2 className="section-title">Porta Potty Rentals for Every Need</h2>
          
          <div className="grid grid-2">
            <Link to="/construction" className="service-card card">
              <div className="service-icon">🏗️</div>
              <h3>Construction Site Rentals</h3>
              <p>
                OSHA-compliant portable toilets for construction sites in Norfolk and Virginia Beach. 
                Weekly service included. Standard and ADA-accessible units available.
              </p>
              <ul className="service-features">
                <li>✓ OSHA compliant units</li>
                <li>✓ Weekly or bi-weekly service</li>
                <li>✓ Hand wash stations available</li>
                <li>✓ Long-term rental discounts</li>
              </ul>
              <span className="card-link">Construction Rentals →</span>
            </Link>
            
            <Link to="/events" className="service-card card">
              <div className="service-icon">🎉</div>
              <h3>Event & Wedding Rentals</h3>
              <p>
                Clean, upscale portable restrooms for weddings, festivals, parties, and outdoor events. 
                Luxury trailer options available across Hampton Roads.
              </p>
              <ul className="service-features">
                <li>✓ Luxury restroom trailers</li>
                <li>✓ VIP porta potties with sinks</li>
                <li>✓ Event-ready clean units</li>
                <li>✓ Same-day delivery available</li>
              </ul>
              <span className="card-link">Event Rentals →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Units Available */}
      <section className="section units">
        <div className="container">
          <h2 className="section-title">Portable Toilet Options</h2>
          <p className="section-subtitle">From basic units to luxury trailers - we have the right solution for your needs</p>
          
          <div className="grid grid-3">
            <div className="unit-card card">
              <h3>Standard Porta Potty</h3>
              <p className="unit-price">Starting at $XXX/week</p>
              <ul className="unit-features">
                <li>✓ Clean, well-maintained unit</li>
                <li>✓ Toilet paper & hand sanitizer</li>
                <li>✓ Weekly service included</li>
                <li>✓ Anti-slip floor</li>
                <li>✓ Ventilation system</li>
              </ul>
              <p className="unit-best-for">Best for: Construction sites, outdoor work areas</p>
            </div>
            
            <div className="unit-card card featured">
              <div className="popular-badge">MOST POPULAR</div>
              <h3>Deluxe Porta Potty</h3>
              <p className="unit-price">Starting at $XXX/week</p>
              <ul className="unit-features">
                <li>✓ Built-in hand sink</li>
                <li>✓ Foot-pump flush system</li>
                <li>✓ Mirror and shelf</li>
                <li>✓ Solar-powered interior light</li>
                <li>✓ Premium cleaning service</li>
              </ul>
              <p className="unit-best-for">Best for: Events, weddings, upscale projects</p>
            </div>
            
            <div className="unit-card card">
              <h3>ADA Handicap Accessible</h3>
              <p className="unit-price">Starting at $XXX/week</p>
              <ul className="unit-features">
                <li>✓ Wheelchair accessible</li>
                <li>✓ Spacious interior</li>
                <li>✓ Support grab bars</li>
                <li>✓ ADA compliant design</li>
                <li>✓ Easy-open door latch</li>
              </ul>
              <p className="unit-best-for">Best for: Public events, construction sites</p>
            </div>
          </div>
          
          <div className="luxury-trailer">
            <div className="luxury-content">
              <h3>🌟 Luxury Restroom Trailers</h3>
              <p>
                Upscale bathroom trailers with flushing toilets, running water, AC/heat, and full amenities. 
                Perfect for weddings, corporate events, and VIP gatherings in Virginia Beach and Norfolk.
              </p>
              <Link to="/contact" className="btn btn-primary">Get Quote for Luxury Trailer</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section section-gray why-choose">
        <div className="container">
          <h2 className="section-title">Why Choose Hampton Roads Porta Potty?</h2>
          
          <div className="grid grid-3">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Same-Day Delivery</h3>
              <p>Need a porta potty fast? We offer same-day delivery across Norfolk, Virginia Beach, Chesapeake, and Suffolk when you call by noon.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Spotless & Sanitized</h3>
              <p>Every unit is thoroughly cleaned, sanitized, and stocked before delivery. We guarantee the cleanest porta potties in Hampton Roads.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🏠</div>
              <h3>Locally Owned</h3>
              <p>We're a local family business, not a national chain. When you call, you talk to us - the people who own and operate the company.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Competitive Pricing</h3>
              <p>Fair, transparent pricing with no hidden fees. Long-term rental discounts available for construction sites and extended projects.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📞</div>
              <h3>24/7 Emergency Service</h3>
              <p>Porta potty emergency? We're available around the clock for urgent deliveries, service calls, and last-minute event rentals.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Reliable Service</h3>
              <p>On-time delivery, scheduled maintenance, and prompt pickup. We show up when we say we will - every single time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="section industries">
        <div className="container">
          <h2 className="section-title">Industries We Serve in Hampton Roads</h2>
          
          <div className="industries-grid">
            <div className="industry-item">
              <strong>Construction & Contractors</strong>
              <p>Job sites, renovations, new builds</p>
            </div>
            <div className="industry-item">
              <strong>Events & Weddings</strong>
              <p>Outdoor ceremonies, receptions, festivals</p>
            </div>
            <div className="industry-item">
              <strong>Government & Military</strong>
              <p>Naval base projects, municipal work</p>
            </div>
            <div className="industry-item">
              <strong>Property Management</strong>
              <p>Apartment renovations, emergency needs</p>
            </div>
            <div className="industry-item">
              <strong>Sports & Recreation</strong>
              <p>Tournaments, races, outdoor activities</p>
            </div>
            <div className="industry-item">
              <strong>Emergency Services</strong>
              <p>Disaster response, utility outages</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Need a Porta Potty in Norfolk or Virginia Beach Today?</h2>
            <p>Call now for same-day delivery and instant quote</p>
            <div className="cta-buttons">
              <a href="tel:757-XXX-XXXX" className="btn btn-primary btn-large">
                📞 Call (757) XXX-XXXX
              </a>
              <Link to="/contact" className="btn btn-secondary btn-large">
                Request Free Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section faq">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          
          <div className="faq-grid">
            <div className="faq-item">
              <h3>How much does porta potty rental cost in Norfolk, VA?</h3>
              <p>
                Standard porta potty rentals in Norfolk start around $XXX per week with weekly service included. 
                Deluxe units with sinks start at $XXX per week. Event rentals (1-3 days) are priced differently. 
                Call for an exact quote based on your needs.
              </p>
            </div>
            
            <div className="faq-item">
              <h3>Do you offer same-day delivery in Virginia Beach?</h3>
              <p>
                Yes! We offer same-day delivery across Norfolk, Virginia Beach, Chesapeake, and Suffolk when you 
                call by noon. For guaranteed morning delivery, we recommend booking at least one day in advance.
              </p>
            </div>
            
            <div className="faq-item">
              <h3>How often are the porta potties serviced?</h3>
              <p>
                Standard service is weekly - we pump out, clean, sanitize, and restock your unit every week. 
                For high-traffic sites or events, we offer twice-weekly or daily service. Emergency service calls 
                are available 24/7.
              </p>
            </div>
            
            <div className="faq-item">
              <h3>Do you have ADA-compliant porta potties?</h3>
              <p>
                Yes, we have ADA-compliant handicap-accessible units available. These are larger, wheelchair-friendly 
                units with support bars and are required for construction sites over a certain size and public events.
              </p>
            </div>
            
            <div className="faq-item">
              <h3>What areas do you serve in Hampton Roads?</h3>
              <p>
                We serve Norfolk, Virginia Beach, Chesapeake, Suffolk, Portsmouth, Hampton, and Newport News. 
                Delivery is available to all zip codes in these cities and surrounding areas. Call to confirm 
                service availability for your specific location.
              </p>
            </div>
            
            <div className="faq-item">
              <h3>Can I rent a luxury restroom trailer for a wedding?</h3>
              <p>
                Absolutely! Our luxury restroom trailers are perfect for weddings in Virginia Beach and Norfolk. 
                They include flushing toilets, running water, AC/heat, lighting, and upscale finishes. Book early 
                for popular wedding season dates.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
