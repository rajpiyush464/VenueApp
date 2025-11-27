import React from "react";
import { useFormik } from "formik";
import axios from "axios";

export default function UserRegister() {
  const formik = useFormik({
    initialValues: {
      name: "",
      phone: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },

    validate: (values) => {
      let errors = {};
      if (!values.name.trim()) errors.name = "Name is required";
      if (!values.phone.trim()) {
        errors.phone = "Phone number required";
      } else if (!/^[0-9]{10}$/.test(values.phone)) {
        errors.phone = "Enter a valid 10-digit number";
      }
      if (!values.email.trim()) {
        errors.email = "Email required";
      } else if (!values.email.includes("@")) {
        errors.email = "Enter a valid email";
      }
      if (!values.password.trim()) errors.password = "Password required";
      if (values.password !== values.confirmPassword)
        errors.confirmPassword = "Passwords do not match";
      if (!values.terms)
        errors.terms = "You must agree to Terms & Conditions";
      return errors;
    },

    onSubmit: async (values, { resetForm }) => {
      try {
        const response = await axios.post("http://localhost:8080/user/register", {
          name: values.name,
          phone: values.phone,
          email: values.email,
          password: values.password,
        });
        alert("User Registered Successfully");
        console.log("Backend response:", response.data);
        resetForm();
      } catch (error) {
        console.error("Error registering user:", error);
        alert("Registration failed. Please try again.");
      }
    },
  });

  return (
    <div className="container mt-4" style={{ maxWidth: "550px" }}>
      <h2 className="text-center mb-3">User Registration</h2>

      <form onSubmit={formik.handleSubmit} className="p-4 border rounded shadow">

        {/* Name */}
        <div className="mb-3">
          <label>Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={formik.values.name}
            onChange={formik.handleChange}
          />
          {formik.errors.name && <small className="text-danger">{formik.errors.name}</small>}
        </div>

        {/* Phone */}
        <div className="mb-3">
          <label>Phone</label>
          <input
            type="text"
            name="phone"
            className="form-control"
            value={formik.values.phone}
            onChange={formik.handleChange}
          />
          {formik.errors.phone && <small className="text-danger">{formik.errors.phone}</small>}
        </div>

        {/* Email */}
        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={formik.values.email}
            onChange={formik.handleChange}
          />
          {formik.errors.email && <small className="text-danger">{formik.errors.email}</small>}
        </div>

        {/* Password */}
        <div className="mb-3">
          <label>Password</label>
          <input
            type="password"
            name="password"
            className="form-control"
            value={formik.values.password}
            onChange={formik.handleChange}
          />
          {formik.errors.password && <small className="text-danger">{formik.errors.password}</small>}
        </div>

        {/* Confirm Password */}
        <div className="mb-3">
          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            className="form-control"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
          />
          {formik.errors.confirmPassword && (
            <small className="text-danger">{formik.errors.confirmPassword}</small>
          )}
        </div>

        {/* Terms & Conditions */}
        <div className="form-check mb-3">
          <input
            type="checkbox"
            name="terms"
            className="form-check-input"
            checked={formik.values.terms}
            onChange={formik.handleChange}
          />
          <label className="form-check-label">
            I agree to the Terms & Conditions
          </label>

          {formik.errors.terms && <small className="text-danger d-block">{formik.errors.terms}</small>}
        </div>

        {/* Submit */}
        <button type="submit" className="btn btn-primary w-100">
          Register
        </button>
      </form>
    </div>
  );
}
