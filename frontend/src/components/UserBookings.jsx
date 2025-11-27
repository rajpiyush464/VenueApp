import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function UserBookings() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("loggedUser"));
  const [bookings, setBookings] = useState([]);

  // 🔥 Fix: prevents double API call in React StrictMode
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (!user || fetchedRef.current) return;

    fetchedRef.current = true;

    const fetchBookings = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/api/bookings/user/${user.id}`
        );
        setBookings(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchBookings();
  }, [user]); // 🔥 Fix: add dependency

  const formatDateTime = (dt) => {
    if (!dt) return "N/A";
    return new Date(dt).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const cancelBooking = async (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    try {
      await axios.put(
        `http://localhost:8080/api/bookings/status/${id}?status=CANCELLED`
      );

      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: "CANCELLED" } : b))
      );

      alert("Booking cancelled successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to cancel booking. Try again.");
    }
  };

  const goToEdit = (id) => {
    navigate(`/user/edit-booking/${id}`);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Your Booking History</h2>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Venue</th>
            <th>Start</th>
            <th>End</th>
            <th>Status</th>
            <th width="200">Action</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.venue?.name || "Unknown Venue"}</td>

              <td>{formatDateTime(b.startDatetime)}</td>
              <td>{formatDateTime(b.endDatetime)}</td>

              <td>
                <span
                  className={`badge px-3 py-2 ${
                    b.status === "CANCELLED"
                      ? "bg-danger"
                      : b.status === "APPROVED"
                      ? "bg-success"
                      : b.status === "REJECTED"
                      ? "bg-secondary"
                      : "bg-warning"
                  }`}
                >
                  {b.status}
                </span>
              </td>

              <td>
                <button
                  className="btn btn-primary btn-sm me-2"
                  disabled={b.status === "CANCELLED"}
                  onClick={() => goToEdit(b.id)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  disabled={b.status === "CANCELLED"}
                  onClick={() => cancelBooking(b.id)}
                >
                  Cancel
                </button>
              </td>
            </tr>
          ))}

          {bookings.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center py-4 fw-semibold">
                No Bookings Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
