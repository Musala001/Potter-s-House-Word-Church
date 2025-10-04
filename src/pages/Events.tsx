import "./Events.css";

export default function Events() {
  const events = [
    {
      title: "Bible Study",
      date: "Oct 10, 2025",
      time: "6:00 PM",
      location: "Church Hall",
      description: "Join us for an evening of deep biblical study and discussion. All are welcome to grow in faith and understanding.",
      category: "Study"
    },
    {
      title: "Youth Outreach",
      date: "Oct 15, 2025",
      time: "4:00 PM",
      location: "Community Center",
      description: "Special event for our youth with games, worship, and meaningful conversations about faith in today's world.",
      category: "Youth"
    },
    {
      title: "Charity Drive",
      date: "Oct 20, 2025",
      time: "10:00 AM",
      location: "Main Church",
      description: "Annual charity drive to support local families in need. Bring non-perishable food items and clothing.",
      category: "Outreach"
    },
    {
      title: "Sunday Worship",
      date: "Every Sunday",
      time: "9:00 AM & 11:00 AM",
      location: "Main Sanctuary",
      description: "Join our community for uplifting worship, inspiring messages, and fellowship.",
      category: "Worship"
    },
    {
      title: "Prayer Meeting",
      date: "Every Wednesday",
      time: "7:00 PM",
      location: "Prayer Room",
      description: "Midweek prayer gathering for spiritual renewal and intercession for our community.",
      category: "Prayer"
    },
    {
      title: "Men's Fellowship",
      date: "Oct 25, 2025",
      time: "6:30 PM",
      location: "Fellowship Hall",
      description: "Monthly gathering for men to connect, share, and grow together in faith and brotherhood.",
      category: "Fellowship"
    }
  ];

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      "Study": "#3498db",
      "Youth": "#e74c3c",
      "Outreach": "#2ecc71",
      "Worship": "#9b59b6",
      "Prayer": "#f39c12",
      "Fellowship": "#1abc9c"
    };
    return colors[category] || "#7f8c8d";
  };

  return (
    <div className="events-page">
      {/* Hero Section */}
      <section className="events-hero">
        <div className="hero-content">
          <h1>Church Events</h1>
          <p className="hero-subtitle">Join us for worship, fellowship, and community events</p>
        </div>
      </section>

      <div className="events-container">
        {/* Upcoming Events */}
        <section className="events-section">
          <div className="section-header">
            <h2>Upcoming Events</h2>
            <p>Stay connected with our church community through these upcoming gatherings</p>
          </div>

          <div className="events-grid">
            {events.map((event, index) => (
              <div key={index} className="event-card">
                <div 
                  className="event-category"
                  style={{ backgroundColor: getCategoryColor(event.category) }}
                >
                  {event.category}
                </div>
                <div className="event-content">
                  <h3 className="event-title">{event.title}</h3>
                  <p className="event-description">{event.description}</p>
                  
                  <div className="event-details">
                    <div className="detail-item">
                      <span className="detail-icon">📅</span>
                      <span className="detail-text">{event.date}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-icon">⏰</span>
                      <span className="detail-text">{event.time}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-icon">📍</span>
                      <span className="detail-text">{event.location}</span>
                    </div>
                  </div>

                  <button 
                    className="event-button"
                    onClick={() => alert(`Added ${event.title} to your calendar!`)}
                  >
                    Add to Calendar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Regular Schedule */}
        <section className="regular-schedule">
          <div className="section-header">
            <h2>Regular Schedule</h2>
            <p>Our weekly services and regular gatherings</p>
          </div>
          <div className="schedule-cards">
            <div className="schedule-card">
              <h3>Sunday Services</h3>
              <div className="schedule-times">
                <p>Morning Worship: <strong>9:00 AM</strong></p>
                <p>Main Service: <strong>11:00 AM</strong></p>
              </div>
            </div>
            <div className="schedule-card">
              <h3>Midweek Gatherings</h3>
              <div className="schedule-times">
                <p>Prayer Meeting: <strong>Wednesday, 7:00 PM</strong></p>
                <p>Bible Study: <strong>Thursday, 6:00 PM</strong></p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="events-cta">
          <div className="cta-content">
            <h2>Have an Event Idea?</h2>
            <p>We're always looking for new ways to serve our community. Share your ideas with us!</p>
            <button 
              className="cta-button"
              onClick={() => alert("Redirecting to contact form...")}
            >
              Suggest an Event
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}