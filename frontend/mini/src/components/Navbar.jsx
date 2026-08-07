import "./Navbar.css";

import { FaUserCircle } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {

    const navigate = useNavigate();

    const { logout, role } = useAuth();

    const username = localStorage.getItem("username");

    const handleLogout = () => {

        logout();

        navigate("/");

    };

    return (

        <div className="top-navbar">

            <div className="nav-title">

                Attendance Management System

            </div>

            <div className="user-section">

                <FaUserCircle
                    size={35}
                    color="#2563EB"
                />

                <div>

                    <div>

                        {username || "User"}

                    </div>

                    <small>

                        Welcome Back

                    </small>

                </div>

                <span className="role-badge">

                    {role}

                </span>

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >

                    <FiLogOut />

                    {" "}Logout

                </button>

            </div>

        </div>

    );

};

export default Navbar;