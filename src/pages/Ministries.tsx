import "./Ministries.css";

export default function Ministries() {
  const ministries = [
    { 
      name: "Youth Ministry", 
      leader: "Jane Doe",
      description: "Engaging our younger generation with dynamic programs, worship, and biblical teaching tailored for youth.",
      icon: "👨‍👩‍👧‍👦",
      meetingTime: "Fridays, 6:00 PM",
      contact: "youth@church.org"
    },
    { 
      name: "Women's Ministry", 
      leader: "Mary Smith",
      description: "A supportive community for women to grow in faith, build relationships, and serve together.",
      icon: "🙋‍♀️",
      meetingTime: "Tuesdays, 10:00 AM",
      contact: "women@church.org"
    },
    { 
      name: "Music Ministry", 
      leader: "John Music",
      description: "Leading worship through music and arts, using our gifts to glorify God and uplift the congregation.",
      icon: "🎵",
      meetingTime: "Thursdays, 7:00 PM",
      contact: "music@church.org"
    },
    { 
      name: "Outreach Programs", 
      leader: "Paul Outreach",
      description: "Serving our local community through various outreach initiatives and charity work.",
      icon: "🤝",
      meetingTime: "Saturdays, 9:00 AM",
      contact: "outreach@church.org"
    },
    { 
      name: "Men's Fellowship", 
      leader: "Robert Johnson",
      description: "Building strong Christian men through fellowship, accountability, and service projects.",
      icon: "👨‍💼",
      meetingTime: "Mondays, 7:00 PM",
      contact: "men@church.org"
    },
    { 
      name: "Children's Ministry", 
      leader: "Sarah Thompson",
      description: "Nurturing children's faith through age-appropriate teaching, activities, and worship.",
      icon: "👶",
      meetingTime: "Sundays, 10:30 AM",
      contact: "children@church.org"
    }
  ];

  return (
    <div className="ministries-page">
      {/* Hero Section */}
      <section className="ministries-hero">
        <div className="hero-content">
          <h1>Church Ministries</h1>
          <p className="hero-subtitle">Discover your place to serve and grow in our church community</p>
        </div>
      </section>

      <div className="ministries-container">
        {/* Ministries Grid */}
        <section className="ministries-section">
          <div className="section-header">
            <h2>Our Ministries</h2>
            <p>Find your calling and connect with others who share your passion for service</p>
          </div>

          <div className="ministries-grid">
            {ministries.map((ministry, index) => (
              <div key={index} className="ministry-card">
                <div className="ministry-icon">{ministry.icon}</div>
                <div className="ministry-content">
                  <h3 className="ministry-name">{ministry.name}</h3>
                  <p className="ministry-description">{ministry.description}</p>
                  
                  <div className="ministry-details">
                    <div className="detail-row">
                      <span className="detail-label">Leader:</span>
                      <span className="detail-value">{ministry.leader}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Meets:</span>
                      <span className="detail-value">{ministry.meetingTime}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Contact:</span>
                      <span className="detail-value email">{ministry.contact}</span>
                    </div>
                  </div>

                  <div className="ministry-actions">
                    <button 
                      className="join-button"
                      onClick={() => alert(`Thank you for your interest in ${ministry.name}! We'll contact you soon.`)}
                    >
                      Join Ministry
                    </button>
                    <button 
                      className="info-button"
                      onClick={() => alert(`More information about ${ministry.name} coming soon!`)}
                    >
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="ministry-cta">
          <div className="cta-content">
            <div className="cta-text">
              <h2>Ready to Get Involved?</h2>
              <p>Whether you're looking to join a ministry or start a new one, we'd love to help you find your place to serve.</p>
              <div className="cta-stats">
                <div className="stat">
                  <div className="stat-number">6+</div>
                  <div className="stat-label">Active Ministries</div>
                </div>
                <div className="stat">
                  <div className="stat-number">50+</div>
                  <div className="stat-label">Volunteers</div>
                </div>
                <div className="stat">
                  <div className="stat-number">Weekly</div>
                  <div className="stat-label">Meetings & Events</div>
                </div>
              </div>
            </div>
            <div className="cta-actions">
              <button 
                className="cta-button primary"
                onClick={() => alert("Redirecting to volunteer form...")}
              >
                Volunteer Today
              </button>
              <button 
                className="cta-button secondary"
                onClick={() => alert("Redirecting to contact form...")}
              >
                Contact Pastors
              </button>
            </div>
          </div>
        </section>

        {/* Ministry Values */}
        <section className="values-section">
          <div className="section-header">
            <h2>Our Ministry Values</h2>
            <p>The principles that guide everything we do</p>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <h4>Service</h4>
              <p>Using our gifts to serve God and others with humility and love</p>
            </div>
            <div className="value-card">
              <h4>Community</h4>
              <p>Building meaningful relationships and supporting one another</p>
            </div>
            <div className="value-card">
              <h4>Growth</h4>
              <p>Helping each other grow in faith, knowledge, and character</p>
            </div>
            <div className="value-card">
              <h4>Outreach</h4>
              <p>Extending God's love beyond our church walls</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}