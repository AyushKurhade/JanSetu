
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <main className="home-page">

      {/* Hero */}
      <section className="home-hero">
        <div className="home-container">

          <div className="home-hero-grid">

            {/* Left: Content */}
            <div className="home-hero-content">

              <p className="home-eyebrow">
                A platform for stronger communities
              </p>

              <h1>
                Your neighbourhood.
                <br />
                Your voice.
                <br />
                <span>A better community.</span>
              </h1>

              <p className="home-description">
                Broken roads, overflowing garbage or leaking
                water pipelines affect everyday life. Report
                local problems through JanSetu and follow
                their progress towards resolution.
              </p>

              <div className="home-actions">
                <Link to="/report" className="home-primary-btn">
                  Report an Issue
                  <span aria-hidden="true">→</span>
                </Link>

                <Link to="/community" className="home-secondary-btn">
                  Explore Local Updates
                </Link>
              </div>

              <p className="home-supporting-text">
                Better neighbourhoods begin with people who care.
              </p>

            </div>

            {/* Right: Real photography */}
            <div className="home-hero-visual">

              <img
                src="/images/community-street.jpg"
                alt="A residential neighbourhood in India"
                className="home-main-image"
              />

              <div className="home-image-caption">
                <span>LOCAL ACTION. SHARED PROGRESS.</span>
                <span>01 — COMMUNITY</span>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Civic process */}
      <section className="home-process">
        <div className="home-container">

          <div className="process-heading">
            <div>
              <p className="process-eyebrow">
                HOW JANSETU WORKS
              </p>

              <h2>
                From reporting a problem
                <br />
                to improving your neighbourhood.
              </h2>
            </div>

            <p className="process-intro">
              A simple way for citizens to raise concerns,
              stay informed and contribute to their community.
            </p>
          </div>

          <div className="process-grid">

            <div className="process-item">
              <span className="process-number">01</span>
              <h3>Report</h3>
              <p>
                Tell us about local problems such as damaged
                roads, water leakage or waste accumulation.
              </p>
            </div>

            <div className="process-item">
              <span className="process-number">02</span>
              <h3>Track</h3>
              <p>
                Follow your complaint and stay informed
                about its progress.
              </p>
            </div>

            <div className="process-item">
              <span className="process-number">03</span>
              <h3>Improve</h3>
              <p>
                Help build cleaner, safer and better-connected
                neighbourhoods through community participation.
              </p>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}

export default Home;
