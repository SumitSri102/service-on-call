import { Link } from "react-router-dom";
import "./ProfessionalCard.css";

function ProfessionalCard({ professional }) {
  return (
    <div className="professional-card">

      <div className="professional-top">
        <div className="professional-avatar">
          {professional.name.charAt(0)}
        </div>

        <div>
          <h3>{professional.name}</h3>

          <p className="professional-service">
            {professional.service}
          </p>
        </div>
      </div>

      <div className="professional-rating">
        ⭐ {professional.rating}
        <span> • {professional.reviews} reviews</span>
      </div>

      <p className="professional-location">
        📍 {professional.location}
      </p>

      <p className="professional-price">
        Starting from <strong>₹{professional.price}</strong>
      </p>

      <Link
        to="/professional"
        className="view-professional"
      >
        View Profile
      </Link>

    </div>
  );
}

export default ProfessionalCard;