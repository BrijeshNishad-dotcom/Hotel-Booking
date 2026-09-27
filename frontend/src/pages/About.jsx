import React from "react";
import { Link } from "react-router-dom";
import { FaHotel, FaBed, FaCalendarCheck, FaShieldAlt } from "react-icons/fa";
import "./About.css";

function About() {
    return (
        <main className="about-page">
            <section className="about-hero">
                <h1>About Stayvera</h1>
                <p className="about-tagline-text" style={{ fontSize: "19px", fontWeight: "600", color: "#f8fafc", marginBottom: "8px" }}>
                    Your Stay, Your Comfort
                </p>
                <p>
                    Your dedicated platform for finding comfortable accommodations and seamless hotel reservations.
                </p>
            </section>

            <section className="about-content">
                <div className="about-intro">
                    <h2>Our Mission</h2>
                    <p>
                        Stayvera connects travelers with quality accommodations across popular destinations.
                        Whether planning a peaceful mountain retreat, a cultural city tour, or a quick business stay,
                        our platform provides verified hotel listings, clear room specifications, and a hassle-free booking experience.
                    </p>
                </div>

                <div className="about-features-grid">
                    <div className="about-feature-card">
                        <div className="about-feature-icon">
                            <FaHotel />
                        </div>
                        <h3>Curated Hotels</h3>
                        <p>
                            Explore hotels across prime destinations with detailed descriptions, star ratings, and transparent pricing.
                        </p>
                    </div>

                    <div className="about-feature-card">
                        <div className="about-feature-icon">
                            <FaBed />
                        </div>
                        <h3>Room Transparency</h3>
                        <p>
                            Review bed types, guest capacity, and room amenities before booking so you always know what to expect.
                        </p>
                    </div>

                    <div className="about-feature-card">
                        <div className="about-feature-icon">
                            <FaCalendarCheck />
                        </div>
                        <h3>Instant Reservations</h3>
                        <p>
                            Easily check real-time availability, select your check-in and check-out dates, and secure your room in minutes.
                        </p>
                    </div>

                    <div className="about-feature-card">
                        <div className="about-feature-icon">
                            <FaShieldAlt />
                        </div>
                        <h3>Booking Management</h3>
                        <p>
                            View your active reservations in one place, review stay details, or manage cancellations with full transparency.
                        </p>
                    </div>
                </div>

                <div className="about-cta">
                    <h2>Ready to plan your next stay?</h2>
                    <p>Explore our wide selection of hotels and find the perfect room for your trip.</p>
                    <Link to="/hotels" className="about-cta-btn">
                        Browse Hotels
                    </Link>
                </div>
            </section>
        </main>
    );
}

export default About;
