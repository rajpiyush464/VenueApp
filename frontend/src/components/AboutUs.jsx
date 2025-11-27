import React from "react";

export default function AboutUs() {
  return (
    <div className="container my-5">
      <h2 className="fw-bold text-center mb-4">About Venue Vista</h2>

      <p className="lead text-center">
        Venue Vista is your trusted platform for booking premium venues for 
        weddings, conferences, birthdays, and corporate events.
        We provide verified venues, transparent pricing, and a smooth booking experience.
      </p>

      <div className="row mt-5 text-center">
        <div className="col-md-4">
          <h4 className="text-danger fw-bold">Our Mission</h4>
          <p>To make venue booking simple, fast, and stress-free.</p>
        </div>

        <div className="col-md-4">
          <h4 className="text-danger fw-bold">Our Vision</h4>
          <p>To become India’s #1 venue discovery and booking platform.</p>
        </div>

        <div className="col-md-4">
          <h4 className="text-danger fw-bold">Our Values</h4>
          <p>Trust · Transparency · Customer Satisfaction</p>
        </div>
      </div>
    </div>
  );
}