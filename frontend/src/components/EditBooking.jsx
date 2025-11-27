import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function EditBooking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Get booking
  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/bookings/${id}`)
      .then((res) => {
        const data = res.data;
        setBooking({
          ...data,
          startDatetime: data.startDatetime.slice(0, 16),
          endDatetime: data.endDatetime.slice(0, 16),
        });
      })
      .catch((err) => console.error("Error:", err))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => {
    setBooking({ ...booking, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (booking.status === "APPROVED") {
      alert("Approved bookings cannot be edited.");
      return;
    }

    setSaving(true);

    const updatedBooking = {
      startDatetime: booking.startDatetime,
      endDatetime: booking.endDatetime,
      capacityRequired: booking.capacityRequired,
    };

    try {
      await axios.put(
        `http://localhost:8080/api/bookings/update/${id}`,
        updatedBooking
      );

      alert("Booking updated!");
      navigate("/user/bookings");
    } catch (err) {
      console.error("Update error:", err);
      alert("Update failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <h4 className="text-center mt-5">Loading...</h4>;
  if (!booking) return <h4 className="text-danger text-center mt-5">Booking not found</h4>;

  const isApproved = booking.status === "APPROVED";

  return (
    <div className="container mt-5">
      <h2 className="text-center fw-bold mb-4">Edit Booking</h2>

      <div className="row justify-content-center">
        <div className="col-md-6">
          <form className="shadow p-4 rounded" onSubmit={handleSubmit}>

            {isApproved && (
              <div className="alert alert-danger text-center">
                This booking is APPROVED and cannot be edited or cancelled.
              </div>
            )}

            <div className="mb-3">
              <label>Venue</label>
              <input className="form-control" value={booking.venue?.name || ""} disabled />
            </div>

            <div className="mb-3">
              <label>Start</label>
              <input
                type="datetime-local"
                name="startDatetime"
                className="form-control"
                value={booking.startDatetime}
                onChange={handleChange}
                disabled={isApproved}
              />
            </div>

            <div className="mb-3">
              <label>End</label>
              <input
                type="datetime-local"
                name="endDatetime"
                className="form-control"
                value={booking.endDatetime}
                onChange={handleChange}
                disabled={isApproved}
              />
            </div>

            <div className="mb-3">
              <label>Capacity</label>
              <input
                type="number"
                name="capacityRequired"
                className="form-control"
                value={booking.capacityRequired}
                onChange={handleChange}
                disabled={isApproved}
              />
            </div>

            <button
              className="btn btn-primary w-100"
              type="submit"
              disabled={saving || isApproved}
            >
              {saving ? "Saving..." : "Update Booking"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}
