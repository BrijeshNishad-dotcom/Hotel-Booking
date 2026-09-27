import { useNavigate } from "react-router-dom";
import "./HotelCard.css";
import { FaLocationDot } from "react-icons/fa6";
import { IoStarSharp } from "react-icons/io5";
import { getHotelImageUrl, handleImageError } from "../utils/imageUrl";

function HotelCard({ data, isFeatured: _isFeatured = false }) {
    const navigate = useNavigate();

    const rawImage = (Array.isArray(data?.images) && data.images.length > 0)
        ? data.images[0]
        : (data?.image || data?.images || "");
    const imageUrl = getHotelImageUrl(rawImage);

    const ratingVal = data?.star_rating || data?.rating || 3;
    const hotelId = data?._id || data?.id;

    return (
        <div id="hotel-card" className="hotel-card">
            <div id="hotel-image">
                <img src={imageUrl} alt={data?.name || "Hotel"} onError={handleImageError} />
                {data?.category && <div id="hotel-category">{data.category}</div>}
            </div>
            <div id="hotel-data">
                <div id="hotel-location">
                    <FaLocationDot />
                    <span>{data?.address || `${data?.city || ""}, ${data?.country || ""}`}</span>
                </div>
                <div id="hotel-name">
                    <span>{data?.name}</span>
                </div>
                <div id="hotel-rating">
                    <span>
                        <IoStarSharp style={{ fontSize: "12px", marginRight: "3px" }} />
                        {ratingVal}
                    </span>
                </div>
                <div id="hotel-price">
                    <p>₹{data?.price}</p>
                    <span>/night</span>
                </div>
                <div id="hotel-book-btn">
                    <button type="button" onClick={() => {
                        navigate(`/hotel/${hotelId}`);
                    }}>Book Now</button>
                </div>
            </div>
        </div>
    );
}

export default HotelCard;