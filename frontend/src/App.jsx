import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";

import AboutUs from "./components/AboutUs";
import ContactUs from "./components/ContactUs";
import UserLogin from "./components/UserLogin";
import UserRegister from "./components/UserRegister";
import AdminLogin from "./components/AdminLogin";
import HomePage from "./components/home";

import AdminDashboard from "./components/AdminDashboard";
import ManageBookings from "./components/ManageBookings";
import ManageVenues from "./components/ManageVenues";
import AddVenue from "./components/AddVenue";
import EditVenue from "./components/EditVenue";

import UserDashboard from "./components/UserDashboard";
import UserBookings from "./components/UserBookings";
import BookVenue from "./components/BookVenue";

import EditBooking from "./components/EditBooking";

export default function App() {
  return (
    <Router>

      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
        
        <NavLink className="navbar-brand fs-3 fw-bold text-danger" to="/">
          Venue Vista
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <NavLink className="nav-link" to="/">Home</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/about">About Us</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/contact">Contact Us</NavLink>
            </li>

            {/* USER MENU */}
            <li className="nav-item dropdown">
              <span
                className="nav-link dropdown-toggle"
                role="button"
                data-bs-toggle="dropdown"
              >
                User
              </span>

              <ul className="dropdown-menu">
                <li>
                  <NavLink className="dropdown-item" to="/login">Login</NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/register">Register</NavLink>
                </li>
              </ul>
            </li>

            {/* ADMIN LOGIN */}
            <li className="nav-item">
              <NavLink className="nav-link text-warning" to="/admin/login">
                Admin Login
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>

      {/* ROUTES */}
      <Routes>

        {/* Default Pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />

        {/* User Auth */}
        <Route path="/login" element={<UserLogin />} />
        <Route path="/register" element={<UserRegister />} />

        {/* User Dashboard */}
        <Route path="/user/dashboard" element={<UserDashboard />} />
        <Route path="/user/bookings" element={<UserBookings />} />
        <Route path="/user/book-venue" element={<BookVenue />} />

        {/* Admin Only */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/manage-bookings" element={<ManageBookings />} />
        <Route path="/admin/manage-venues" element={<ManageVenues />} />
        <Route path="/admin/add-venue" element={<AddVenue />} />
        <Route path="/admin/edit-venue/:id" element={<EditVenue />} />
        <Route path="/user/edit-booking/:id" element={<EditBooking />} />


      </Routes>

    </Router>
  );
}
