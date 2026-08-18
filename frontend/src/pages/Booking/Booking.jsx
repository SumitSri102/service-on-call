import { useState } from "react";
import { Link } from "react-router-dom";
import "./Booking.css";

function Booking() {
  const [booked, setBooked] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setBooked(true);
  };

  if (booked) {
    return (
      <div className="booking-page">
        <header className="booking-header">
          <div className="booking-logo">
            Service<span>OnCall</span>
          </div>
        </header>

        <main className="booking-container">
          <div className="booking-card booking-success">

            <div className="success-icon">✓</div>

            <h1>Booking request sent</h1>

            <p>
              Your service request has been sent to Rajesh Kumar.
            </p>

            <p className="success-note">
              The professional will contact you to confirm the service.
            </p>

            <Link to="/customer" className="confirm-booking">
              Back to Customer Home
            </Link>

          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="booking-page">

      <header className="booking-header">
        <div className="booking-logo">
          Service<span>OnCall</span>
        </div>

        <Link to="/professional" className="back-button">
          ← Back to professional
        </Link>
      </header>

      <main className="booking-container">

        <div className="booking-card">

          <p className="booking-label">
            BOOK A SERVICE
          </p>

          <h1>Book Rajesh Kumar</h1>

          <p className="booking-service">
            Plumber · Gomti Nagar, Lucknow
          </p>

          <div className="booking-price">
            Starting from <strong>₹299</strong>
          </div>

          <form onSubmit={handleSubmit}>

            <label>Service required</label>

            <select required>
              <option value="">Select a service</option>
              <option>Pipe repair</option>
              <option>Tap and faucet repair</option>
              <option>Water leakage repair</option>
              <option>Bathroom plumbing</option>
            </select>

            <label>Address</label>

            <textarea
              placeholder="Enter your service address"
              required
            />

            <label>Preferred date</label>

            <input type="date" required />

            <label>Additional details</label>

            <textarea
              placeholder="Describe the problem..."
            />

            <button type="submit" className="confirm-booking">
              Confirm Booking
            </button>

          </form>

        </div>

      </main>

    </div>
  );
}

export default Booking;