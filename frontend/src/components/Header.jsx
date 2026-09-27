import { NavLink, Link, useNavigate } from "react-router-dom";
import "./Header.css";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";
import { useContext, useEffect, useState } from "react";
import { UserDataContext } from "../context/UserContext";
import defaultAvatar from "../assets/default-avatar-image.png";
import stayveraLogo from "../assets/stayvera-logo.png";
import { getHotelImageUrl } from "../utils/imageUrl";

function Header() {
    let tabs = [
        { link: "/", label: "Home" },
        { link: "/hotels", label: "Hotels" },
        { link: "/contact", label: "Contact" },
        { link: "/about", label: "About" }
    ];

    const navigate = useNavigate();
    const { user, logout } = useContext(UserDataContext);

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isAvatarMenuOpen, setIsAvatarMenuOpen] = useState(false);

    useEffect(() => {
        const closeMenu = () => {
            setIsAvatarMenuOpen(false);
        };
        document.addEventListener("click", closeMenu);
        return () => document.removeEventListener("click", closeMenu);
    }, []);

    const userAvatarSrc = getHotelImageUrl(user?.profile_picture_url, defaultAvatar);

    return (
        <>
            <header>
                <div className="header-logo" onClick={() => navigate("/")} role="button" tabIndex={0}>
                    <img src={stayveraLogo} alt="Stayvera - Your Stay, Your Comfort" />
                </div>
                <nav>
                    <ul>
                        {
                            tabs.map(({ link, label }, index) => {
                                return <li key={index}>
                                    <NavLink
                                        to={link}
                                        end={link === "/"}
                                        className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                                    >
                                        {label}
                                    </NavLink>
                                </li>
                            })
                        }
                    </ul>
                </nav>
                <div id="btns">
                    {
                        user ?
                            <div id="after-login-user">
                                <div id="avatar"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setIsAvatarMenuOpen(!isAvatarMenuOpen);
                                    }}>
                                    <img 
                                        src={userAvatarSrc} 
                                        alt={user?.name + "'s profile-image"} 
                                        onError={(e) => {
                                            if (e.currentTarget.src !== defaultAvatar) {
                                                e.currentTarget.onerror = null;
                                                e.currentTarget.src = defaultAvatar;
                                            }
                                        }}
                                    />
                                </div>
                                {
                                    isAvatarMenuOpen && <div id="after-login-nav">
                                        <h4>Welcome, {user?.name}</h4>
                                        <ul>
                                            <li>
                                                <Link to="/my-bookings">My Bookings</Link>
                                            </li>
                                            {
                                                user?.isOwner ?
                                                    <>
                                                        <li><Link to="/setup-hotel">Setup Hotel</Link></li>
                                                        <li><Link to="/setup-hotel/manage-rooms">Manage Rooms</Link></li>
                                                    </>
                                                    : <li>
                                                        <Link to="/register-hotel">Register Hotel</Link>
                                                    </li>
                                            }
                                            <li onClick={logout}>Logout</li>
                                        </ul>
                                    </div>
                                }
                            </div>
                            :
                            <div className="header-auth-group">
                                <button className="header-login-btn" onClick={() => {
                                    navigate("/login");
                                }}>Login</button>
                                <button className="header-register-btn" onClick={() => {
                                    navigate("/register");
                                }}>Register</button>
                            </div>
                    }
                </div>

                {/* Mobile nav  */}
                <div id="mobile-nav" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ?
                        <RxCross2 className="menu-btn" />
                        :
                        <GiHamburgerMenu className="menu-btn" />}
                </div>
            </header>
            {/* Mobile navbar  */}
            {isMenuOpen && <div id="mobile-nav-container">
                <ul>
                    {
                        tabs.map(({ link, label }, index) => {
                            return <li key={index}>
                                <NavLink
                                    to={link}
                                    end={link === "/"}
                                    className={({ isActive }) => `mobile-nav-link ${isActive ? "active" : ""}`}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {label}
                                </NavLink>
                            </li>
                        })
                    }
                </ul>
                <div id="mobile-nav-btn">
                    {user ? (
                        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                            <div style={{ fontWeight: 600 }}>Welcome, {user?.name}</div>
                            <Link to="/my-bookings" onClick={() => setIsMenuOpen(false)}>My Bookings</Link>
                            {user?.isOwner ? (
                                <>
                                    <Link to="/setup-hotel" onClick={() => setIsMenuOpen(false)}>Setup Hotel</Link>
                                    <Link to="/setup-hotel/manage-rooms" onClick={() => setIsMenuOpen(false)}>Manage Rooms</Link>
                                </>
                            ) : (
                                <Link to="/register-hotel" onClick={() => setIsMenuOpen(false)}>Register Hotel</Link>
                            )}
                            <button onClick={() => {
                                logout();
                                setIsMenuOpen(false);
                            }}>Logout</button>
                        </div>
                    ) : (
                        <div className="mobile-auth-group">
                            <button className="header-login-btn" onClick={() => {
                                navigate("/login");
                                setIsMenuOpen(false);
                            }}>Login</button>
                            <button className="header-register-btn" onClick={() => {
                                navigate("/register");
                                setIsMenuOpen(false);
                            }}>Register</button>
                        </div>
                    )}
                </div>
            </div>}
        </>
    );
}

export default Header;