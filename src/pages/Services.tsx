import "./Services.css";

export default function Services() {
  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="hero-content">
          <h1>Worship With Us</h1>
          <p className="hero-subtitle">Join our community for spiritual growth and fellowship</p>
        </div>
      </section>

      <div className="services-container">
        {/* Weekly Services */}
        <section className="service-section">
          <div className="section-header">
            <h2>Weekly Services</h2>
            <p>Regular gatherings for worship, prayer, and community</p>
          </div>
          <div className="service-cards">
            <div className="service-card">
              <div className="service-icon">⛪</div>
              <h3>Sunday Worship</h3>
              <div className="service-details">
                <p className="service-time">9:00 AM & 11:00 AM</p>
                <p className="service-desc">Join us for uplifting worship and biblical teaching</p>
              </div>
            </div>
            <div className="service-card">
              <div className="service-icon">🙏</div>
              <h3>Prayer Meeting</h3>
              <div className="service-details">
                <p className="service-time">Wednesday: 7:00 PM</p>
                <p className="service-desc">Midweek prayer and spiritual renewal</p>
              </div>
            </div>
          </div>
        </section>

        {/* Special Services */}
        <section className="service-section special-services">
          <div className="section-header">
            <h2>Special Services & Ministries</h2>
            <p>Additional services and spiritual milestones</p>
          </div>
          <div className="special-services-grid">
            <div className="special-service-item">
              <h4>Weddings & Baptisms</h4>
              <p>Celebrate life's sacred moments with our church family</p>
            </div>
            <div className="special-service-item">
              <h4>Youth Services</h4>
              <p>Engaging worship and teaching for the younger generation</p>
            </div>
            <div className="special-service-item">
              <h4>Charity & Outreach</h4>
              <p>Serving our community through various outreach programs</p>
            </div>
            <div className="special-service-item">
              <h4>Bible Studies</h4>
              <p>Small group studies for deeper spiritual growth</p>
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section className="service-section location-section">
          <div className="section-header">
            <h2>Visit Us</h2>
            <p>We're located in the heart of Muduluni village</p>
          </div>
          <div className="location-content">
            <div className="location-info">
              <h3>Church Location</h3>
              <div className="address">
                <p><strong>Address:</strong></p>
                <p>Kutama Muduluni Village</p>
                <p>Louis Trichardt, Limpopo</p>
                <p>South Africa</p>
              </div>
              <div className="contact-info">
                <p><strong>Service Times:</strong></p>
                <p>Sunday: 9am & 11am</p>
                <p>Wednesday: 7pm</p>
              </div>
            </div>
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3577.234567890123!2d29.98765432101234!3d-23.123456789012345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ec6d9876543210%3A0xabcdef123456789!2sKutama%20Muduluni%20Village%2C%20Louis%20Trichardt%2C%20South%20Africa!5e0!3m2!1sen!2sza!4v1696100804103!5m2!1sen!2sza"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                title="Church Location - Kutama Muduluni Village"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}