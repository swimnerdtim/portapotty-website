import './Contact.css';

function Contact() {
  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <h1>Get Your Free Porta Potty Quote</h1>
          <p className="contact-subtitle">
            Call now for same-day delivery across Norfolk, Virginia Beach, Chesapeake & Suffolk
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2>Contact Hampton Roads Porta Potty</h2>
            
            <div className="contact-method">
              <div className="contact-icon">📞</div>
              <div>
                <h3>Call or Text</h3>
                <a href="tel:757-XXX-XXXX" className="contact-link">
                  (757) XXX-XXXX
                </a>
                <p>Fastest way to get a quote - we answer 24/7</p>
              </div>
            </div>

            <div className="contact-method">
              <div className="contact-icon">⏰</div>
              <div>
                <h3>Business Hours</h3>
                <p>
                  <strong>Monday - Friday:</strong> 7:00 AM - 7:00 PM<br />
                  <strong>Saturday:</strong> 8:00 AM - 5:00 PM<br />
                  <strong>Sunday:</strong> Emergency service only<br />
                  <strong>24/7 Emergency:</strong> Always available
                </p>
              </div>
            </div>

            <div className="contact-method">
              <div className="contact-icon">📍</div>
              <div>
                <h3>Service Area</h3>
                <p>
                  Norfolk, Virginia Beach, Chesapeake, Suffolk, Portsmouth, Hampton, Newport News & surrounding Hampton Roads areas
                </p>
              </div>
            </div>

            <div className="contact-method">
              <div className="contact-icon">✉️</div>
              <div>
                <h3>Email</h3>
                <a href="mailto:info@example.com" className="contact-link">
                  info@hamptonroadsportapotty.com
                </a>
                <p>For non-urgent inquiries and quotes</p>
              </div>
            </div>

            <div className="why-call-box">
              <h3>Why Call Instead of a Quote Form?</h3>
              <ul>
                <li>✓ Instant answers to your questions</li>
                <li>✓ Immediate same-day delivery confirmation</li>
                <li>✓ Custom quote based on your exact needs</li>
                <li>✓ Talk to the owner, not a call center</li>
                <li>✓ Book your delivery on the spot</li>
              </ul>
            </div>
          </div>

          <div className="quote-form-section">
            <div className="quote-form-card">
              <h3>Request a Written Quote</h3>
              <p className="form-note">
                Need a written quote for your records? Fill out this form and we'll email you a detailed quote within 2 hours during business hours.
              </p>
              <form className="quote-form">
                <div className="form-group">
                  <label>Name *</label>
                  <input type="text" required placeholder="Your full name" />
                </div>

                <div className="form-group">
                  <label>Phone *</label>
                  <input type="tel" required placeholder="(757) XXX-XXXX" />
                </div>

                <div className="form-group">
                  <label>Email *</label>
                  <input type="email" required placeholder="your@email.com" />
                </div>

                <div className="form-group">
                  <label>City/Location *</label>
                  <select required>
                    <option value="">Select city...</option>
                    <option value="norfolk">Norfolk</option>
                    <option value="virginia-beach">Virginia Beach</option>
                    <option value="chesapeake">Chesapeake</option>
                    <option value="suffolk">Suffolk</option>
                    <option value="other">Other Hampton Roads</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Type of Project *</label>
                  <select required>
                    <option value="">Select...</option>
                    <option value="construction">Construction Site</option>
                    <option value="event">Event / Wedding</option>
                    <option value="emergency">Emergency Rental</option>
                    <option value="long-term">Long-Term Rental</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Number of Units Needed</label>
                  <input type="number" placeholder="How many porta potties?" />
                </div>

                <div className="form-group">
                  <label>Rental Start Date *</label>
                  <input type="date" required />
                </div>

                <div className="form-group">
                  <label>Rental Duration</label>
                  <select>
                    <option value="1-3-days">1-3 Days</option>
                    <option value="1-week">1 Week</option>
                    <option value="2-weeks">2 Weeks</option>
                    <option value="1-month">1 Month</option>
                    <option value="3-months">3+ Months</option>
                    <option value="not-sure">Not Sure</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Additional Details</label>
                  <textarea rows="4" placeholder="Tell us more about your project, special requirements, site access, etc."></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-large">
                  Send Quote Request
                </button>

                <p className="form-disclaimer">
                  Or call <a href="tel:757-XXX-XXXX">(757) XXX-XXXX</a> now for instant quote and same-day delivery
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-gray">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          
          <div className="faq-list">
            <div className="faq-item-contact">
              <h3>What information do I need for a quote?</h3>
              <p>
                We need: your city/delivery location, number of units, rental start date, and approximate duration. 
                If you're not sure how many units you need, just tell us about your project and we'll recommend the right amount.
              </p>
            </div>

            <div className="faq-item-contact">
              <h3>How quickly can you deliver?</h3>
              <p>
                Same-day delivery is available across Norfolk, Virginia Beach, Chesapeake, and Suffolk when you call before noon. 
                For guaranteed morning delivery, book at least one day in advance.
              </p>
            </div>

            <div className="faq-item-contact">
              <h3>Do you require a deposit?</h3>
              <p>
                Payment terms vary by rental type. Short-term event rentals typically require payment upfront. 
                Long-term construction rentals can be billed weekly or monthly. We'll discuss payment when you call for a quote.
              </p>
            </div>

            <div className="faq-item-contact">
              <h3>Can you deliver to my address?</h3>
              <p>
                We serve all of Norfolk, Virginia Beach, Chesapeake, Suffolk, and surrounding Hampton Roads areas. 
                Call with your address and we'll confirm delivery availability and any potential access considerations.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
