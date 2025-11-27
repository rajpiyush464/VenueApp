import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";

export default function HomePage() {
  // ----- IMAGE SLIDER -----
  const images = [
    "https://assets-global.website-files.com/64111c6bf8d6641e2bf058ff/663e53f6a33d5b2b956d43a5_https___cdn.evbuc.com_images_734354319_47534900283_1_original-edit.jpg",
    "https://3.imimg.com/data3/SP/CM/MY-10122614/conference-hall.jpg",
    "https://cricketgraph.com/wp-content/uploads/2021/06/Indooor-Nets.jpg",
    "https://www.getyourvenue.com/uploads/venue-images/417/1subvenue1.jpg"
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  // ----- TYPING ANIMATION -----
  const texts = [
    "Find Your Dream Venue",
    "Fast & Easy Booking",
    "Beautiful Event Spaces",
    "Transparent Pricing",
    "Premium Experiences"
  ];

  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    let timeout;

    if (typing) {
      if (charIndex < texts[textIndex].length) {
        timeout = setTimeout(() => setCharIndex(charIndex + 1), 100);
      } else {
        timeout = setTimeout(() => setTyping(false), 1000);
      }
    } else {
      if (charIndex > 0) {
        timeout = setTimeout(() => setCharIndex(charIndex - 1), 50);
      } else {
        setTyping(true);
        setTextIndex((textIndex + 1) % texts.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [charIndex, typing, textIndex, texts]);

  return (
    <>
      {/* HERO SECTION */}
      <div
        className="hero-section"
        style={{ backgroundImage: `url(${images[currentImage]})` }}
      >
        <div className="overlay"></div>

        <div className="hero-content text-center">
          <h1 className="typing-text mb-3">
            {texts[textIndex].substring(0, charIndex)}
          </h1>
          <p className="lead text-light">
            Book venues for weddings, conferences, parties & more.
          </p>
        </div>
      </div>

      {/* FEATURES SECTION */}
      <div className="container mt-5">
        <h2 className="fw-bold text-center mb-4">Why Choose Us?</h2>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="feature-card p-4 text-center shadow rounded">
              <i className="bi bi-building-check display-4 text-danger"></i>
              <h4 className="mt-3">Verified Venues</h4>
              <p className="text-muted">
                Choose from 100+ trusted and verified event venues across the city.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card p-4 text-center shadow rounded">
              <i className="bi bi-lightning-charge-fill display-4 text-danger"></i>
              <h4 className="mt-3">Instant Booking</h4>
              <p className="text-muted">
                Book your desired venue quickly with real-time availability.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card p-4 text-center shadow rounded">
              <i className="bi bi-currency-rupee display-4 text-danger"></i>
              <h4 className="mt-3">Best Price Guarantee</h4>
              <p className="text-muted">
                Get the best pricing with no hidden charges or surprises.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CALL TO ACTION */}
      <div className="cta-section text-white mt-5">
        <div className="overlay-dark"></div>
        <div className="cta-content text-center">
          <h2 className="fw-bold">Plan Your Event Seamlessly</h2>
          <p className="lead">
            Let us help you find the perfect place for your special day.
          </p>

          <Link to="/register" className="btn btn-light btn-lg mt-2">
            Get Started
          </Link>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-dark text-white text-center py-3 mt-4">
        © 2025 Venue Vista • Made with ❤️
      </footer>
    </>
  );
}
