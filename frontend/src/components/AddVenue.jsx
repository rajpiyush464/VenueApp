import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddVenue() {

  const navigate = useNavigate();

  const [venue, setVenue] = useState({
    name: "",
    location: "",
    type: "",
    capacity: "",
    price: "",
    status: "AVAILABLE"
  });

  const cities = [
    "Bengaluru",
    "Mysuru",
    "Mangalore",
    "Hubli",
    "Belagavi",
    "Udupi",
    "Davangere",
    "Ballari",
  ];

  const venueTypes = [
    "Marriage Hall",
    "Banquet Hall",
    "Open Ground",
    "Conference Hall",
    "Resort",
    "Convention Center",
  ];

  const handleChange = (e) => {
    setVenue({ ...venue, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post(`http://localhost:8080/api/venues/add`, venue)
      .then(() => {
        alert("Venue Added Successfully!");

        setVenue({
          name: "",
          location: "",
          type: "",
          capacity: "",
          price: "",
          status: "AVAILABLE"
        });
      })
      .catch((err) => alert("Error adding venue"));
  };

  // ✅ LOGOUT → HOMEPAGE
  const handleLogout = () => {
    localStorage.clear();     // optional
    navigate("/");            // redirect to home page
  };

  return (
    <div className="container mt-4">

      {/* LOGOUT BUTTON */}
      <div className="d-flex justify-content-end mb-3">
        <button
          className="btn btn-outline-danger fw-bold"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <h2 className="fw-bold text-center mb-4">Add New Venue</h2>

      <form className="card p-4 shadow-lg" onSubmit={handleSubmit}>

        <div className="mb-3">
          <label className="form-label">Venue Name</label>
          <input
            type="text"
            name="name"
            value={venue.name}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        {/* LOCATION */}
        <div className="mb-3">
          <label className="form-label">Location</label>
          <select
            className="form-select"
            name="location"
            value={venue.location}
            onChange={handleChange}
            required
          >
            <option value="">Select Location</option>
            {cities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        {/* TYPE */}
        <div className="mb-3">
          <label className="form-label">Venue Type</label>
          <select
            className="form-select"
            name="type"
            value={venue.type}
            onChange={handleChange}
            required
          >
            <option value="">Select Type</option>
            {venueTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Capacity</label>
          <input
            type="number"
            name="capacity"
            value={venue.capacity}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Price (₹)</label>
          <input
            type="number"
            name="price"
            value={venue.price}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <button className="btn btn-danger w-100" type="submit">
          Add Venue
        </button>

      </form>
    </div>
  );
}
