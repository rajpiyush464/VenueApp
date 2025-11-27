import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink, useNavigate } from "react-router-dom";

export default function ManageVenues() {
  const [venues, setVenues] = useState([]);
  const navigate = useNavigate();

  // Fetch all venues
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/venues/all")
      .then((res) => setVenues(res.data))
      .catch((err) => console.log("Error fetching venues:", err));
  }, []);

  // Logout function
  const handleLogout = () => {
    localStorage.clear(); // or remove specific items if needed
    navigate("/"); // redirect to homepage
  };

  // Delete venue with confirmation
  const deleteVenue = async (venueId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this venue? This action cannot be undone."
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:8080/api/venues/delete/${venueId}`);

      // Update UI instantly
      setVenues((prev) => prev.filter((v) => v.id !== venueId));

      alert("Venue deleted successfully!");
    } catch (err) {
      console.log("Error deleting venue:", err);
      alert("Failed to delete venue!");
    }
  };

  return (
    <div className="container mt-4">

      {/* Header + Logout */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Manage Venues</h2>

        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <table className="table table-bordered table-striped shadow">
        <thead className="table-dark">
          <tr>
            <th>Venue ID</th>
            <th>Name</th>
            <th>Location</th>
            <th>Type</th>
            <th>Capacity</th>
            <th>Price</th>
            <th>Status</th>
            <th style={{ width: "180px" }}>Action</th>
          </tr>
        </thead>

        <tbody>
          {venues.map((v) => (
            <tr key={v.id}>
              <td>{v.id}</td>
              <td>{v.name}</td>
              <td>{v.location}</td>
              <td>{v.type}</td>
              <td>{v.capacity}</td>
              <td>₹{v.price}</td>

              <td>
                <span
                  className={`badge ${
                    v.isActive ? "bg-success" : "bg-secondary"
                  }`}
                >
                  {v.isActive ? "Active" : "Inactive"}
                </span>
              </td>

              <td>
                {/* Edit */}
                <NavLink
                  to={`/admin/edit-venue/${v.id}`}
                  className="btn btn-warning btn-sm me-2"
                >
                  Edit
                </NavLink>

                {/* Delete */}
                <button
                  onClick={() => deleteVenue(v.id)}
                  className="btn btn-danger btn-sm"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {venues.length === 0 && (
            <tr>
              <td colSpan="8" className="text-center fw-bold py-3">
                No venues available.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <NavLink to="/admin/add-venue" className="btn btn-primary mt-3">
        ➕ Add Venue
      </NavLink>
    </div>
  );
}
