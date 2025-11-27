import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const user = JSON.parse(localStorage.getItem("loggedUser"));
  const [venues, setVenues] = useState([]);
  const navigate = useNavigate();

  // Fetch venues
  useEffect(() => {
    fetch("http://localhost:8080/api/venues/all")
      .then((res) => res.json())
      .then((data) => setVenues(data))
      .catch(() => console.log("Error fetching venues"));
  }, []);

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("loggedUser");
    navigate("/"); // Redirect to homepage
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">
          Welcome, {user?.name || "User"} 👋
        </h2>
        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* DASHBOARD CARDS */}
      <div className="row justify-content-center g-4 mb-5">
        {/* Booking History Card */}
        <div className="col-md-4">
          <NavLink to="/user/bookings" className="text-decoration-none">
            <div className="card dashboard-card shadow-lg p-4 text-center">
              <div className="card-body">
                <div className="icon-box bg-primary text-white mb-3 mx-auto">
                  📘
                </div>
                <h4 className="fw-bold">Booking History</h4>
                <p className="text-muted">View your previous bookings.</p>
              </div>
            </div>
          </NavLink>
        </div>

        {/* Book Venue Card */}
        <div className="col-md-4">
          <NavLink to="/user/book-venue" className="text-decoration-none">
            <div className="card dashboard-card shadow-lg p-4 text-center">
              <div className="card-body">
                <div className="icon-box bg-success text-white mb-3 mx-auto">
                  🏛️
                </div>
                <h4 className="fw-bold">Book a Venue</h4>
                <p className="text-muted">Browse and book the best venues.</p>
              </div>
            </div>
          </NavLink>
        </div>
      </div>

      {/* Offers Section */}
      <h3 className="fw-bold mb-3">🔥 Special Offers for You</h3>
      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="card p-3 offer-card shadow">
            <h4>🎉 Festival Offer</h4>
            <p className="text-muted">Get FLAT 20% off on all banquet halls.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 offer-card shadow">
            <h4>💍 Wedding Combo</h4>
            <p className="text-muted">Book 2 days & save ₹5,000 instantly.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 offer-card shadow">
            <h4>🏢 Corporate Deal</h4>
            <p className="text-muted">10% off on seminars & conference venues.</p>
          </div>
        </div>
      </div>

      {/* Venue Listing Section */}
      <h3 className="fw-bold mb-3">🏛️ Recommended Venues</h3>
      <div className="row g-4">
        {venues.length === 0 && (
          <p className="text-muted">No venues available right now...</p>
        )}

        {venues.map((venue) => (
          <div className="col-md-4" key={venue.id}>
            <div className="card venue-card shadow-lg">
              <img
                src={venue.imageUrl || "/venue.jpg"}
                alt={venue.name}
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h4 className="fw-bold">{venue.name}</h4>
                <p className="text-muted">{venue.location}</p>
                <p className="fw-bold text-success">₹ {venue.price}</p>
                <NavLink
                  to={`/user/book-venue/${venue.id}`}
                  className="btn btn-primary w-100"
                >
                  Book Now
                </NavLink>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Custom CSS */}
      <style>{`
        .dashboard-card {
          border-radius: 18px;
          transition: 0.3s;
          cursor: pointer;
        }
        .dashboard-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 12px 24px rgba(0,0,0,0.2);
        }
        .icon-box {
          width: 70px;
          height: 70px;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 50%;
          font-size: 32px;
        }
        .offer-card {
          border-radius: 15px;
          background: linear-gradient(135deg, #ffe0b2, #ffcc80);
        }
        .venue-card {
          border-radius: 15px;
          overflow: hidden;
          transition: 0.3s;
        }
        .venue-card:hover {
          transform: scale(1.02);
          box-shadow: 0 10px 22px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
}
