import "./HeroBanner.css";

export default function HeroBanner() {
  const scrollToServices = () => {
    const servicesSection = document.getElementById("services");
    servicesSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span>Welcome to Our Church</span>
          </div>
          <h1 className="hero-title">
            Potter's House Word 
            <span className="highlight"> Church</span>
          </h1>
          <p className="hero-subtitle">
            A welcoming community growing together in faith, love, and service. 
            Join us as we seek God's purpose for our lives.
          </p>
          
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-number">30+</div>
              <div className="stat-label">Years Serving</div>
            </div>
            <div className="stat">
              <div className="stat-number">200+</div>
              <div className="stat-label">Members</div>
            </div>
            <div className="stat">
              <div className="stat-number">5+</div>
              <div className="stat-label">Ministries</div>
            </div>
          </div>

          <div className="hero-actions">
            <button className="hero-btn primary" onClick={scrollToServices}>
              Join Us This Sunday
            </button>
            <button 
              className="hero-btn secondary"
              onClick={() => alert("Redirecting to online service...")}
            >
              Watch Online
            </button>
          </div>

          <div className="hero-info">
            <div className="info-item">
              <span className="info-icon">📅</span>
              <div className="info-text">
                <strong>Sunday Services</strong>
                <span>9:00 AM & 11:00 AM</span>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">📍</span>
              <div className="info-text">
                <strong>Location</strong>
                <span>Kutama Muduluni Village</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-container">
            <img 
              src="/potter1.jpg" 
              alt="Potter's House Word Church congregation worshiping together" 
              className="main-image"
            />
            <div className="image-overlay"></div>
            
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <span>Scroll to explore</span>
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
}