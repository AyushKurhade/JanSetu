
import { Link } from 'react-router-dom';
import './Signup.css';

function Signup() {
  return (
    <main className="login-page">

      {/* Left branding section */}
      <section className="login-visual">
        <div className="login-visual-content">

          <img
            src="/images/jansetu-logo.png"
            alt="JanSetu"
            className="login-logo"
          />

          <div className="login-visual-text">
            <p className="login-eyebrow">
              JOIN YOUR COMMUNITY
            </p>

            <h1>
              Be the voice.
              <br />
              Create the change.
            </h1>

            <p>
              Join JanSetu to report civic issues, stay
              connected with your neighbourhood and
              contribute to meaningful change.
            </p>
          </div>

          <p className="login-visual-footer">
            Together, we can make our neighbourhood better.
          </p>

        </div>
      </section>

      {/* Right registration section */}
      <section className="login-form-section">

        <div className="login-form-container">

          <div className="login-heading">
            <p className="login-welcome">GET STARTED</p>

            <h2>Create your account</h2>

            <p>
              Register with JanSetu and become part of
              your community.
            </p>
          </div>

          <form className="login-form">

            <div className="login-field">
              <label htmlFor="fullName">Full name</label>

              <input
                type="text"
                id="fullName"
                placeholder="Enter your full name"
                autoComplete="name"
              />
            </div>

            <div className="login-field">
              <label htmlFor="signupEmail">Email address</label>

              <input
                type="email"
                id="signupEmail"
                placeholder="Enter your email address"
                autoComplete="email"
              />
            </div>

            <div className="login-field">
              <label htmlFor="mobile">Mobile number</label>

              <input
                type="tel"
                id="mobile"
                placeholder="Enter your mobile number"
                autoComplete="tel"
              />
            </div>

            <div className="login-field">
              <label htmlFor="signupPassword">Password</label>

              <input
                type="password"
                id="signupPassword"
                placeholder="Create a password"
                autoComplete="new-password"
              />
            </div>

            <div className="login-field">
              <label htmlFor="confirmPassword">
                Confirm password
              </label>

              <input
                type="password"
                id="confirmPassword"
                placeholder="Re-enter your password"
                autoComplete="new-password"
              />
            </div>

            <button type="submit" className="login-submit-btn">
              Create Account
              <span aria-hidden="true"> →</span>
            </button>

          </form>

          <p className="login-signup-text">
            Already have an account?
            {' '}
            <Link to="/login">Login</Link>
          </p>

          <p className="login-security-note">
            Your information is used to manage your JanSetu account.
          </p>

        </div>

      </section>

    </main>
  );
}

export default Signup;
