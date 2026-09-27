import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Hero.css";

function Hero() {
    const navigate = useNavigate();
    const [location, setLocation] = useState("");
    const [date, setDate] = useState("");
    const [guests, setGuests] = useState("");

    function handleSearch() {
        const params = new URLSearchParams();
        if (location.trim()) {
            params.set("destination", location.trim().toLowerCase());
        }
        if (date) {
            params.set("checkIn", date);
        }
        if (guests) {
            params.set("guests", guests);
        }
        navigate(`/hotels${params.toString() ? `?${params.toString()}` : ""}`);
    }

    return (
        <section id="hero">
            <div id="hero-content">
                <h1>Book Your Next Destination</h1>
                <p>Your Stay, Your Comfort — Book luxury hotels and resorts all over the world</p>
                <div id="search-box">
                    <div>
                        <label htmlFor="hero-location">Location</label>
                        <input 
                            type="text" 
                            id="hero-location" 
                            placeholder="Enter Location" 
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />
                    </div>
                    <div>
                        <label htmlFor="hero-date">Check-in Date</label>
                        <input 
                            type="date" 
                            id="hero-date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                        />
                    </div>
                    <div>
                        <label htmlFor="hero-npeople">Number of People</label>
                        <input 
                            type="number" 
                            id="hero-npeople" 
                            placeholder="Guests"
                            min="1"
                            value={guests}
                            onChange={(e) => setGuests(e.target.value)}
                        />
                    </div>
                    <div id="search-btn">
                        <button type="button" onClick={handleSearch}>Search</button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;