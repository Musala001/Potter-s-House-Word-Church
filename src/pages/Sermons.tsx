import "./Sermons.css";

export default function Sermons() {
  const sermons = [
    { 
      title: "Faith and Hope", 
      date: "Sept 20, 2025", 
      preacher: "Pastor Charles Mudau",
      duration: "45:22",
      series: "Foundations of Faith",
      description: "Exploring the fundamental principles of faith and how hope sustains us through life's challenges.",
      video: "#",
      audio: "#",
      notes: "#"
    },
    { 
      title: "Love Thy Neighbor", 
      date: "Sept 27, 2025", 
      preacher: "Pastor Charles Mudau",
      duration: "38:15",
      series: "Relationships in Christ",
      description: "Understanding Christ's command to love our neighbors and practical ways to live this out daily.",
      video: "#",
      audio: "#",
      notes: "#"
    },
    { 
      title: "The Power of Prayer", 
      date: "Oct 4, 2025", 
      preacher: "Pastor Charles Mudau",
      duration: "52:08",
      series: "Spiritual Disciplines",
      description: "Discovering the transformative power of prayer and how to develop a deeper prayer life.",
      video: "#",
      audio: "#",
      notes: "#"
    },
    { 
      title: "Walking in Grace", 
      date: "Oct 11, 2025", 
      preacher: "Guest Speaker",
      duration: "41:33",
      series: "God's Amazing Grace",
      description: "Learning to receive and extend God's grace in our daily lives and relationships.",
      video: "#",
      audio: "#",
      notes: "#"
    },
    { 
      title: "The Fruit of the Spirit", 
      date: "Oct 18, 2025", 
      preacher: "Pastor Charles Mudau",
      duration: "47:19",
      series: "Spiritual Growth",
      description: "Examining the nine fruits of the Spirit and how to cultivate them in our character.",
      video: "#",
      audio: "#",
      notes: "#"
    },
    { 
      title: "Overcoming Fear", 
      date: "Oct 25, 2025", 
      preacher: "Pastor Charles Mudau",
      duration: "39:47",
      series: "Victorious Living",
      description: "Biblical strategies for overcoming fear and anxiety through faith in God's promises.",
      video: "#",
      audio: "#",
      notes: "#"
    }
  ];

  const series = ["All Series", "Foundations of Faith", "Relationships in Christ", "Spiritual Disciplines", "God's Amazing Grace", "Spiritual Growth", "Victorious Living"];

  return (
    <div className="sermons-page">
      {/* Hero Section */}
      <section className="sermons-hero">
        <div className="hero-content">
          <h1>Weekly Sermons</h1>
          <p className="hero-subtitle">Watch, listen, and grow with our latest messages</p>
        </div>
      </section>

      <div className="sermons-container">
        {/* Filters and Search */}
        <section className="sermons-filters">
          <div className="filters-container">
            <div className="search-box">
              <input 
                type="text" 
                placeholder="Search sermons..." 
                className="search-input"
              />
              <span className="search-icon">🔍</span>
            </div>
            
            <div className="filter-group">
              <label className="filter-label">Filter by Series:</label>
              <select className="series-filter">
                {series.map((seriesName, index) => (
                  <option key={index} value={seriesName}>{seriesName}</option>
                ))}
              </select>
            </div>

            <div className="sort-group">
              <label className="sort-label">Sort by:</label>
              <select className="sort-filter">
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="series">Series</option>
              </select>
            </div>
          </div>
        </section>

        {/* Sermons Grid */}
        <section className="sermons-section">
          <div className="section-header">
            <h2>Recent Messages</h2>
            <p>Explore our library of sermons to deepen your faith and understanding</p>
          </div>

          <div className="sermons-grid">
            {sermons.map((sermon, index) => (
              <div key={index} className="sermon-card">
                <div className="sermon-image">
                  <div className="sermon-overlay">
                    <button className="play-button" onClick={() => alert(`Playing: ${sermon.title}`)}>
                      ▶
                    </button>
                  </div>
                  <div className="sermon-duration">{sermon.duration}</div>
                </div>

                <div className="sermon-content">
                  <div className="sermon-series">{sermon.series}</div>
                  <h3 className="sermon-title">{sermon.title}</h3>
                  <p className="sermon-description">{sermon.description}</p>
                  
                  <div className="sermon-meta">
                    <div className="meta-item">
                      <span className="meta-icon">📅</span>
                      <span className="meta-text">{sermon.date}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-icon">👨‍💼</span>
                      <span className="meta-text">{sermon.preacher}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-icon">⏱️</span>
                      <span className="meta-text">{sermon.duration}</span>
                    </div>
                  </div>

                  <div className="sermon-actions">
                    <button 
                      className="action-btn primary"
                      onClick={() => alert(`Playing video: ${sermon.title}`)}
                    >
                      <span className="btn-icon">🎥</span>
                      Watch Video
                    </button>
                    <button 
                      className="action-btn secondary"
                      onClick={() => alert(`Downloading audio: ${sermon.title}`)}
                    >
                      <span className="btn-icon">🎵</span>
                      Listen
                    </button>
                    <button 
                      className="action-btn outline"
                      onClick={() => alert(`Downloading notes: ${sermon.title}`)}
                    >
                      <span className="btn-icon">📝</span>
                      Notes
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Series Section */}
        <section className="series-section">
          <div className="section-header">
            <h2>Sermon Series</h2>
            <p>Explore messages by topic and series</p>
          </div>

          <div className="series-grid">
            <div className="series-card">
              <h3>Foundations of Faith</h3>
              <p>Building a strong spiritual foundation</p>
              <span className="sermon-count">4 sermons</span>
            </div>
            <div className="series-card">
              <h3>Relationships in Christ</h3>
              <p>Building godly relationships</p>
              <span className="sermon-count">3 sermons</span>
            </div>
            <div className="series-card">
              <h3>Spiritual Disciplines</h3>
              <p>Growing through spiritual practices</p>
              <span className="sermon-count">5 sermons</span>
            </div>
            <div className="series-card">
              <h3>Victorious Living</h3>
              <p>Overcoming life's challenges</p>
              <span className="sermon-count">6 sermons</span>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="sermons-cta">
          <div className="cta-content">
            <h2>Never Miss a Message</h2>
            <p>Subscribe to our podcast and get new sermons delivered automatically</p>
            <div className="cta-actions">
              <button 
                className="cta-button primary"
                onClick={() => alert("Redirecting to podcast subscription...")}
              >
                Subscribe to Podcast
              </button>
              <button 
                className="cta-button secondary"
                onClick={() => alert("Opening YouTube channel...")}
              >
                YouTube Channel
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}