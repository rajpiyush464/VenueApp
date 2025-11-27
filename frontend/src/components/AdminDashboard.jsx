import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function AdminDashboard() {

  const navigate = useNavigate();

  // ✅ LOGOUT → HOMEPAGE
  const handleLogout = () => {
    localStorage.clear();   // optional
    navigate("/");          // redirect to Home page
  };

  return (
    <div className="container mt-5">

      {/* LOGOUT BUTTON */}
      <div className="d-flex justify-content-end mb-3">
        <button
          className="btn btn-outline-danger fw-bold"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <h2 className="text-center mb-4 fw-bold">Admin Dashboard</h2>

      <div className="row justify-content-center g-4">

        {/* CARD 1 */}
        <div className="col-12 col-md-4">
          <NavLink
            to="/admin/manage-bookings"
            className="text-decoration-none"
          >
            <div className="card shadow-lg dashboard-card p-4 text-center border-0">
              <h4 className="fw-bold mb-2">Manage Bookings</h4>
              <p className="text-muted">View, approve, or cancel bookings</p>
            </div>
          </NavLink>
        </div>

        {/* CARD 2 */}
        <div className="col-12 col-md-4">
          <NavLink
            to="/admin/manage-venues"
            className="text-decoration-none"
          >
            <div className="card shadow-lg dashboard-card p-4 text-center border-0">
              <h4 className="fw-bold mb-2">Manage Venues</h4>
              <p className="text-muted">Edit or remove venue listings</p>
            </div>
          </NavLink>
        </div>

        {/* CARD 3 */}
        <div className="col-12 col-md-4">
          <NavLink
            to="/admin/add-venue"
            className="text-decoration-none"
          >
            <div className="card shadow-lg dashboard-card p-4 text-center border-0">
              <h4 className="fw-bold mb-2">Add New Venue</h4>
              <p className="text-muted">Create a new venue entry</p>
            </div>
          </NavLink>
        </div>

      </div>
    </div>
  );
}
