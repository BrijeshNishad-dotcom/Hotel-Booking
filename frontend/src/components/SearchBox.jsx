import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "./SearchBox.css";

function SearchBox() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const [location, setLocation] = useState(searchParams.get("destination") || "");
    const [checkIn, setCheckIn] = useState(searchParams.get("checkIn") || "");
    const [checkOut, setCheckOut] = useState(searchParams.get("checkOut") || "");
    const [guests, setGuests] = useState(searchParams.get("guests") || "");

    function handleSearch() {
        const params = new URLSearchParams(searchParams);
        if (location.trim()) {
            params.set("destination", location.trim().toLowerCase());
        } else {
            params.delete("destination");
        }
        if (checkIn) {
            params.set("checkIn", checkIn);
        } else {
            params.delete("checkIn");
        }
        if (checkOut) {
            params.set("checkOut", checkOut);
        } else {
            params.delete("checkOut");
        }
        if (guests) {
            params.set("guests", guests);
        } else {
            params.delete("guests");
        }
        params.set("page", "1");
        navigate(`/hotels?${params.toString()}`);
    }

    return (
        <section className="search-box-conatiner">
            <div className="search-box">
                <div className="search-box-input-conatiner">
                    <label htmlFor="location">Location</label>
                    <input 
                        type="text" 
                        id="location" 
                        placeholder="City name (e.g. Jaipur)" 
                        value={location} 
                        onChange={(e) => setLocation(e.target.value)} 
                    />
                </div>
                <div className="search-box-input-conatiner">
                    <label htmlFor="check-in-date">Check-in date</label>
                    <input 
                        type="date" 
                        id="check-in-date" 
                        value={checkIn} 
                        onChange={(e) => setCheckIn(e.target.value)} 
                    />
                </div>
                <div className="search-box-input-conatiner">
                    <label htmlFor="check-out-date">Check-out date</label>
                    <input 
                        type="date" 
                        id="check-out-date" 
                        value={checkOut} 
                        onChange={(e) => setCheckOut(e.target.value)} 
                    />
                </div>
                <div className="search-box-input-conatiner">
                    <label htmlFor="number-of-people">Number of people</label>
                    <input 
                        type="number" 
                        id="number-of-people" 
                        placeholder="Guests" 
                        min="1"
                        value={guests} 
                        onChange={(e) => setGuests(e.target.value)} 
                    />
                </div>
                <div className="search-box-button">
                    <button type="button" onClick={handleSearch}>Search</button>
                </div>
            </div>
        </section>
    );
}

export default SearchBox;