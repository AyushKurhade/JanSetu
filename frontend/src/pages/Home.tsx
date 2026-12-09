
import { Link } from 'react-router-dom';
import NearbyServices from '../components/NearbyServices';
import './Home.css';

function Home() {
  return (
    <main className="home-page">

      {/* Hero with full background photograph */}
      <section className="home-hero">
        <div className="home-container">

          <div className="home-hero-content">

            <p className="home-eyebrow">
              <span className="eyebrow-line"></span>
              Connecting Citizens to Solutions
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

          </div>

          <div className="home-hero-details">

            <p className="home-hero-details-description">
              Every citizen has a role in shaping better public spaces.
              Raise your concerns, follow community developments and
              stay connected with the progress happening around you.
            </p>

            <p className="home-issue-categories">
              ROADS &amp; INFRASTRUCTURE
              <span>·</span>
              WATER SUPPLY
              <span>·</span>
              WASTE MANAGEMENT
              <span>·</span>
              STREETLIGHTS
            </p>

          </div>

        </div>
      </section>

      {/* Nearby services and public facilities */}
      <NearbyServices />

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
