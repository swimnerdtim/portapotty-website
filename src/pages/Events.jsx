import { Link } from 'react-router-dom';
import './ServicePage.css';

function Events() {
  return (
    <div className="service-page">
      <section className="service-hero">
        <div className="container">
          <h1>Event Porta Potty Rental | Weddings, Festivals & Parties</h1>
          <p className="service-subtitle">
            Clean, upscale portable restrooms for weddings, corporate events, festivals, and parties. Luxury trailers available. Serving Norfolk, Virginia Beach & Hampton Roads
          </p>
          <a href="tel:757-XXX-XXXX" className="btn btn-primary btn-large">📞 Get Quote: (757) XXX-XXXX</a>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Porta Potty Rentals for Events in Hampton Roads</h2>
          <p>
            Make your outdoor event a success with clean, well-maintained portable restrooms from Hampton Roads 
            Porta Potty. From intimate backyard weddings to large festivals, we provide the right restroom solution 
            for events throughout Virginia Beach, Norfolk, Chesapeake, and Suffolk.
          </p>

          <h3>Event Restroom Options</h3>
          <div className="grid grid-2">
            <div className="card event-unit-card">
              <h4>Deluxe Porta Potty with Sink</h4>
              <p className="price-tag">$XXX/event</p>
              <p>Perfect for smaller events and backyard parties</p>
              <ul>
                <li>Built-in hand washing sink</li>
                <li>Foot-pump flush system</li>
                <li>Interior light</li>
                <li>Mirror and shelf</li>
                <li>Cleaner than standard units</li>
              </ul>
            </div>

            <div className="card event-unit-card luxury-card">
              <h4>🌟 Luxury Restroom Trailer</h4>
              <p className="price-tag">Call for quote</p>
              <p>VIP experience for weddings and upscale events</p>
              <ul>
                <li>Flushing porcelain toilets</li>
                <li>Running water sinks</li>
                <li>Air conditioning & heating</li>
                <li>Premium lighting & music</li>
                <li>Wood floors & upscale finishes</li>
                <li>Separate men's & women's sides</li>
              </ul>
            </div>
          </div>

          <h3>How Many Porta Potties Do I Need for My Event?</h3>
          <div className="event-guide">
            <div className="guide-row">
              <strong>50-100 guests:</strong> 2 portable toilets
            </div>
            <div className="guide-row">
              <strong>100-200 guests:</strong> 3-4 portable toilets
            </div>
            <div className="guide-row">
              <strong>200-300 guests:</strong> 5-6 portable toilets
            </div>
            <div className="guide-row">
              <strong>300+ guests:</strong> 1 unit per 50-75 guests + 1 ADA unit
            </div>
          </div>
          <p className="guide-note">
            *Add more units for events with alcohol, long duration (4+ hours), or limited nearby bathrooms
          </p>

          <h3>Popular Events We Serve</h3>
          <div className="grid grid-3">
            <div className="event-type">
              <h4>🎊 Weddings</h4>
              <p>Oceanfront ceremonies, garden receptions, barn weddings, backyard celebrations</p>
            </div>
            <div className="event-type">
              <h4>🎉 Festivals</h4>
              <p>Neptune Festival, Peanut Festival, food festivals, art shows, community events</p>
            </div>
            <div className="event-type">
              <h4>🏃 Sports Events</h4>
              <p>Marathons, tournaments, races, outdoor games, tailgating</p>
            </div>
            <div className="event-type">
              <h4>🎪 Fairs & Carnivals</h4>
              <p>County fairs, carnivals, school events, church gatherings</p>
            </div>
            <div className="event-type">
              <h4>🎸 Concerts</h4>
              <p>Outdoor concerts, music festivals, block parties</p>
            </div>
            <div className="event-type">
              <h4>🏢 Corporate Events</h4>
              <p>Company picnics, outdoor meetings, grand openings, fundraisers</p>
            </div>
          </div>

          <h3>Why Choose Us for Your Event?</h3>
          <ul className="benefits-list">
            <li>✓ <strong>Event-Ready Clean:</strong> Spotless units delivered just before your event</li>
            <li>✓ <strong>Luxury Options:</strong> Upscale trailers for weddings and VIP events</li>
            <li>✓ <strong>Reliable Delivery:</strong> On-time setup and pickup guaranteed</li>
            <li>✓ <strong>Local Knowledge:</strong> We know Virginia Beach and Norfolk event venues</li>
            <li>✓ <strong>Flexible Rental:</strong> Weekend, daily, or multi-day event rentals</li>
            <li>✓ <strong>24/7 Support:</strong> Event day emergencies handled immediately</li>
          </ul>

          <div className="service-cta-box">
            <h3>Plan Your Event Restroom Rentals</h3>
            <p>Tell us your event date, guest count, and location - we'll recommend the perfect setup.</p>
            <a href="tel:757-XXX-XXXX" className="btn btn-primary btn-large">📞 Call (757) XXX-XXXX</a>
            <Link to="/contact" className="btn btn-secondary btn-large">Request Event Quote</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Events;
