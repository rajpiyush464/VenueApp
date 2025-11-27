import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function EditVenue() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [venue, setVenue] = useState({
    name: "",
    location: "",
    type: "",
    price: 0,
    capacity: 0,
    isActive: true
  });

  // Dropdown Data
  const cities = [
    "Bengaluru", "Mysuru", "Mangalore", "Hubli", "Belagavi",
    "Udupi", "Davangere", "Ballari",
  ];

  const venueTypes = [
    "Marriage Hall",
    "Banquet Hall",
    "Open Ground",
    "Conference Hall",
    "Resort",
    "Convention Center",
  ];

  // Fetch venue by ID
  useEffect(() => {
    axios.get(`http://localhost:8080/api/venues/${id}`)
      .then(res => {
        setVenue(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch Error:", err);
        setLoading(false);
      });
  }, [id]);

  // Handle input change
  const handleChange = (e) => {
    let { name, value } = e.target;

    if (name === "isActive") value = value === "true";
    if (["capacity", "price"].includes(name)) value = Number(value);

    setVenue(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Submit update request
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:8080/api/venues/update/${id}`, venue);
      alert("Venue updated successfully!");
      navigate("/admin/manage-venues");
    } catch (err) {
      console.error("Update Error:", err);
      alert("Failed to update venue!");
    }
  };

  if (loading) {
    return <h3 className="text-center mt-5">Loading venue...</h3>;
  }

  return (
    <div className="container mt-4">
      <h2 className="fw-bold mb-3">Edit Venue</h2>

      <form onSubmit={handleSubmit} className="card p-4 shadow-lg">

        {/* Name */}
        <label className="form-label">Venue Name</label>
        <input
          name="name"
          value={venue.name}
          onChange={handleChange}
          className="form-control mb-3"
        />

        {/* Location Dropdown */}
        <label className="form-label">Location</label>
        <select
          name="location"
          value={venue.location}
          onChange={handleChange}
          className="form-select mb-3"
        >
          <option value="">Select Location</option>
          {cities.map((city) => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>

        {/* Type Dropdown */}
        <label className="form-label">Venue Type</label>
        <select
          name="type"
          value={venue.type}
          onChange={handleChange}
          className="form-select mb-3"
        >
          <option value="">Select Type</option>
          {venueTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        {/* Capacity */}
        <label className="form-label">Capacity</label>
        <input
          name="capacity"
          type="number"
          value={venue.capacity}
          onChange={handleChange}
          className="form-control mb-3"
        />

        {/* Price */}
        <label className="form-label">Price (₹)</label>
        <input
          name="price"
          type="number"
          value={venue.price}
          onChange={handleChange}
          className="form-control mb-3"
        />

        {/* Status Dropdown */}
        <label className="form-label">Status</label>
        <select
          name="isActive"
          value={venue.isActive ? "true" : "false"}
          onChange={handleChange}
          className="form-select mb-3"
        >
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>

        <button className="btn btn-primary mt-3 w-100" type="submit">
          Update Venue
        </button>
      </form>
    </div>
  );
}
