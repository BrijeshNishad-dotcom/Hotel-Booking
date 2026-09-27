import { useParams } from "react-router-dom";
import "./HotelDetails.css";
import { useContext, useEffect, useState } from "react";
import { IoStarSharp } from "react-icons/io5";
import { LuUsers } from "react-icons/lu";
import { FaBed } from "react-icons/fa";
import { FaRegMap } from "react-icons/fa";
import BookHotelPopUp from "../components/BookHotelPopUp";
import { UserDataContext } from "../context/UserContext";
import { HotelDetailsDataProvider } from "../context/HotelDetailsContext";
import api from "../api/api";
import { getHotelImageUrl, getRoomImageUrl, handleImageError } from "../utils/imageUrl";

function HotelDetails() {
    const { id } = useParams();
    const [hotelData, setHotelData] = useState({});
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(0);
    const { user } = useContext(UserDataContext);
    const { isPopupOpen, setIsPopUpOpen, setCurrBookingDetails, setUserBookingData, userBookingData } = useContext(HotelDetailsDataProvider);

    async function getData() {
        try {
            const res = await api.get(`/hotels/hotel/${id}`);
            if (res.status == 200) {
                setHotelData(res?.data?.data);
            }
        }
        catch (err) {
            console.log(err);
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getData();
    }, [id]);

    const hotelFacts = [
        { key: "Contact Email", value: hotelData?.contact_email || "N/A" },
        { key: "Contact Phone", value: hotelData?.contact_phone || "N/A" },
        { key: "Check-In Time", value: hotelData?.check_in_time || "12:00 PM" },
        { key: "Check-Out Time", value: hotelData?.check_out_time || "11:00 AM" },
        { key: "Pets Allowed", value: hotelData?.policies?.pets ? "Yes" : "No" }
    ];

    function getBedNames(bed_types) {
        if (!bed_types || typeof bed_types !== "object") return "Standard Bed";
        let ans = "";
        let arr = Object.entries(bed_types);
        for (let i of arr) {
            if (i[1] > 0) {
                ans += `${i[1]} ${i[0]} Bed + `;
            }
        }
        ans = ans.substring(0, ans.length - 2);
        return ans || "Standard Bed";
    }

    function handleRoomBook(roomData, roomIndex) {
        if (!user) {
            alert("Please login to book a room");
            return;
        }
        setCurrBookingDetails({ hotel: hotelData, roomIndex: roomIndex });
        setIsPopUpOpen(true);
        setUserBookingData({
            ...userBookingData, 
            user_id: user.id || user._id, 
            hotel_id: hotelData._id, 
            room_id: roomData._id,
            total_amount: roomData.base_price,
            tax_amount: Math.round(roomData.base_price * 0.18),
            final_amount: Math.round(roomData.base_price * 1.18)
        });
    }

    if (loading) {
        return (
            <div style={{ textAlign: "center", padding: "100px 20px" }}>
                <h2>Loading Hotel Details...</h2>
            </div>
        );
    }

    if (!hotelData || !hotelData.name) {
        return (
            <div style={{ textAlign: "center", padding: "100px 20px" }}>
                <h2>Hotel Not Found</h2>
                <p>The hotel you requested does not exist or has been removed.</p>
            </div>
        );
    }

    const imagesList = Array.isArray(hotelData.images) && hotelData.images.length > 0
        ? hotelData.images
        : (hotelData.image ? [hotelData.image] : []);

    const activeRawImage = imagesList[selectedImage] || imagesList[0] || "";
    const currentMainImage = getHotelImageUrl(activeRawImage);

    return (
        <>
            {isPopupOpen && <BookHotelPopUp />}

            <section className="hotel-details-main">
                <div className="hotel-details">
                    <div className="hotel-images">
                        <div className="main-image">
                            <img src={currentMainImage} alt={hotelData.name} onError={handleImageError} />
                        </div>
                        <div className="images-card-container">
                            {
                                imagesList.map((hotelImage, index) => {
                                    return (
                                        <div 
                                            className={`image-card ${index === selectedImage ? "selected" : ""}`} 
                                            key={index} 
                                            onClick={() => setSelectedImage(index)}
                                        >
                                            <img src={getHotelImageUrl(hotelImage)} alt={`${hotelData.name} ${index + 1}`} onError={handleImageError} />
                                        </div>
                                    );
                                })
                            }
                        </div>
                    </div>
                    <div className="hotel-content">
                        <h1>{hotelData.name}</h1>
                        <div className="hotel-location">
                            <span>{hotelData.address}</span>
                        </div>
                        <div className="hotel-ratings">
                            <span>{hotelData.star_rating || 3}</span>
                            <div className="stars">
                                {
                                    Array.from({ length: Math.max(1, hotelData.star_rating || 3) }, (_, index) => {
                                        return <IoStarSharp key={index} className="star" />;
                                    })
                                }
                            </div>
                        </div>
                        <div className="hotel-price">
                            ₹{hotelData.price} <span>/ night avg</span>
                        </div>
                        <div className="hotel-description">
                            <p>{hotelData.description}</p>
                        </div>
                        <div className="hotel-booking-btn">
                            <button type="button" onClick={() => {
                                document.querySelector(".rooms-container")?.scrollIntoView({ behavior: "smooth" });
                            }}>Book Now</button>
                        </div>
                    </div>
                </div>

                <div className="hotel-facts">
                    <h2>Hotel Facts</h2>
                    {
                        hotelFacts.map((fact, index) => {
                            return (
                                <div className="hotel-fact" key={index} style={{ borderBottom: index === hotelFacts.length - 1 ? "none" : undefined }}>
                                    <span>{fact.key}</span>
                                    <span>{fact.value}</span>
                                </div>
                            );
                        })
                    }
                </div>

                <div className="rooms-container">
                    <h2>Available Rooms</h2>
                    <div className="rooms-grid">
                        {
                            hotelData?.rooms && hotelData.rooms.length > 0 ? (
                                hotelData.rooms.map((roomData, index) => {
                                    const roomImg = getRoomImageUrl(roomData.image);
                                    return (
                                        <div className="room-card" key={roomData._id || index}>
                                            <div className="room-image">
                                                <img src={roomImg} alt={roomData.name} onError={handleImageError} />
                                            </div>
                                            <div className="room-details">
                                                <div className="room-header">
                                                    <h3>{roomData?.name}</h3>
                                                    <div className="room-info">
                                                        <div>
                                                            <span><LuUsers /></span>
                                                            <span>{roomData.capacity} Adults</span>
                                                        </div>
                                                        <div>
                                                            <span><FaBed /></span>
                                                            <span>{getBedNames(roomData.bed_type)}</span>
                                                        </div>
                                                        <div>
                                                            <span><FaRegMap /></span>
                                                            <span>{roomData.size_sqft} sq feet</span>
                                                        </div>
                                                    </div>
                                                    <div className="room-description">
                                                        {roomData.description}
                                                    </div>
                                                </div>
                                                <div className="room-footer">
                                                    <div className="room-price">
                                                        <span>₹{roomData.base_price}</span>
                                                        <span>/ night</span>
                                                    </div>
                                                    <div className="room-book-btn">
                                                        <button type="button" onClick={() => handleRoomBook(roomData, index)}>
                                                            Book
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <p style={{ color: "var(--gray)", padding: "20px 0" }}>No rooms currently listed for this hotel.</p>
                            )
                        }
                    </div>
                </div>
            </section>
        </>
    );
}

export default HotelDetails;