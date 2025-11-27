import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  // LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.clear();   // optional: clear auth data
    navigate("/");           // redirect to homepage
  };

  // Load all bookings
  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = () => {
    axios
      .get("http://localhost:8080/api/bookings/all")
      .then((res) => {
        if (Array.isArray(res.data)) {
          setBookings(res.data);
        }
      })
      .catch((err) => {
        console.error("Error loading bookings:", err);
      });
  };

  // Approve / Reject / Cancel booking
  const updateStatus = async (id, action) => {
    try {
      if (action === "APPROVED") {
        await axios.put(`http://localhost:8080/api/bookings/${id}/approve?ownerId=1`);
      } else if (action === "REJECTED") {
        await axios.put(`http://localhost:8080/api/bookings/${id}/reject?ownerId=1`);
      } else if (action === "CANCELLED") {
        await axios.put(`http://localhost:8080/api/bookings/status/${id}?status=CANCELLED`);
      }

      loadBookings(); // Reload updated bookings
    } catch (err) {
      console.error("Status update failed:", err);
    }
  };

  return (
    <div className="container mt-4">

      {/* HEADER WITH LOGOUT */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Manage Bookings</h2>
        <button className="btn btn-outline-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <table className="table table-bordered table-striped shadow">
        <thead className="table-dark text-center">
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Venue</th>
            <th>Start</th>
            <th>End</th>
            <th>Status</th>
            <th style={{ width: "280px" }}>Action</th>
          </tr>
        </thead>

        <tbody className="text-center">
          {bookings.length === 0 && (
            <tr>
              <td colSpan="7" className="py-3">
                No bookings found.
              </td>
            </tr>
          )}

          {bookings.map((b) => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.user?.name}</td>
              <td>{b.venue?.name}</td>
              <td>{b.startDatetime?.replace("T", " ")}</td>
              <td>{b.endDatetime?.replace("T", " ")}</td>
              <td>
                <span
                  className={`badge px-3 py-2 ${
                    b.status === "APPROVED"
                      ? "bg-success"
                      : b.status === "CANCELLED"
                      ? "bg-danger"
                      : "bg-warning text-dark"
                  }`}
                >
                  {b.status}
                </span>
              </td>
              <td>
                {b.status === "PENDING" && (
                  <>
                    <button
                      className="btn btn-success btn-sm me-2"
                      onClick={() => updateStatus(b.id, "APPROVED")}
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-danger btn-sm me-2"
                      onClick={() => updateStatus(b.id, "REJECTED")}
                    >
                      Reject
                    </button>
                  </>
                )}
                {b.status !== "CANCELLED" && (
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => updateStatus(b.id, "CANCELLED")}
                  >
                    Cancel
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
