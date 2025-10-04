import "./About.css";

export default function About() {
  return (
    <div className="about-page">
      <div className="page-container">
        {/* Hero Section */}
        <section className="about-hero">
          <div className="hero-content">
            <h1>About Our Church</h1>
            <p className="hero-subtitle">
              Serving the community with faith, love, and compassion since 1990
            </p>
          </div>
        </section>

        {/* Main Content */}
        <div className="about-content">
          <section className="about-section">
            <div className="section-content">
              <h2>Our Mission & Vision</h2>
              <p className="mission-text">
              Potter's House Word Church has been serving the community since 1990. Our mission is to grow in faith, love, and community. Our vision is to be a beacon of hope and spiritual guidance for everyone seeking God's love and truth.
              </p>
            </div>
          </section>

          {/* Pastor's Message */}
          <section className="about-section pastor-message">
            <div className="section-content">
              <div className="pastor-card">
                <h2>Pastor's Message</h2>
                <blockquote>
                  "Welcome to our church! We hope you find peace, friendship, and spiritual growth here. Our doors are open to everyone seeking to deepen their relationship with God and connect with a loving community."
                </blockquote>
                <cite>– Pastor Charles Mudau</cite>
              </div>
            </div>
          </section>

          {/* Core Beliefs */}
          <section className="about-section beliefs">
            <div className="section-content">
              <h2>Our Core Beliefs</h2>
              <div className="beliefs-grid">
                <div className="belief-card">
                  <div className="belief-icon">✝️</div>
                  <h3>Faith in God</h3>
                  <p>We believe in the Holy Trinity and the salvation through Jesus Christ.</p>
                </div>
                <div className="belief-card">
                  <div className="belief-icon">❤️</div>
                  <h3>Love for Others</h3>
                  <p>Showing Christ's love through compassion, care, and community service.</p>
                </div>
                <div className="belief-card">
                  <div className="belief-icon">🤝</div>
                  <h3>Community Outreach</h3>
                  <p>Actively serving and supporting our local community and beyond.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Gallery */}
          <section className="about-section gallery-section">
            <div className="section-content">
              <h2>Church Life</h2>
              <p className="gallery-description">Experience the warmth and joy of our church community</p>
              <div className="gallery">
                <div className="gallery-item">
                  <img src="/church1.jpg" alt="Church building and sanctuary" />
                </div>
                <div className="gallery-item">
                  <img src="/church2.jpg" alt="Our congregation worshiping together" />
                </div>
                <div className="gallery-item">
                  <img src="/church3.jpg" alt="Community events and gatherings" />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}