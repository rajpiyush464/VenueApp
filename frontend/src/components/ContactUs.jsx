import React, { useState } from "react";

export default function ContactUs() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your message has been submitted!");
  };

  return (
    <div className="container my-5">
      <h2 className="fw-bold text-center mb-4">Contact Us</h2>

      <div className="row justify-content-center">
        <div className="col-md-6">
          <form className="border p-4 rounded shadow" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input type="text" name="name" className="form-control" 
              onChange={handleChange} required />
            </div>

            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input type="email" name="email" className="form-control"
              onChange={handleChange} required />
            </div>

            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea name="message" className="form-control" rows="4"
              onChange={handleChange} required></textarea>
            </div>

            <button className="btn btn-danger w-100" type="submit">
              Send Message
            </button>
          </form>
        </div>
      </div>


       <div className="row mt-5 text-center">
        <div className="col-md-4">
          <h4 className="text-danger fw-bold">ASHIS PATTNAIK</h4>
          <p>📩Ashis.Pattnaik@Ltts.com</p>
          <p>☎️7008179433</p>
        </div>

        <div className="col-md-4">
          <h4 className="text-danger fw-bold">PIYUSH RAJ</h4>
          <p>📩Piyush.raj1@Ltts.com</p>
          <p>☎️7783051445</p>
        </div>

        <div className="col-md-4">
          <h4 className="text-danger fw-bold">VISHWAJEET KUMAR</h4>
          <p>📩Vishwajeet.Kumar@Ltts.com</p>
          <p>☎️7481894841</p>
        </div>


      </div>
    </div>
  );
}