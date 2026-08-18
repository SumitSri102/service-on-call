import "./CustomerHome.css";
import ProfessionalCard from "../../components/ProfessionalCard/ProfessionalCard";

function CustomerHome() {
  const services = [
    "Plumber",
    "Electrician",
    "Carpenter",
    "Painter",
    "Cleaner",
    "AC Repair",
    "Appliance Repair",
    "Mason",
  ];

  const professionals = [
    {
      name: "Rajesh Kumar",
      service: "Plumber",
      rating: "4.8",
      reviews: 124,
      location: "Gomti Nagar, Lucknow",
      price: 299,
    },
    {
      name: "Amit Sharma",
      service: "Electrician",
      rating: "4.7",
      reviews: 98,
      location: "Aliganj, Lucknow",
      price: 249,
    },
    {
      name: "Mohit Verma",
      service: "Carpenter",
      rating: "4.9",
      reviews: 156,
      location: "Hazratganj, Lucknow",
      price: 399,
    },
    {
      name: "Ravi Singh",
      service: "AC Repair",
      rating: "4.6",
      reviews: 87,
      location: "Indira Nagar, Lucknow",
      price: 349,
    },
  ];

  return (
    <div className="customer-home">

      {/* Header */}
      <header className="customer-header">
        <div className="customer-logo">
          Service<span>OnCall</span>
        </div>

        <div className="customer-location">
          📍 Lucknow
        </div>

        <button className="profile-btn">
          Profile
        </button>
      </header>

      {/* Hero */}
      <section className="customer-hero">

        <p className="hero-label">
          LOCAL SERVICES, MADE SIMPLE
        </p>

        <h1>
          What do you need<br />
          <span>help with?</span>
        </h1>

        <p className="hero-description">
          Find trusted local professionals for your everyday needs.
        </p>

        <div className="service-search">
          <input
            type="text"
            placeholder="Search for a service..."
          />

          <button>
            Search
          </button>
        </div>

      </section>

      {/* Services */}
      <section className="services-section">

        <p className="section-label">
          EXPLORE SERVICES
        </p>

        <h2>
          How can we help you?
        </h2>

        <p className="section-description">
          Choose a service and find professionals near you.
        </p>

        <div className="service-grid">

          {services.map((service) => (
            <div className="service-card" key={service}>

              <div className="service-icon">
                🔧
              </div>

              <h3>{service}</h3>

              <p>
                Find trusted professionals
              </p>

            </div>
          ))}

        </div>

      </section>

      {/* Professionals */}
      <section className="professionals-section">

        <p className="section-label">
          NEARBY PROFESSIONALS
        </p>

        <h2>
          Trusted professionals near you
        </h2>

        <p className="section-description">
          Choose from verified local service providers.
        </p>

        <div className="professional-grid">

          {professionals.map((professional) => (
            <ProfessionalCard
              key={professional.name}
              professional={professional}
            />
          ))}

        </div>

      </section>

    </div>
  );
}

export default CustomerHome;