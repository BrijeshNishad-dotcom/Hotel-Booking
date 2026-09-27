import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { UserDataContext } from "../context/UserContext";
import "./RegisterHotel.css";

function RegisterHotel() {
    const navigate = useNavigate();
    const { user, checkLogin } = useContext(UserDataContext);
    const [images, setImages] = useState([]);
    const [registeredHotel, setRegisteredHotel] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [data, setData] = useState({
        name: "",
        description: "",
        address: "",
        city: "",
        state: "",
        country: "",
        category: "",
        star_rating: "",
        images: [],
        contact_email: "",
        contact_phone: "",
        check_in_time: "",
        check_out_time: "",
        price: "",
        policies: { cancellation: "", pets: false },
    });

    function handleChange(e) {
        const label = e.target.name;
        let value;
        if (label == "profile_picture_url") {
            value = e.target.files[0];
        }
        else {
            value = e.target.value;
        }
        setData({ ...data, [label]: value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            setIsSubmitting(true);
            const formData = new FormData();
            for (let i in data) {
                if (i == "policies") { 
                    formData.append(i, JSON.stringify(data[i]));
                }
                else if(i=="images"){
                    for(let image of images){
                        formData.append("images", image);
                    }
                }
                else {
                    formData.append(i, data[i]);
                }
            }
            const res = await api.post("/hotels/hotel", formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });
            if (res.status == 201) {
                if (checkLogin) {
                    await checkLogin();
                }
                const createdHotel = res.data?.data || {
                    _id: res.data?.hotelId,
                    name: data.name
                };
                setRegisteredHotel({
                    _id: createdHotel._id || res.data?.hotelId,
                    name: data.name,
                    city: data.city,
                    address: data.address
                });
                alert("Hotel Registered Successfully! You can now add rooms to your hotel.");
            }
        }
        catch (err) {
            alert(err?.response?.data?.message || "Internal Server Error");
            console.log(err);
        }
        finally {
            setIsSubmitting(false);
        }
    }

    function handleRegisterAnother() {
        setRegisteredHotel(null);
        setData({
            name: "",
            description: "",
            address: "",
            city: "",
            state: "",
            country: "",
            category: "",
            star_rating: "",
            images: [],
            contact_email: "",
            contact_phone: "",
            check_in_time: "",
            check_out_time: "",
            price: "",
            policies: { cancellation: "", pets: false },
        });
        setImages([]);
    }

    function handleImageChange(e) {
        let currImages = e.target.files;
        const temp = [...images, ...currImages];
        setImages(temp);
        setData({ ...data, images: temp });
    }

    function handleRemoveImage(index) {
        const temp = images.filter((_, ix) => ix != index);
        setImages(temp);
        setData({ ...data, images: temp });
    }

    if (registeredHotel) {
        return (
            <div className="register-hotel-form-container">
                <div className="register-hotel-success-card">
                    <div className="success-icon-badge">✓</div>
                    <h2>Hotel Registered Successfully!</h2>
                    <p className="success-hotel-name">{registeredHotel.name}</p>
                    <p className="success-hotel-desc">
                        Your hotel has been registered. Now, add rooms to start accepting guest bookings on Stayvera.
                    </p>
                    <div className="success-actions-container">
                        <button 
                            className="success-btn-add-room" 
                            type="button"
                            onClick={() => navigate("/setup-hotel/manage-rooms", { 
                                state: { openAddRoom: true, hotelId: registeredHotel._id, hotelName: registeredHotel.name } 
                            })}
                        >
                            + Add Room
                        </button>
                        <button 
                            className="success-btn-manage-rooms" 
                            type="button"
                            onClick={() => navigate("/setup-hotel/manage-rooms", { 
                                state: { hotelId: registeredHotel._id, hotelName: registeredHotel.name } 
                            })}
                        >
                            Manage Rooms
                        </button>
                        <button 
                            className="success-btn-dashboard" 
                            type="button"
                            onClick={() => navigate("/setup-hotel")}
                        >
                            Hotel Dashboard
                        </button>
                        {registeredHotel._id && (
                            <button 
                                className="success-btn-view-hotel" 
                                type="button"
                                onClick={() => navigate(`/hotel/${registeredHotel._id}`)}
                            >
                                View Hotel
                            </button>
                        )}
                    </div>
                    <div className="success-register-another">
                        <button type="button" onClick={handleRegisterAnother}>Register Another Hotel</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="register-hotel-form-container">
            <form className="register-hotel-form" onSubmit={handleSubmit}>
                <h1>Register Your Hotel</h1>
                <div className="register-hotel-form-section">
                    <h2>Basic Details</h2>
                    <div className="register-hotel-column">
                        <label htmlFor="name">Hotel Name</label>
                        <input type="text" name="name" value={data.name} onChange={handleChange} id="name" />
                    </div>
                    <div className="register-hotel-column">
                        <label htmlFor="category">Hotel Category</label>
                        <select name="category" value={data.category} onChange={handleChange} id="category">
                            <option value="" hidden>Select Hotel Category</option>
                            <option value="resort">Resort</option>
                            <option value="luxury">Luxury</option>
                            <option value="cottage">Cottage</option>
                            <option value="5-star">5-star</option>
                            <option value="budget">Budget</option>

                        </select>
                    </div>
                    <div className="register-hotel-column">
                        <label htmlFor="price">Hotel Average Price</label>
                        <input type="number" name="price" value={data.price} onChange={handleChange} id="price" />
                    </div>
                    <div className="register-hotel-column">
                        <label htmlFor="description">Hotel Description</label>
                        <textarea value={data.description} name="description" id="description" onChange={handleChange}></textarea>
                    </div>
                </div>
                <div className="register-hotel-form-section">
                    <h2>Location Details</h2>
                    <div className="register-hotel-column">
                        <label htmlFor="city">City</label>
                        <input type="text" value={data.city} name="city" onChange={handleChange} id="city" />
                    </div>
                    <div className="register-hotel-column">
                        <label htmlFor="state">State</label>
                        <input type="text" value={data.state} name="state" onChange={handleChange} />
                    </div>
                    <div className="register-hotel-column">
                        <label htmlFor="country">Country</label>
                        <input type="text" name="country" value={data.country} onChange={handleChange} id="country" />
                    </div>
                    <div className="register-hotel-column">
                        <label htmlFor="address">Full Address</label>
                        <textarea name="address" value={data.address} onChange={handleChange} id="address"></textarea>
                    </div>
                </div>
                <div className="register-hotel-form-section">
                    <h2>Hotel Facts</h2>
                    <div className="register-hotel-column">
                        <label htmlFor="check_in_time">Check-In Time</label>
                        <input type="time" value={data.check_in_time} name="check_in_time" onChange={handleChange} id="check_in_time" />
                    </div>
                    <div className="register-hotel-column">
                        <label htmlFor="check_out_time">Check-Out Time</label>
                        <input type="time" value={data.check_out_time} name="check_out_time" id="check_out_time" onChange={handleChange} />
                    </div>
                    <div className="register-hotel-column">
                        <label htmlFor="contact_email">Contact Email</label>
                        <input type="email" value={data.contact_email} name="contact_email" id="contact_email" onChange={handleChange} />
                    </div>
                    <div className="register-hotel-column">
                        <label htmlFor="contact_phone">Contact Phone</label>
                        <input type="number" value={data.contact_phone} name="contact_phone" id="contact_phone" onChange={handleChange} />
                    </div>
                </div>
                <div className="register-hotel-form-section">
                    <h2>Policies</h2>
                    <div className="register-hotel-column">
                        <label htmlFor="cancellation">Cancellation Policy</label>
                        <textarea value={data.policies.cancellation} onChange={(e) => {
                            setData({ ...data, policies: { ...data.policies, cancellation: e.target.value } })
                        }} id="cancellation"></textarea>
                    </div>
                    <div className="register-hotel-pet-section">
                        <input type="checkbox" onChange={(e) => {
                            setData({ ...data, policies: { ...data.policies, pets: e.target.checked } })
                        }} id="pets-allowed" checked={Boolean(data.policies.pets)} />
                        <label htmlFor="pets-allowed">Pets Allowed</label>
                    </div>
                </div>
                <div className="register-hotel-form-section">
                    <h2>Hotel Images</h2>
                    <div className="register-hotel-column">
                        <input type="file" multiple onChange={(e) => handleImageChange(e)} />
                        <div className="images-preview">
                            {
                                images.map((image, index) => {
                                    return <div className="image-preview-container" key={index}>
                                        <img src={URL.createObjectURL(image)} alt="" />
                                        <div className="cross-image" onClick={() => handleRemoveImage(index)}>X</div>
                                    </div>
                                })
                            }
                        </div>
                    </div>
                </div>
                <div className="register-hotel-submit-form">
                    <button>Submit</button>
                </div>
            </form>
        </div>
    )
}

export default RegisterHotel;

/* 
d1.oncl(0)
d2.onc(1)
d3.onc(2)
*/