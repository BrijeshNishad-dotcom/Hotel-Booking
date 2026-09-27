import "./ManageBookings.css";
import { RxCross2 } from "react-icons/rx";
import { useEffect, useState, useContext } from "react";
import api from "../api/api";
import { UserDataContext } from "../context/UserContext";

function ManageBookings() {
    const [isPopUpOpen, setIsPopUpOpen] = useState(false);
    const [data, setData] = useState([]);
    const [statusFilter, setStatusFilter] = useState("");
    const { user } = useContext(UserDataContext);
    const [currentBooking, setCurrentBooking] = useState(-1);

    function bookingStatusClass(status) {
        if (status === "confirmed" || status === "success") {
            return "status-confirmed";
        }
        else if (status === "cancelled") {
            return "status-cancelled";
        }
        else if (status === "refunded") {
            return "status-refunded";
        }
        else {
            return "status-pending";
        }
    }

    async function getData() {
        if (!user?.hotel) return;
        try {
            const res = await api.get(`/bookings/hotel/${user.hotel}`);
            setData(res?.data?.data || []);
        }
        catch (err) {
            console.log(err);
        }
    }

    async function updateBookingStatus(status, id) {
        try {
            const res = await api.put(`/bookings/${id}`, { status });
            if (res.status === 200 || res.status === 201) {
                alert(`Booking marked as ${status}`);
                getData();
                setIsPopUpOpen(false);
            }
        }
        catch (err) {
            console.log(err);
            alert(err?.response?.data?.message || "Failed to update booking status");
        }
    }

    useEffect(() => {
        if (user?.hotel) {
            getData();
        }
    }, [user]);

    function formatDate(dateStr) {
        if (!dateStr) return "N/A";
        try {
            return new Date(dateStr).toLocaleDateString();
        } catch {
            return dateStr;
        }
    }

    const filteredData = statusFilter
        ? data.filter((b) => b.status === statusFilter)
        : data;

    const activeBooking = currentBooking >= 0 && data[currentBooking] ? data[currentBooking] : null;

    return (
        <>
            {isPopUpOpen && activeBooking && <div className="manage-bookings-pop-up" onClick={() => setIsPopUpOpen(false)}>
                <div className="manage-bookings-pop-up-container" onClick={(e) => e.stopPropagation()}>
                    <div className="add-room-pop-up-header">
                        <h2>Booking Details</h2>
                        <span className="close-pop-up">
                            <RxCross2 onClick={() => setIsPopUpOpen(false)} />
                        </span>
                    </div>

                    <div className="manage-booking-grid">
                        <div className="manage-bookings-columns">
                            <span className="manage-booking-column-label">Booking Id</span>
                            <span className="manage-booking-column-value">{activeBooking._id}</span>
                        </div>
                        <div className="manage-bookings-columns">
                            <span className="manage-booking-column-label">User Id</span>
                            <span className="manage-booking-column-value">{activeBooking.user_id?._id || "N/A"}</span>
                        </div>
                        <div className="manage-bookings-columns">
                            <span className="manage-booking-column-label">User Name</span>
                            <span className="manage-booking-column-value">
                                {(activeBooking.user_id?.first_name || "") + " " + (activeBooking.user_id?.last_name || "")}
                            </span>
                        </div>
                        <div className="manage-bookings-columns">
                            <span className="manage-booking-column-label">User Email</span>
                            <span className="manage-booking-column-value">{activeBooking.user_id?.email || "N/A"}</span>
                        </div>
                        <div className="manage-bookings-columns">
                            <span className="manage-booking-column-label">User Phone Number</span>
                            <span className="manage-booking-column-value">{activeBooking.user_id?.phone || "N/A"}</span>
                        </div>
                        <div className="manage-bookings-columns">
                            <span className="manage-booking-column-label">Alternate Phone Number</span>
                            <span className="manage-booking-column-value">{activeBooking.alternate_phone_number || "N/A"}</span>
                        </div>
                        <div className="manage-bookings-columns">
                            <span className="manage-booking-column-label">Date Of Birth</span>
                            <span className="manage-booking-column-value">{formatDate(activeBooking.user_id?.date_of_birth)}</span>
                        </div>
                        <div className="manage-bookings-columns">
                            <span className="manage-booking-column-label">Room Name</span>
                            <span className="manage-booking-column-value">{activeBooking.room_id?.name || "N/A"}</span>
                        </div>
                        <div className="manage-bookings-columns">
                            <span className="manage-booking-column-label">Check In Date</span>
                            <span className="manage-booking-column-value">{formatDate(activeBooking.check_in_date)}</span>
                        </div>
                        <div className="manage-bookings-columns">
                            <span className="manage-booking-column-label">Check Out Date</span>
                            <span className="manage-booking-column-value">{formatDate(activeBooking.check_out_date)}</span>
                        </div>
                        <div className="manage-bookings-columns">
                            <span className="manage-booking-column-label">Final Amount</span>
                            <span className="manage-booking-column-value">₹{activeBooking.final_amount}</span>
                        </div>
                        <div className="manage-bookings-columns">
                            <span className="manage-booking-column-label">Status</span>
                            <span className="manage-booking-column-value">
                                <span className={bookingStatusClass(activeBooking.status)} style={{ display: "inline-block" }}>
                                    {activeBooking.status}
                                </span>
                            </span>
                        </div>
                        <div className="manage-bookings-columns">
                            <span className="manage-booking-column-label">Payment Status</span>
                            <span className="manage-booking-column-value">{activeBooking.payment_status}</span>
                        </div>
                        <div className="manage-bookings-columns">
                            <span className="manage-booking-column-label">Payment Method</span>
                            <span className="manage-booking-column-value">{activeBooking.payment_method}</span>
                        </div>
                        <div className="manage-bookings-columns">
                            <span className="manage-booking-column-label">Transaction Id</span>
                            <span className="manage-booking-column-value">{activeBooking.transaction_id || "N/A"}</span>
                        </div>
                        <div className="manage-bookings-columns special-requests-column">
                            <span className="manage-booking-column-label">Special Requests</span>
                            <span className="manage-booking-column-value">{activeBooking.special_requests || "None"}</span>
                        </div>
                    </div>

                    <div className="manage-bookings-pop-up-footer">
                        {activeBooking.status !== "confirmed" && (
                            <button className="confirm-booking-btn" type="button" onClick={() => {
                                updateBookingStatus("confirmed", activeBooking._id);
                            }}>Confirm Booking</button>
                        )}
                        {activeBooking.status !== "cancelled" && (
                            <button className="cancel-booking-btn" type="button" onClick={() => {
                                updateBookingStatus("cancelled", activeBooking._id);
                            }}>Cancel Booking</button>
                        )}
                        {activeBooking.status !== "completed" && (
                            <button className="mark-complete-booking-btn" type="button" onClick={() => {
                                updateBookingStatus("completed", activeBooking._id);
                            }}>Mark As Completed</button>
                        )}
                        <button onClick={() => setIsPopUpOpen(false)} className="close-btn" type="button">Close</button>
                    </div>
                </div>
            </div>}

            <section className="manage-bookings">
                <div className="manage-bookings-header">
                    <h1>All Bookings</h1>
                    <div className="manage-bookings-filter">
                        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                            <option value="">All Statuses</option>
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="cancelled">Cancelled</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>
                </div>

                <div className="manage-bookings-content">
                    <table className="manage-bookings-table">
                        <thead>
                            <tr>
                                <th>Booking ID</th>
                                <th>Guest</th>
                                <th>Room</th>
                                <th>Check-In</th>
                                <th>Check-Out</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th>Payment</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                filteredData.length > 0 ? (
                                    filteredData.map((bookingData, index) => {
                                        return <tr key={bookingData._id || index}>
                                            <td>{bookingData._id ? bookingData._id.substring(0, 8) + "..." : "N/A"}</td>
                                            <td>{bookingData?.user_id?.first_name || "Guest"}</td>
                                            <td>{bookingData?.room_id?.name || "Room"}</td>
                                            <td>{formatDate(bookingData.check_in_date)}</td>
                                            <td>{formatDate(bookingData.check_out_date)}</td>
                                            <td>₹{bookingData.final_amount}</td>
                                            <td><span className={bookingStatusClass(bookingData.status)}>{bookingData.status}</span></td>
                                            <td><span className={bookingStatusClass(bookingData.payment_status)}>{bookingData.payment_status}</span></td>
                                            <td><button className="view-booking-btn" type="button" onClick={() => {
                                                const originalIndex = data.findIndex(b => b._id === bookingData._id);
                                                setCurrentBooking(originalIndex >= 0 ? originalIndex : index);
                                                setIsPopUpOpen(true);
                                            }}>View</button></td>
                                        </tr>;
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan="9" style={{ padding: "40px", color: "var(--gray)" }}>
                                            No bookings found.
                                        </td>
                                    </tr>
                                )
                            }
                        </tbody>
                    </table>
                </div>
            </section>
        </>
    );
}

export default ManageBookings;