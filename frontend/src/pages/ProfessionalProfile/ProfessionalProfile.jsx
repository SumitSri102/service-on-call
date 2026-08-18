import { Link } from "react-router-dom";
import "./ProfessionalProfile.css";

function ProfessionalProfile() {
  return (
    <div className="professional-profile">

      <header className="profile-header">
        <div className="profile-logo">
          Service<span>OnCall</span>
        </div>

        <Link to="/customer" className="back-button">
          ← Back to services
        </Link>
      </header>

      <main className="profile-container">

        <section className="profile-card">

          <div className="profile-avatar">
            R
          </div>

          <div className="profile-main">
            <p className="profile-label">
              VERIFIED PROFESSIONAL
            </p>

            <h1>Rajesh Kumar</h1>

            <h2>Plumber</h2>

            <div className="profile-rating">
              ⭐ 4.8 · 124 reviews
            </div>

            <p className="profile-location">
              📍 Gomti Nagar, Lucknow
            </p>

            <p className="profile-description">
              Experienced local plumber providing reliable plumbing
              services for homes and businesses.
            </p>

            <div className="profile-price">
              Starting from <strong>₹299</strong>
            </div>

           <Link to="/booking" className="book-button">
  Book Service
</Link>
          </div>

        </section>

        <section className="profile-details">

          <div>
            <h3>Services offered</h3>
            <ul>
              <li>Pipe repair</li>
              <li>Tap and faucet repair</li>
              <li>Water leakage repair</li>
              <li>Bathroom plumbing</li>
            </ul>
          </div>

          <div>
            <h3>Why choose this professional?</h3>
            <p>
              Verified professional with strong customer ratings
              and experience serving customers in Lucknow.
            </p>
          </div>

        </section>

      </main>

    </div>
  );
}

export default ProfessionalProfile;