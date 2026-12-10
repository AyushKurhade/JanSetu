
import { Link } from 'react-router-dom';
import './Login.css';

function Login() {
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

      {/* Right login section */}
      <section className="login-form-section">

        <div className="login-form-container">

          <div className="login-heading">
            <p className="login-welcome">WELCOME BACK</p>
            <h2>Login to JanSetu</h2>
            <p>
              Access your account to report issues and
              track your complaints.
            </p>
          </div>

          <form className="login-form">

            <div className="login-field">
              <label htmlFor="email">Email address</label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email address"
                autoComplete="email"
              />
            </div>

            <div className="login-field">
              <div className="login-password-heading">
                <label htmlFor="password">Password</label>
                <Link to="/forgot-password">
                  Forgot password?
                </Link>
              </div>

              <input
                type="password"
                id="password"
                placeholder="Enter your password"
                autoComplete="current-password"
              />
            </div>

            <button type="submit" className="login-submit-btn">
              Login
              <span aria-hidden="true">→</span>
            </button>

          </form>

          <p className="login-signup-text">
            Don't have an account?
            {' '}
            <Link to="/signup">Create account</Link>
          </p>

          <p className="login-security-note">
            Your information is used to manage your JanSetu account.
          </p>

        </div>

      </section>

    </main>
  );
}

export default Login;
