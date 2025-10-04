import "./Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Events", path: "/events" },
    { name: "Ministries", path: "/ministries" },
    { name: "Sermons", path: "/sermons" },
    { name: "Giving", path: "/giving" },
    { name: "Contact", path: "/contact" }
  ];

  const ministries = [
    "Youth Ministry",
    "Women's Ministry",
    "Music Ministry",
    "Outreach Programs",
    "Men's Fellowship",
    "Children's Ministry"
  ];

  const serviceTimes = [
    { day: "Sunday Worship", time: "9:00 AM & 11:00 AM" },
    { day: "Wednesday Prayer", time: "7:00 PM" },
    { day: "Bible Study", time: "Thursday 6:00 PM" }
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-main">
          {/* Church Info */}
          <div className="footer-section">
            <div className="footer-logo">
              <h3>Potter's House Word Church</h3>
            </div>
            <p className="footer-description">
              A welcoming community growing together in faith, love, and service. 
              Join us as we seek God's purpose for our lives.
            </p>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <span>Kutama Muduluni Village, Louis Trichardt</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <span>+27 123 456 789</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">✉️</span>
                <span>info@pottershouse.org</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.path} className="footer-link">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Ministries */}
          <div className="footer-section">
            <h4 className="footer-title">Ministries</h4>
            <ul className="footer-links">
              {ministries.map((ministry, index) => (
                <li key={index}>
                  <a href="/ministries" className="footer-link">{ministry}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Times */}
          <div className="footer-section">
            <h4 className="footer-title">Service Times</h4>
            <div className="service-times">
              {serviceTimes.map((service, index) => (
                <div key={index} className="service-time">
                  <span className="service-day">{service.day}</span>
                  <span className="service-hour">{service.time}</span>
                </div>
              ))}
            </div>

            {/* Social Media */}
            <div className="social-section">
              <h4 className="footer-title">Connect With Us</h4>
              <div className="social-links">
                <a href="#" className="social-link" aria-label="Facebook">
                  <span className="social-icon">📘</span>
                  <span className="social-text">Facebook</span>
                </a>
                <a href="#" className="social-link" aria-label="Instagram">
                  <span className="social-icon">📸</span>
                  <span className="social-text">Instagram</span>
                </a>
                <a href="#" className="social-link" aria-label="YouTube">
                  <span className="social-icon">🎥</span>
                  <span className="social-text">YouTube</span>
                </a>
                <a href="#" className="social-link" aria-label="WhatsApp">
                  <span className="social-icon">💬</span>
                  <span className="social-text">WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>© {currentYear} Potter's House Word Church. All rights reserved.</p>
            </div>
            
            <div className="footer-legal">
              <a href="/privacy" className="legal-link">Privacy Policy</a>
              <a href="/terms" className="legal-link">Terms of Service</a>
              <a href="/sitemap" className="legal-link">Sitemap</a>
            </div>

            <div className="footer-credit">
              <p>Built with ❤️ for our community</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}