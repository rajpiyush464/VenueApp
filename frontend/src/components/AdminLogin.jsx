import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [admin, setAdmin] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    // HARD-CODED CHECK (NO BACKEND)
    if (admin.username === "Admin" && admin.password === "Admin@12345") {
      alert("Admin Login Successful!");

      // Mark admin as logged in
      localStorage.setItem("isAdmin", "true");

      // Redirect
      navigate("/admin/dashboard");
    } else {
      alert("Invalid Username or Password");
    }
  };

  return (
    <div className="container my-5">
      <h2 className="text-center fw-bold mb-4">Admin Login</h2>

      <div className="row justify-content-center">
        <div className="col-md-4">
          <form className="shadow p-4 rounded" onSubmit={handleLogin}>
            
            <div className="mb-3">
              <label className="form-label">Username</label>
              <input
                type="text"
                name="username"
                className="form-control"
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                onChange={handleChange}
                required
              />
            </div>

            <button className="btn btn-warning w-100" type="submit">
              Login as Admin
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}