
import { Link } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import './Hero.css';

function Hero() {
  return (
    <section className="js-hero">
      <Container fluid="xl">
        <div className="js-hero-layout">

          <div className="js-hero-content">
            <p className="js-hero-eyebrow">
              A platform for stronger communities
            </p>

            <h1>
              Your neighbourhood.
              <br />
              Your voice.
              <br />
              <span>A better community.</span>
            </h1>

            <p className="js-hero-description">
              See a broken road, overflowing garbage or a leaking
              water pipeline? Report the problem and follow its
              progress with JanSetu.
            </p>

            <div className="js-hero-actions">
              <Link
                to="/report"
                className="btn js-hero-primary"
              >
                Report an Issue <span aria-hidden="true">→</span>
              </Link>

              <Link
                to="/community"
                className="btn js-hero-secondary"
              >
                Explore Local Updates
              </Link>
            </div>

            <p className="js-hero-note">
              Your neighbourhood matters. Make your voice count.
            </p>
          </div>

          <div className="js-hero-image">
            <img
              src="/images/community-street.jpg"
              alt="An Indian neighbourhood street"
            />

            <div className="js-image-caption">
              <span>01 / COMMUNITY</span>
              <span>Better places begin with local action</span>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}

export default Hero;
