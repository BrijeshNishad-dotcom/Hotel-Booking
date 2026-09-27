import "./ManageRooms.css";
import { LuUsers } from "react-icons/lu";
import { FaBed, FaEdit } from "react-icons/fa";
import { FaRegMap } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";
import { useState, useEffect, useContext } from "react";
import { useLocation } from "react-router-dom";
import api from "../api/api";
import { UserDataContext } from "../context/UserContext";
import { getRoomImageUrl, handleImageError } from "../utils/imageUrl";

function ManageRooms() {
    const location = useLocation();
    const [isPopUpOpen, setIsPopUpOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [existingFile, setExistingFile] = useState("");
    const [roomsData, setRoomsData] = useState([]);
    const [data, setData] = useState({
        name: "",
        description: "",
        base_price: "",
        total_rooms: "",
        capacity: "",
        size_sqft: "",
        bed_type: { King: "", Queen: "", Twin: "" },
        image: ""
    });
    const { user } = useContext(UserDataContext);
    const [hotelId, setHotelId] = useState(user?.hotel || location?.state?.hotelId || "");

    useEffect(() => {
        if (user?.hotel) {
            setHotelId(user.hotel);
        } else if (location?.state?.hotelId) {
            setHotelId(location.state.hotelId);
        } else if (user?.id || user?._id) {
            api.get(`/hotels/user/${user.id || user._id}`)
                .then(res => {
                    if (res?.data?.data?._id) {
                        setHotelId(res.data.data._id);
                    }
                })
                .catch(err => console.log(err));
        }
    }, [user, location?.state]);

    useEffect(() => {
        if (location?.state?.openAddRoom) {
            setData({
                name: "",
                description: "",
                base_price: "",
                total_rooms: "",
                capacity: "",
                size_sqft: "",
                bed_type: { King: "", Queen: "", Twin: "" },
                image: ""
            });
            setIsEditMode(false);
            setIsPopUpOpen(true);
        }
    }, [location?.state]);

    async function getData(targetHotelId) {
        const idToUse = targetHotelId || hotelId || user?.hotel || location?.state?.hotelId;
        if (!idToUse) return;
        try {
            const res = await api.get(`/room/${idToUse}`);
            setRoomsData(res.data?.data || []);
        } catch (err) {
            console.log(err);
        }
    }

    function handleChange(e) {
        const label = e.target.name;
        let value;
        if (label == "image") {
            value = e.target.files[0];
        }
        else {
            value = e.target.value;
        }
        setData({ ...data, [label]: value });
    }

    useEffect(() => {
        if (hotelId) {
            getData(hotelId);
        }
    }, [hotelId]);

    async function handleSubmit() {
        try {
            const formData = new FormData();
            for (let i in data) {
                if (i == "bed_type") {
                    formData.append(i, JSON.stringify(data[i]));
                }
                else {
                    formData.append(i, data[i]);
                }
            }
            if (!isEditMode) {
                const targetHotelId = hotelId || user?.hotel || location?.state?.hotelId;
                if (targetHotelId) {
                    formData.append("hotel_id", targetHotelId);
                }
            }
            if (isEditMode) {
                formData.append("existingFile", existingFile);
                const res = await api.put(`/room/${data._id}`, formData, {
                    headers: { "Content-Type": "multipart/form-data" }
                });
                if (res.status == 200) {
                    alert("Room Updated Successfully");
                    setIsPopUpOpen(false);
                    getData(hotelId);
                }
            }
            else {
                const res = await api.post("/room", formData, {
                    headers: { "Content-Type": "multipart/form-data" }
                });
                if (res.status == 201) {
                    alert("Room Added Successfully");
                    setIsPopUpOpen(false);
                    setData({
                        name: "",
                        description: "",
                        base_price: "",
                        total_rooms: "",
                        capacity: "",
                        size_sqft: "",
                        bed_type: { King: "", Queen: "", Twin: "" },
                        image: ""
                    });
                    getData(hotelId);
                }
            }
        }
        catch (err) {
            alert(err?.response?.data?.message || "Internal Server Error");
            console.log(err);
        }
    }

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

    async function handleDeleteRoom(room) {
        const id = room._id;
        if (!window.confirm("Are you sure you want to delete this room?")) return;
        try {
            const res = await api.delete(`/room/${id}`);
            if (res.status == 200) {
                alert("Room Deleted Successfully");
                getData(hotelId);
            }
        }
        catch (err) {
            alert(err?.response?.data?.message || "Internal Server Error");
            console.log(err);
        }
    }

    function resolveRoomImage(img) {
        return getRoomImageUrl(img);
    }

    return (
        <>
            {isPopUpOpen && <div className="add-room-pop-up">
                <div className="add-room-pop-up-container">
                    <div className="add-room-pop-up-header">
                        <h2>{isEditMode ? "Edit Room" : "Add Room"}</h2>
                        <span className="close-pop-up">
                            <RxCross2 onClick={() => setIsPopUpOpen(false)} />
                        </span>
                    </div>

                    <form className="add-room-form-grid" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
                        <div className="add-room-form-columns">
                            <label htmlFor="room-name">Room Name</label>
                            <input type="text" id="room-name" name="name" value={data.name} onChange={handleChange} required />
                        </div>
                        <div className="add-room-form-columns">
                            <label htmlFor="price">Base Price</label>
                            <input type="number" id="price" value={data.base_price} name="base_price" onChange={handleChange} required />
                        </div>
                        <div className="add-room-form-columns">
                            <label htmlFor="total_rooms">Total Rooms</label>
                            <input type="number" value={data.total_rooms} id="total_rooms" name="total_rooms" onChange={handleChange} required />
                        </div>
                        <div className="add-room-form-columns">
                            <label htmlFor="capacity">Capacity (Guests)</label>
                            <input type="number" value={data.capacity} name="capacity" id="capacity" onChange={handleChange} required />
                        </div>
                        <div className="add-room-form-columns">
                            <label htmlFor="size_sqft">Size (in sq feet)</label>
                            <input type="number" value={data.size_sqft} name="size_sqft" id="size_sqft" onChange={handleChange} />
                        </div>
                        <div className="add-room-form-columns">
                            <label htmlFor="description">Description</label>
                            <textarea value={data.description} name="description" id="description" onChange={handleChange}></textarea>
                        </div>
                        <div className="add-room-bed">
                            <label>Beds Configuration</label>
                            <div className="add-room-form-columns">
                                <label htmlFor="king_bed">King Beds</label>
                                <input type="number" value={data?.bed_type?.King ?? ""} id="king_bed" onChange={(e) => {
                                    setData({ ...data, bed_type: { ...data.bed_type, King: e.target.value } });
                                }} />
                            </div>
                            <div className="add-room-form-columns">
                                <label htmlFor="queen_bed">Queen Beds</label>
                                <input type="number" onChange={(e) => {
                                    setData({ ...data, bed_type: { ...data.bed_type, Queen: e.target.value } });
                                }} id="queen_bed" value={data?.bed_type?.Queen ?? ""} />
                            </div>
                            <div className="add-room-form-columns">
                                <label htmlFor="twin_bed">Twin Beds</label>
                                <input type="number" onChange={(e) => {
                                    setData({ ...data, bed_type: { ...data.bed_type, Twin: e.target.value } });
                                }} value={data?.bed_type?.Twin ?? ""} id="twin_bed" />
                            </div>
                        </div>
                        <div className="add-room-form-columns">
                            <label htmlFor="image">Image</label>
                            <input type="file" onChange={(e) => {
                                setExistingFile("");
                                handleChange(e);
                            }} name="image" id="image" />
                        </div>
                    </form>

                    <div className="add-room-pop-up-footer">
                        <button type="button" onClick={handleSubmit}>Submit</button>
                        <button type="button" onClick={() => setIsPopUpOpen(false)}>Cancel</button>
                    </div>
                </div>
            </div>}

            <section className="manage-rooms">
                <div className="manage-rooms-header">
                    <h1>Manage Rooms</h1>
                    <div className="add-room-btn">
                        <button onClick={() => {
                            setData({
                                name: "",
                                description: "",
                                base_price: "",
                                total_rooms: "",
                                capacity: "",
                                size_sqft: "",
                                bed_type: { King: "", Queen: "", Twin: "" },
                                image: ""
                            });
                            setIsEditMode(false);
                            setIsPopUpOpen(true);
                        }}>Add Room</button>
                    </div>
                </div>

                <div className="manage-rooms-rooms-grid">
                    {
                        roomsData.length > 0 ? (
                            roomsData.map((roomData, index) => {
                                const roomImg = resolveRoomImage(roomData.image);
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
                                                        <span>
                                                            {getBedNames(roomData.bed_type)}
                                                        </span>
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
                                                <div className="manage-room-book-btn">
                                                    <FaEdit className="edit-room-btn" onClick={() => {
                                                        setData({ 
                                                            ...roomData, 
                                                            image: "", 
                                                            bed_type: roomData.bed_type || { King: "", Queen: "", Twin: "" } 
                                                        });
                                                        setExistingFile(roomData.image);
                                                        setIsEditMode(true);
                                                        setIsPopUpOpen(true);
                                                    }} title="Edit Room" />
                                                    <MdDelete className="delete-room-btn" onClick={() => handleDeleteRoom(roomData)} title="Delete Room" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <p style={{ color: "var(--gray)", padding: "20px 0" }}>No rooms added yet. Click &quot;Add Room&quot; above to create one.</p>
                        )
                    }
                </div>
            </section>
        </>
    );
}

export default ManageRooms;