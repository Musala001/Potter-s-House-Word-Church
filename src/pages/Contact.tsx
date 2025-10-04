import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log({ name, email, phone, subject, message });
    alert("Thank you for your message! We'll get back to you within 24 hours.");
    
    // Reset form
    setName("");
    setEmail("");
    setPhone("");
    setSubject("");
    setMessage("");
    setIsSubmitting(false);
  };

  const contactMethods = [
    {
      icon: "📞",
      title: "Call Us",
      details: "+27 123 456 789",
      description: "Mon-Fri from 8am to 5pm"
    },
    {
      icon: "✉️",
      title: "Email Us",
      details: "info@churchname.com",
      description: "We'll respond quickly"
    },
    {
      icon: "📍",
      title: "Visit Us",
      details: "Kutama Muduluni Village",
      description: "Louis Trichardt, Limpopo"
    },
    {
      icon: "🕒",
      title: "Service Times",
      details: "Sunday: 9am & 11am",
      description: "Wednesday Prayer: 7pm"
    }
  ];

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="hero-content">
          <h1>Get In Touch</h1>
          <p className="hero-subtitle">We'd love to hear from you. Reach out with any questions or prayer requests.</p>
        </div>
      </section>

      <div className="contact-container">
        <div className="contact-content">
          {/* Contact Methods */}
          <section className="contact-methods">
            <div className="section-header">
              <h2>How to Reach Us</h2>
              <p>Multiple ways to connect with our church family</p>
            </div>

            <div className="methods-grid">
              {contactMethods.map((method, index) => (
                <div key={index} className="method-card">
                  <div className="method-icon">{method.icon}</div>
                  <h3>{method.title}</h3>
                  <p className="method-detail">{method.details}</p>
                  <p className="method-description">{method.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Contact Form & Info */}
          <div className="contact-main">
            {/* Contact Form */}
            <section className="contact-form-section">
              <div className="form-header">
                <h2>Send us a Message</h2>
                <p>Fill out the form below and we'll get back to you as soon as possible</p>
              </div>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Subject *
                    </label>
                    <select 
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="prayer">Prayer Request</option>
                      <option value="visitor">First Time Visitor</option>
                      <option value="ministry">Ministry Interest</option>
                      <option value="event">Event Information</option>
                      <option value="support">Need Support</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Message *
                  </label>
                  <textarea
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how we can help you..."
                    rows={6}
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className={`submit-button ${isSubmitting ? 'submitting' : ''}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner"></span>
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            </section>

            {/* Location & Info */}
            <section className="location-section">
              <div className="location-content">
                <h2>Visit Our Church</h2>
                
                <div className="address-info">
                  <h3>Church Location</h3>
                  <div className="address-details">
                    <p>Kutama Muduluni Village</p>
                    <p>Louis Trichardt</p>
                    <p>Limpopo Province</p>
                    <p>South Africa</p>
                  </div>
                </div>

                <div className="service-times">
                  <h3>Service Times</h3>
                  <div className="times-list">
                    <div className="time-item">
                      <span className="day">Sunday Worship:</span>
                      <span className="time">9:00 AM & 11:00 AM</span>
                    </div>
                    <div className="time-item">
                      <span className="day">Wednesday Prayer:</span>
                      <span className="time">7:00 PM</span>
                    </div>
                    <div className="time-item">
                      <span className="day">Bible Study:</span>
                      <span className="time">Thursday 6:00 PM</span>
                    </div>
                  </div>
                </div>

                <div className="emergency-contact">
                  <h3>Pastoral Emergency</h3>
                  <p>For urgent pastoral care needs outside office hours</p>
                  <p className="emergency-phone">+27 123 456 780</p>
                </div>
              </div>

              <div className="map-container">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3577.234567890123!2d29.98765432101234!3d-23.123456789012345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ec6d9876543210%3A0xabcdef123456789!2sKutama%20Muduluni%20Village%2C%20Louis%20Trichardt%2C%20South%20Africa!5e0!3m2!1sen!2sza!4v1696100804103!5m2!1sen!2sza"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  title="Church Location - Kutama Muduluni Village"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </section>
          </div>

          {/* Staff Contact */}
          <section className="staff-section">
            <div className="section-header">
              <h2>Church Leadership</h2>
              <p>Meet our pastoral team who are here to serve you</p>
            </div>

            <div className="staff-grid">
              <div className="staff-card">
                <div className="staff-avatar">👨‍💼</div>
                <h3>Pastor Charles Mudau</h3>
                <p className="staff-role">Senior Pastor</p>
                <p className="staff-contact">pastor@churchname.com</p>
                <p className="staff-phone">+27 123 456 781</p>
              </div>
              <div className="staff-card">
                <div className="staff-avatar">👩‍💼</div>
                <h3>Jane Doe</h3>
                <p className="staff-role">Youth Ministry Leader</p>
                <p className="staff-contact">youth@churchname.com</p>
                <p className="staff-phone">+27 123 456 782</p>
              </div>
              <div className="staff-card">
                <div className="staff-avatar">👨‍💼</div>
                <h3>John Music</h3>
                <p className="staff-role">Worship Director</p>
                <p className="staff-contact">music@churchname.com</p>
                <p className="staff-phone">+27 123 456 783</p>
              </div>
              <div className="staff-card">
                <div className="staff-avatar">👩‍💼</div>
                <h3>Mary Smith</h3>
                <p className="staff-role">Women's Ministry</p>
                <p className="staff-contact">women@churchname.com</p>
                <p className="staff-phone">+27 123 456 784</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}