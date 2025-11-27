import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function BookVenue() {

  const navigate = useNavigate();

  // ✅ LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.clear();   // optional
    navigate("/");          // Redirect to Home page
  };

  const [venues, setVenues] = useState([]);
  const [filters, setFilters] = useState({
    location: "",
    type: "",
    minCapacity: "",
    maxCapacity: "",
    name: "",
  });

  const [selectedVenue, setSelectedVenue] = useState(null);

  const [bookingData, setBookingData] = useState({
    userId: 1,
    startDatetime: "",
    endDatetime: "",
    capacityRequired: "",
  });

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/venues/all")
      .then((res) => setVenues(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const filterVenues = () => {
    return venues.filter((v) => {
      return (
        (filters.location === "" || v.location === filters.location) &&
        (filters.type === "" || v.type === filters.type) &&
        (filters.name === "" ||
          v.name.toLowerCase().includes(filters.name.toLowerCase())) &&
        (filters.minCapacity === "" ||
          v.capacity >= Number(filters.minCapacity)) &&
        (filters.maxCapacity === "" ||
          v.capacity <= Number(filters.maxCapacity))
      );
    });
  };

  const handleBookingChange = (e) => {
    setBookingData({ ...bookingData, [e.target.name]: e.target.value });
  };

  // ✅ SUBMIT BOOKING
  const submitBooking = async () => {
    if (!selectedVenue) {
      alert("No venue selected!");
      return;
    }

    if (!bookingData.startDatetime || !bookingData.endDatetime) {
      alert("Please select start & end datetime");
      return;
    }

    const body = {
      venueId: selectedVenue.id,
      userId: bookingData.userId,
      startDatetime: bookingData.startDatetime,
      endDatetime: bookingData.endDatetime,
      capacityRequired: bookingData.capacityRequired,
    };

    console.log("📤 SENDING BOOKING:", body);

    try {
      const res = await axios.post("http://localhost:8080/api/bookings", body);

      console.log("📥 SERVER RESPONSE:", res.data);
      alert(res.data.message || "Booking Request Sent!");

      setSelectedVenue(null);
    } catch (err) {
      console.error("❌ ERROR SENDING BOOKING:", err);
      alert("Failed to send booking request");
    }
  };

  return (
    <div className="container mt-4">

      {/* ✅ LOGOUT BUTTON */}
      <div className="d-flex justify-content-end mb-3">
        <button
          className="btn btn-outline-danger fw-bold"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <h2 className="fw-bold text-center mb-4">Book a Venue</h2>

      {/* FILTER SECTION */}
      <div className="card p-4 shadow-lg mb-4">
        <div className="row g-3">

          <div className="col-md-3">
            <label className="form-label fw-semibold">Location</label>
            <select className="form-select" name="location" onChange={handleChange}>
              <option value="">All</option>
              {["Bengaluru","Mysuru","Mangalore","Hubli","Belagavi","Udupi","Davangere","Ballari"]
                .map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          <div className="col-md-3">
            <label className="form-label fw-semibold">Venue Type</label>
            <select className="form-select" name="type" onChange={handleChange}>
              <option value="">All</option>
              {["Marriage Hall","Banquet Hall","Open Ground","Conference Hall","Resort","Convention Center"]
                .map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
            </select>
          </div>

          <div className="col-md-3">
            <label className="form-label fw-semibold">Min Capacity</label>
            <input type="number" name="minCapacity" className="form-control" onChange={handleChange} />
          </div>

          <div className="col-md-3">
            <label className="form-label fw-semibold">Max Capacity</label>
            <input type="number" name="maxCapacity" className="form-control" onChange={handleChange} />
          </div>

          <div className="col-md-12">
            <label className="form-label fw-semibold">Search By Name</label>
            <input type="text" name="name" className="form-control" onChange={handleChange} />
          </div>

        </div>
      </div>

      {/* VENUE CARDS */}
      <div className="row">
        {filterVenues().length === 0 ? (
          <h4 className="text-center text-muted">No Venues Found</h4>
        ) : (
          filterVenues().map((venue) => (
            <div className="col-md-4 mb-4" key={venue.id}>
              <div className="card shadow-sm h-100">
                <img
                  src="https://via.placeholder.com/400x200?text=Venue+Image"
                  className="card-img-top"
                  alt="venue"
                />

                <div className="card-body">
                  <h5 className="card-title fw-bold">{venue.name}</h5>

                  <p className="card-text small">
                    <strong>Location:</strong> {venue.location}<br />
                    <strong>Type:</strong> {venue.type}<br />
                    <strong>Capacity:</strong> {venue.capacity}<br />
                    <strong>Price:</strong> ₹{venue.price}
                  </p>

                  <button
                    className="btn btn-danger w-100"
                    onClick={() => setSelectedVenue(venue)}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* BOOKING MODAL */}
      {selectedVenue && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ background: "rgba(0,0,0,0.5)" }}
        >
          <div className="card p-4 shadow" style={{ width: "400px" }}>

            <h4 className="text-center mb-3">Book {selectedVenue.name}</h4>

            <label className="form-label">Start Date & Time</label>
            <input
              type="datetime-local"
              name="startDatetime"
              className="form-control mb-3"
              onChange={handleBookingChange}
            />

            <label className="form-label">End Date & Time</label>
            <input
              type="datetime-local"
              name="endDatetime"
              className="form-control mb-3"
              onChange={handleBookingChange}
            />

            <label className="form-label">Capacity Required</label>
            <input
              type="number"
              name="capacityRequired"
              className="form-control mb-3"
              onChange={handleBookingChange}
            />

            <button className="btn btn-success w-100" onClick={submitBooking}>
              Confirm Booking
            </button>

            <button
              className="btn btn-secondary w-100 mt-2"
              onClick={() => setSelectedVenue(null)}
            >
              Cancel
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
