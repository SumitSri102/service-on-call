import { Link } from "react-router-dom";
import "./Welcome.css";

function Welcome() {
  return (
    <div className="welcome-page">

      <nav className="welcome-nav">
        <div className="welcome-logo">
          Service<span>OnCall</span>
        </div>

        <Link to="/login" className="welcome-login">
          Login
        </Link>
      </nav>

      <main className="welcome-content">

        <p className="welcome-label">
          LOCAL SERVICES, MADE SIMPLE
        </p>

        <h1>
          Get reliable help
          <br />
          <span>when you need it.</span>
        </h1>

        <p className="welcome-description">
          Find trusted local professionals for plumbing,
          electrical work, cleaning, repairs and more.
        </p>

        <div className="welcome-actions">

          <Link to="/signup" className="primary-btn">
            Create an Account
          </Link>

          <Link to="/login" className="secondary-btn">
            Login
          </Link>

        </div>

        <p className="welcome-note">
          Serving local communities with simple, reliable service.
        </p>

      </main>

    </div>
  );
}

export default Welcome;