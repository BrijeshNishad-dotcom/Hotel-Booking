import "./MyBookings.css";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import { UserDataContext } from "../context/UserContext";

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [statusFilter, setStatusFilter] = useState("");
    const { user, loading } = useContext(UserDataContext);

    async function getData() {
        if (!user) return;
        const userId = user.id || user._id;
        if (!userId) return;
        try {
            const res = await api.get(`/bookings/user/${userId}`);
            setBookings(res?.data?.data || []);
        }
        catch (err) {
            console.log(err);
        }
    }

    async function cancelBooking(id) {
        if (!window.confirm("Are you sure you want to cancel this booking?")) return;
        try {
            const res = await api.put(`/bookings/cancel/${id}`);
            if (res.status === 200) {
                alert("Booking Cancelled Successfully");
                getData();
            }
        }
        catch (err) {
            console.log(err);
            alert(err?.response?.data?.message || "Internal Server Error");
        }
    }

    useEffect(() => {
        if (!loading && user) {
            getData();
        }
    }, [loading, user]);

    function formatDate(dateStr) {
        if (!dateStr) return "N/A";
        try {
            return new Date(dateStr).toLocaleDateString();
        } catch {
            return dateStr;
        }
    }

    function getBookingAction(status, id) {
        if (status === "pending" || status === "confirmed") {
            return (
                <div className="my-booking-action">
                    <div className="my-booking-action-btn cancel-booking" onClick={() => cancelBooking(id)}>
                        <span>Cancel Booking</span>
                    </div>
                </div>
            );
        }
        else if (status === "cancelled") {
            return (
                <div className="my-booking-action">
                    <div className="canceled-booking">
                        <span>Cancelled</span>
                    </div>
                </div>
            );
        }
        return (
            <div className="my-booking-action">
                <div className="my-booking-action-btn write-review">
                    <span>{status === "completed" ? "Completed" : "Write Review"}</span>
                </div>
            </div>
        );
    }

    const filteredBookings = statusFilter
        ? bookings.filter((b) => b.status === statusFilter)
        : bookings;

    if (loading) {
        return (
            <div style={{ textAlign: "center", padding: "80px 20px" }}>
                <h2>Loading Bookings...</h2>
            </div>
        );
    }

    if (!user) {
        return (
            <div style={{ textAlign: "center", padding: "80px 20px" }}>
                <h2>Please Login</h2>
                <p style={{ margin: "15px 0" }}>You need to be logged in to view your bookings.</p>
                <Link to="/login" style={{ color: "var(--primary)", fontWeight: 600 }}>Go to Login</Link>
            </div>
        );
    }

    return (
        <section className="my-bookings-main">
            <div className="my-bookings-header">
                <div className="my-bookings-header-main">
                    <h2>My Bookings</h2>
                </div>

                <div className="my-bookings-filter">
                    <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                        <option value="">All Statuses</option>
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="cancelled">Cancelled</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>
            </div>

            <div className="my-bookings-container">
                {
                    filteredBookings.length > 0 ? (
                        filteredBookings.map((data, index) => {
                            return (
                                <div className="my-booking-card" key={data._id || index}>
                                    <div className="my-booking-card-header">
                                        <div className="my-booking-hotel-name">
                                            <h2>{data?.hotel_id?.name || "Hotel"}</h2>
                                            <div className="hotel-location">
                                                <span>{data?.hotel_id?.address}</span>
                                            </div>
                                        </div>
                                        <div className="booking-id">
                                            <span>Booking Id: {data?._id?.substring(0, 8)}</span>
                                        </div>
                                    </div>
                                    <div className="my-booking-card-info">
                                        <div>
                                            <span>Check-In Date</span>
                                            <span style={{ fontWeight: 500 }}>{formatDate(data?.check_in_date)}</span>
                                        </div>
                                        <div>
                                            <span>Check-Out Date</span>
                                            <span style={{ fontWeight: 500 }}>{formatDate(data?.check_out_date)}</span>
                                        </div>
                                        <div>
                                            <span>Booking Date</span>
                                            <span>{formatDate(data?.createdAt)}</span>
                                        </div>
                                        <div>
                                            <span>Number Of Guests</span>
                                            <span>{data?.number_of_guests}</span>
                                        </div>
                                        <div>
                                            <span>Room Name</span>
                                            <span>{data?.room_id?.name || "Standard Room"}</span>
                                        </div>
                                        <div>
                                            <span>Payment Status</span>
                                            <span style={{ textTransform: "capitalize", fontWeight: 500 }}>{data?.payment_status}</span>
                                        </div>
                                    </div>
                                    <div className="my-booking-card-footer">
                                        <div className="my-booking-price">
                                            <span>₹{data?.final_amount}</span>
                                        </div>
                                        {getBookingAction(data?.status, data._id)}
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div style={{ textAlign: "center", padding: "60px 20px", background: "#fff", borderRadius: "12px", boxShadow: "var(--shadow)" }}>
                            <h3>No bookings found.</h3>
                            <p style={{ marginTop: "10px", color: "var(--gray)" }}>
                                <Link to="/hotels" style={{ color: "var(--primary)", textDecoration: "none", fontWeight: 600 }}>Explore hotels</Link> and make your first reservation!
                            </p>
                        </div>
                    )
                }
            </div>
        </section>
    );
}

export default MyBookings;