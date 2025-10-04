import HeroBanner from "../components/HeroBanner";
import EventCard from "../components/EventCard";
import "./Home.css";

export default function Home() {
  const upcomingEvents = [
    {
      title: "Bible Study",
      date: "Oct 10, 2025",
      time: "6:00 PM",
      location: "Church Hall",
    },
    {
      title: "Youth Outreach",
      date: "Oct 15, 2025",
      time: "4:00 PM",
      location: "Community Center",
    },
    {
      title: "Charity Drive",
      date: "Oct 20, 2025",
      time: "10:00 AM",
      location: "Main Church",
    },
  ];

  return (
    <div className="home-page">
      <HeroBanner />

      {/* Service Times */}
      <section className="home-section services">
        <div className="section-content">
          <h2>Service Times</h2>
          <p className="service-times">Sunday: 9am & 11am | Wednesday Prayer: 7pm</p>
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019908630126!2d-122.419415!3d37.774929!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858153d0244a7b%3A0x2a8e0a1b2c39f2a1!2sSan+Francisco!5e0!3m2!1sen!2sus!4v1696100804103!5m2!1sen!2sus"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              title="Muduluni"
            ></iframe>
          </div>
        </div>
      </section>

      {/* About Us Snippet */}
      <section className="home-section about-snippet">
        <div className="section-content">
          <h2>About Our Church</h2>
          <p className="about-text">
          Potter's House Word Church is a welcoming community growing in faith, love, and service.
            <a href="/about" className="learn-more-link"> Learn more about our mission</a>
          </p>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="home-section events">
        <div className="section-content">
          <h2>Upcoming Events</h2>
          <div className="events-list">
            {upcomingEvents.map((event, i) => (
              <EventCard
                key={i}
                title={event.title}
                date={event.date}
                time={event.time}
                location={event.location}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Donate Button */}
      <section className="home-section donate-section">
        <div className="section-content">
          <h2>Support Our Mission</h2>
          <p className="donate-text">Your generosity helps us serve the community</p>
          <button className="donate-btn" onClick={() => alert("Redirecting to donation page...")}>
            Donate Now
          </button>
        </div>
      </section>
    </div>
  );
}