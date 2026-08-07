import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import "bootstrap/dist/css/bootstrap.min.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
);

ReactDOM.createRoot(document.getElementById("root")).render(

    <BrowserRouter>

        <AuthProvider>
            <React.StrictMode>
                <App />
                <ToastContainer
                    position="top-right"
                    autoClose={3000}
                    theme="colored"
                />
            </React.StrictMode>
            

        </AuthProvider>

    </BrowserRouter>

);