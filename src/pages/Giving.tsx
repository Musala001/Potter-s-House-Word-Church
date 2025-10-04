import { useState } from "react";
import "./Giving.css";

export default function Giving() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [donationType, setDonationType] = useState("one-time");
  const [paymentMethod, setPaymentMethod] = useState("card");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ name, email, amount, message, donationType, paymentMethod });
    alert("Thank you for your generous donation! We appreciate your support.");
    setName("");
    setEmail("");
    setAmount("");
    setMessage("");
    setDonationType("one-time");
    setPaymentMethod("card");
  };

  const quickAmounts = [50, 100, 250, 500, 1000];

  return (
    <div className="giving-page">
      {/* Hero Section */}
      <section className="giving-hero">
        <div className="hero-content">
          <h1>Support Our Mission</h1>
          <p className="hero-subtitle">Your generosity enables us to serve our community and spread God's love</p>
        </div>
      </section>

      <div className="giving-container">
        <div className="giving-content">
          {/* Donation Form */}
          <section className="donation-section">
            <div className="section-header">
              <h2>Make a Donation</h2>
              <p>Every contribution makes a difference in our ministry</p>
            </div>

            <form className="donation-form" onSubmit={handleSubmit}>
              {/* Donation Type */}
              <div className="form-group">
                <label className="form-label">Donation Type</label>
                <div className="donation-type-toggle">
                  <button
                    type="button"
                    className={`toggle-option ${donationType === "one-time" ? "active" : ""}`}
                    onClick={() => setDonationType("one-time")}
                  >
                    One-Time Gift
                  </button>
                  <button
                    type="button"
                    className={`toggle-option ${donationType === "monthly" ? "active" : ""}`}
                    onClick={() => setDonationType("monthly")}
                  >
                    Monthly Support
                  </button>
                </div>
              </div>

              {/* Personal Information */}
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
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              {/* Donation Amount */}
              <div className="form-group">
                <label className="form-label">
                  Donation Amount *
                </label>
                <div className="quick-amounts">
                  {quickAmounts.map((quickAmount) => (
                    <button
                      key={quickAmount}
                      type="button"
                      className={`amount-option ${amount === quickAmount.toString() ? "selected" : ""}`}
                      onClick={() => setAmount(quickAmount.toString())}
                    >
                      R{quickAmount}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter custom amount"
                  min="1"
                />
              </div>

              {/* Payment Method */}
              <div className="form-group">
                <label className="form-label">Payment Method</label>
                <div className="payment-methods">
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === "card"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span className="payment-label">
                      <span className="payment-icon">💳</span>
                      Credit/Debit Card
                    </span>
                  </label>
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="payment"
                      value="bank"
                      checked={paymentMethod === "bank"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span className="payment-label">
                      <span className="payment-icon">🏦</span>
                      Bank Transfer
                    </span>
                  </label>
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="payment"
                      value="cash"
                      checked={paymentMethod === "cash"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span className="payment-label">
                      <span className="payment-icon">💵</span>
                      Cash/Check
                    </span>
                  </label>
                </div>
              </div>

              {/* Message */}
              <div className="form-group">
                <label className="form-label">
                  Message (Optional)
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Add a note with your donation..."
                  rows={4}
                ></textarea>
              </div>

              {/* Submit Button */}
              <button type="submit" className="donate-button">
                <span className="button-text">
                  {donationType === "monthly" ? "Start Monthly Giving" : "Make Donation"}
                </span>
                <span className="button-amount">
                  {amount ? `R${amount}` : ""}
                </span>
              </button>

              <p className="security-note">
                🔒 Your donation is secure and confidential
              </p>
            </form>
          </section>

          {/* Impact Section */}
          <section className="impact-section">
            <div className="section-header">
              <h2>Your Giving Makes a Difference</h2>
              <p>See how your generosity impacts our community</p>
            </div>

            <div className="impact-grid">
              <div className="impact-card">
                <div className="impact-icon">⛪</div>
                <h3>Church Operations</h3>
                <p>Supporting our daily ministries, utilities, and staff</p>
              </div>
              <div className="impact-card">
                <div className="impact-icon">🤝</div>
                <h3>Community Outreach</h3>
                <p>Feeding programs, charity events, and local missions</p>
              </div>
              <div className="impact-card">
                <div className="impact-icon">👨‍👩‍👧‍👦</div>
                <h3>Youth Programs</h3>
                <p>Children's ministry, youth groups, and education</p>
              </div>
              <div className="impact-card">
                <div className="impact-icon">🌍</div>
                <h3>Global Missions</h3>
                <p>Supporting missionaries and international projects</p>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="giving-sidebar">
          <div className="sidebar-card">
            <h3>Other Ways to Give</h3>
            <div className="giving-options">
              <div className="giving-option">
                <h4>Bank Transfer</h4>
                <p>ChurchName Ministries</p>
                <p>Account: 1234 5678 9012</p>
                <p>Branch: 123456</p>
              </div>
              <div className="giving-option">
                <h4>In Person</h4>
                <p>Bring your donation to any of our services</p>
                <p>Sunday: 9am & 11am</p>
              </div>
              <div className="giving-option">
                <h4>Volunteer</h4>
                <p>Give your time and talents to serve with us</p>
                <button className="volunteer-button">Learn More</button>
              </div>
            </div>
          </div>

          <div className="sidebar-card">
            <h3>Financial Transparency</h3>
            <p>We are committed to responsible stewardship of all donations received.</p>
            <ul className="transparency-list">
              <li>✓ Annual financial reports available</li>
              <li>✓ Independent auditing</li>
              <li>✓ Designated giving options</li>
              <li>✓ Privacy protection</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}