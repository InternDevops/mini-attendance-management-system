import { NavLink } from "react-router-dom";

import {
    FaChartPie,
    FaUsers,
    FaClipboardCheck
} from "react-icons/fa";

import "./Sidebar.css";

const Sidebar = () => {

    return (

        <div className="sidebar">

            <div className="sidebar-header">

                <h3>AMS</h3>

                <p>Attendance Management</p>

            </div>

            <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                }
            >
                <FaChartPie />
                Dashboard
            </NavLink>

            <NavLink
                to="/employees"
                className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                }
            >
                <FaUsers />
                Employees
            </NavLink>

            <NavLink
                to="/attendance"
                className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                }
            >
                <FaClipboardCheck />
                Attendance
            </NavLink>

            <div className="sidebar-footer">

                Version 1.0

            </div>

        </div>

    );

};

export default Sidebar;