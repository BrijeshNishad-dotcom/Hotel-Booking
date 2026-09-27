import React, { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import "./Contact.css";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message) {
            alert("Please fill in all required fields.");
            return;
        }
        setSubmitted(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
    };

    return (
        <main className="contact-page">
            <section className="contact-hero">
                <h1>Contact Us</h1>
                <p>Have questions about a hotel, room, or your reservation? We are here to help.</p>
            </section>

            <section className="contact-content">
                <div className="contact-grid">
                    {/* Contact Information */}
                    <div className="contact-info-panel">
                        <h2>Get In Touch</h2>
                        <p className="contact-info-desc">
                            Our team is available to assist you with inquiries regarding hotels, bookings, and platform support.
                        </p>

                        <div className="contact-details-list">
                            <div className="contact-detail-item">
                                <div className="contact-icon-box">
                                    <FaEnvelope />
                                </div>
                                <div>
                                    <span className="contact-label">Email Support</span>
                                    <p className="contact-value">support@hotelbooking.local</p>
                                </div>
                            </div>

                            <div className="contact-detail-item">
                                <div className="contact-icon-box">
                                    <FaPhoneAlt />
                                </div>
                                <div>
                                    <span className="contact-label">Customer Helpline</span>
                                    <p className="contact-value">+1 (800) 555-0199</p>
                                </div>
                            </div>

                            <div className="contact-detail-item">
                                <div className="contact-icon-box">
                                    <FaMapMarkerAlt />
                                </div>
                                <div>
                                    <span className="contact-label">Location</span>
                                    <p className="contact-value">124 Hotel Plaza, Suite 400</p>
                                </div>
                            </div>

                            <div className="contact-detail-item">
                                <div className="contact-icon-box">
                                    <FaClock />
                                </div>
                                <div>
                                    <span className="contact-label">Hours of Operation</span>
                                    <p className="contact-value">Monday – Saturday: 9:00 AM – 8:00 PM</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="contact-form-panel">
                        <h2>Send a Message</h2>
                        {submitted ? (
                            <div className="contact-success-message">
                                <h3>Thank you for reaching out!</h3>
                                <p>Your message has been received. Our team will get back to you shortly.</p>
                                <button
                                    type="button"
                                    className="contact-again-btn"
                                    onClick={() => setSubmitted(false)}
                                >
                                    Send Another Message
                                </button>
                            </div>
                        ) : (
                            <form className="contact-form" onSubmit={handleSubmit}>
                                <div className="contact-form-group">
                                    <label htmlFor="name">Your Name *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>

                                <div className="contact-form-group">
                                    <label htmlFor="email">Email Address *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                        required
                                    />
                                </div>

                                <div className="contact-form-group">
                                    <label htmlFor="subject">Subject</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        placeholder="Booking inquiry, hotel question, etc."
                                    />
                                </div>

                                <div className="contact-form-group">
                                    <label htmlFor="message">Message *</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows="5"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="How can we assist you today?"
                                        required
                                    ></textarea>
                                </div>

                                <button type="submit" className="contact-submit-btn">
                                    Submit Inquiry
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Contact;
