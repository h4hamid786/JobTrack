import { Link } from "react-router-dom";
import "../assets/Home.css";

function Home() {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">

          <span className="hero-badge">
            Your Career Journey, Organized
          </span>

          <h1>
            Manage Your Job Search
            <span> Smarter & Faster</span>
          </h1>

          <p>
            Keep all your job applications in one place.
            Track application statuses, manage interviews,
            organize opportunities, and take control of
            your career journey with JobTrack.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">
              Get Started Free
            </Link>

            <Link to="/login" className="secondary-btn">
              Login to Dashboard
            </Link>
          </div>

          <div className="hero-note">
            Simple. Organized. Productive.
          </div>

        </div>

        <div className="hero-visual">
          <div className="dashboard-preview">

            <div className="preview-header">
              <h3>Application Overview</h3>
              <span>My Dashboard</span>
            </div>

            <div className="preview-stats">

              <div className="preview-card">
                <span>Total Applications</span>
                <h2>24</h2>
                <small>All tracked jobs</small>
              </div>

              <div className="preview-card">
                <span>Interviews</span>
                <h2>08</h2>
                <small>Interview opportunities</small>
              </div>

              <div className="preview-card">
                <span>Offers</span>
                <h2>03</h2>
                <small>Potential opportunities</small>
              </div>

            </div>

            <div className="preview-list">
              <h3>Recent Applications</h3>

              <div className="preview-item">
                <div>
                  <strong>Frontend Developer</strong>
                  <p>Google</p>
                </div>
                <span className="status interview">Interview</span>
              </div>

              <div className="preview-item">
                <div>
                  <strong>MERN Stack Developer</strong>
                  <p>Amazon</p>
                </div>
                <span className="status pending">Applied</span>
              </div>

              <div className="preview-item">
                <div>
                  <strong>Software Engineer</strong>
                  <p>Microsoft</p>
                </div>
                <span className="status selected">Offer</span>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">

        <div className="section-heading">
          <span>FEATURES</span>
          <h2>Everything You Need to Manage Your Job Search</h2>
          <p>
            Stay organized and never lose track of an opportunity.
          </p>
        </div>

        <div className="features-grid">

          <div className="feature-card">
            <div className="feature-icon">📋</div>
            <h3>Track Applications</h3>
            <p>
              Store company names, job titles, locations,
              job links, and application details in one place.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Monitor Progress</h3>
            <p>
              Keep track of applied, interview, offer,
              rejected, and other application statuses.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <h3>Manage Interviews</h3>
            <p>
              Organize your job opportunities and keep
              important application information accessible.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔐</div>
            <h3>Secure Account</h3>
            <p>
              Access your personal job application records
              through your own authenticated account.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Save Time</h3>
            <p>
              Avoid managing applications through scattered
              spreadsheets, notes, and bookmarks.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Stay Focused</h3>
            <p>
              Keep your career goals organized and focus
              on finding the right opportunity.
            </p>
          </div>

        </div>
      </section>

      {/* How It Works */}
      <section className="how-section">

        <div className="section-heading">
          <span>HOW IT WORKS</span>
          <h2>Start Tracking in Three Simple Steps</h2>
          <p>
            Get started with JobTrack and organize your job search.
          </p>
        </div>

        <div className="steps-grid">

          <div className="step-card">
            <div className="step-number">01</div>
            <h3>Create Your Account</h3>
            <p>
              Register for free and access your personal dashboard.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">02</div>
            <h3>Add Job Applications</h3>
            <p>
              Save company details, job descriptions,
              application links, and other information.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">03</div>
            <h3>Track Your Progress</h3>
            <p>
              Update application statuses and monitor
              your career opportunities.
            </p>
          </div>

        </div>

      </section>

      {/* CTA Section */}
      <section className="cta-section">

        <h2>Ready to Take Control of Your Job Search?</h2>

        <p>
          Stop losing track of opportunities.
          Start organizing your applications today with JobTrack.
        </p>

        <Link to="/register" className="cta-button">
          Create Your Free Account →
        </Link>

      </section>

    </div>
  );
}

export default Home;
