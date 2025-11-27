import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function UserLogin() {
  const [user, setUser] = useState({ phone: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:8080/user/login", user);

      // Store logged user in browser
      localStorage.setItem("loggedUser", JSON.stringify(res.data));

      alert("Login Successful!");

      navigate("/user/dashboard"); // redirect user
    } catch (error) {
      alert("Invalid Phone or Password");
    }
  };

  return (
    <div className="container my-5">
      <h2 className="text-center fw-bold mb-4">User Login</h2>

      <div className="row justify-content-center">
        <div className="col-md-4">
          <form className="shadow p-4 rounded" onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label">Phone Number</label>
              <input
                type="number"
                name="phone"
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

            <button className="btn btn-danger w-100" type="submit">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
