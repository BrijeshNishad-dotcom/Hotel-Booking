import { useState } from "react";
import "./Register.css";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import stayveraLogoWhite from "../assets/stayvera-logo-white.png";

function Register() {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [data, setData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        password: "",
        phone: "",
        date_of_birth: "",
        profile_picture_url: ""
    });
    function handleChange(e) {
        const label = e.target.name; //first_name
        let value;
        if (label == "profile_picture_url") {
            value = e.target.files[0];
        }
        else {
            value = e.target.value; //"u"
        }
        setData({ ...data, [label]: value });
    }
    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const formData = new FormData();
            for (let i in data) {
                formData.append(i, data[i]);
            }
            const res = await api.post("/auth/register", formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });
            if (res.status == 201) {
                alert("User Registered Successfully");
                navigate("/login");
            }
        }
        catch (err) {
            alert(err?.response?.data?.message || "Internal Server Error");
            console.log(err);
        }
        setData({
            first_name: "",
            last_name: "",
            email: "",
            password: "",
            phone: "",
            date_of_birth: "",
            profile_picture_url: ""
        });
    }
    return (
        <section id="register-section">
            <form id="register-form" onSubmit={handleSubmit}>
                <div className="auth-logo-header register-logo-header" onClick={() => navigate("/")} role="button" tabIndex={0}>
                    <img src={stayveraLogoWhite} alt="Stayvera" className="auth-logo-img" />
                </div>
                <h1 className="register-title">Create an Account</h1>
                <p className="auth-tagline register-tagline">Your Stay, Your Comfort</p>
                <div className="register-input-container">
                    <label htmlFor="fname">First Name</label>
                    <input type="text" id="fname" value={data.first_name} name="first_name" onChange={handleChange} required />
                </div>
                <div className="register-input-container">
                    <label htmlFor="lname">Last Name</label>
                    <input type="text" id="lname" value={data.last_name} name="last_name" onChange={handleChange} required />
                </div>
                <div className="register-input-container">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" value={data.email} name="email" onChange={handleChange} required />
                </div>
                <div className="register-input-container">
                    <label htmlFor="password">Password</label>
                    <div className="password-input-wrapper">
                        <input 
                            type={showPassword ? "text" : "password"} 
                            id="password" 
                            value={data.password} 
                            name="password" 
                            onChange={handleChange} 
                            required 
                        />
                        <button 
                            type="button" 
                            className="password-toggle-btn"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>
                </div>
                <div className="register-input-container">
                    <label htmlFor="phone">Phone</label>
                    <input type="tel" id="phone" name="phone" value={data.phone} onChange={handleChange} required />
                </div>
                <div className="register-input-container">
                    <label htmlFor="dob">Date Of Birth</label>
                    <input type="date" id="dob" name="date_of_birth" value={data.date_of_birth} onChange={handleChange} required />
                </div>
                <div className="register-input-container profile-image-input">
                    <label htmlFor="profile">Profile Image (Optional)</label>
                    <input type="file" id="profile" name="profile_picture_url" onChange={handleChange} accept="image/*" />
                </div>
                <div id="register-new-user">
                    <p>Already Registered?</p>
                    <Link to="/login">Login Here</Link>
                </div>
                <div id="register-btn">
                    <button type="submit">Register</button>
                </div>
            </form>
        </section>
    );
}

export default Register