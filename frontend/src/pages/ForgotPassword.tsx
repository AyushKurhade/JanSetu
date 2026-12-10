import { Link } from 'react-router-dom';
import './ForgotPassword.css';

function ForgotPassword() {
  return (
    <main className="login-page">
      <section className="login-visual">
        <div className="login-visual-content">
          <img
            src="/images/jansetu-logo.png"
            alt="JanSetu"
            className="login-logo"
          />

          <div className="login-visual-text">
            <p className="login-eyebrow">
              CONNECTING CITIZENS TO SOLUTIONS
            </p>

            <h1>
              Your neighbourhood.
              <br />
              Your voice.
              <br />
              A better community.
            </h1>

            <p>
              Be a part of the change. Connect with your
              community and help build better public spaces.
            </p>
          </div>

          <p className="login-visual-footer">
            Together, we can make our neighbourhood better.
          </p>
        </div>
      </section>

      <section className="login-form-section">
        <div className="login-form-container">

          <div className="login-heading">
            <p className="login-welcome">ACCOUNT RECOVERY</p>

            <h2>Forgot password?</h2>

            <p>
              Enter the email address associated with your
              account. We'll help you reset your password.
            </p>
          </div>

          <form className="login-form">
            <div className="login-field">
              <label htmlFor="resetEmail">Email address</label>

              <input
                type="email"
                id="resetEmail"
                placeholder="Enter your email address"
                autoComplete="email"
                required
              />
            </div>

            <button type="submit" className="login-submit-btn">
              Send reset link
              <span aria-hidden="true">→</span>
            </button>
          </form>

          <p className="login-signup-text">
            Remember your password?{' '}
            <Link to="/login">Back to Login</Link>
          </p>

          <p className="login-security-note">
            Your account security matters to us.
          </p>

        </div>
      </section>
    </main>
  );
}

export default ForgotPassword;
