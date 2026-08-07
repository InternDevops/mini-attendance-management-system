import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";

import { useAuth } from "../context/AuthContext";

const Login = () => {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const formData = new URLSearchParams();

            formData.append("username", username);

            formData.append("password", password);

            const response = await api.post(

                "/login",

                formData,

                {
                    headers: {
                        "Content-Type":
                            "application/x-www-form-urlencoded",
                    },
                }

            );

            login(response.data.access_token, response.data.role);
            
            localStorage.setItem(
                "username",
                username
            );

            navigate("/dashboard");

        } catch (err) {

            setError("Invalid Username or Password");

        }

    };

    return (

        <div
            className="container d-flex justify-content-center align-items-center"
            style={{ height: "100vh" }}
        >

            <div className="card p-4 shadow" style={{ width: "400px" }}>

                <h3 className="text-center mb-4">

                    Attendance System

                </h3>

                {error &&

                    <div className="alert alert-danger">

                        {error}

                    </div>

                }

                <form onSubmit={handleLogin}>

                    <input
                        className="form-control mb-3"
                        placeholder="Username"
                        value={username}
                        onChange={(e) =>
                            setUsername(e.target.value)
                        }
                    />

                    <input
                        type="password"
                        className="form-control mb-3"
                        placeholder="Password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                    />

                    <button
                        className="btn btn-primary w-100"
                    >
                        Login
                    </button>

                </form>

            </div>

        </div>

    );

};

export default Login;