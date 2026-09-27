import { useContext, useState } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import { UserDataContext } from "../context/UserContext";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import stayveraLogoWhite from "../assets/stayvera-logo-white.png";

function Login() {
    const navigate = useNavigate();
    const [data, setData] = useState({ email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
    const { setUser } = useContext(UserDataContext);

    function handleChange(e) {
        const label = e.target.name;
        setData({ ...data, [label]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const res = await api.post("/auth/login", data);
            if (res.status == 200) {
                const userData = res?.data?.data;
                const isOwner = userData?.role === "hotel-manager";
                setUser({ ...userData, isOwner });
                alert("User Login Successfully");
                navigate("/");
            }
            else {
                alert(res.data.message);
            }
        }
        catch (err) {
            alert(err?.response?.data?.message || "Invalid Email or Password");
            console.log(err);
        }
        finally {
            setData({
                email: "",
                password: "",
            });
        }
    }
    return (
        <section id="login-section">
            <form id="login-form" onSubmit={handleSubmit}>
                <div className="auth-logo-header" onClick={() => navigate("/")} role="button" tabIndex={0}>
                    <img src={stayveraLogoWhite} alt="Stayvera" className="auth-logo-img" />
                </div>
                <h1>Welcome Back</h1>
                <p className="auth-tagline">Your Stay, Your Comfort</p>
                <div className="login-input-container">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" value={data.email} name="email" onChange={handleChange} required />
                </div>
                <div className="login-input-container">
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
                <div id="login-new-user">
                    <p>New User?</p>
                    <Link to="/register">Register Here</Link>
                </div>
                <div id="login-btn">
                    <button type="submit">Login</button>
                </div>
            </form>
        </section>
    );
}

export default Login;