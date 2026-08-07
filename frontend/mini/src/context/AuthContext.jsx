import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [token, setToken] = useState(
        localStorage.getItem("token") || ""
    );

    const [role, setRole] = useState(
        localStorage.getItem("role") || ""
    );

    const [isAuthenticated, setIsAuthenticated] = useState(
        !!localStorage.getItem("token")
    );

    useEffect(() => {

        if (token) {

            localStorage.setItem("token", token);

            setIsAuthenticated(true);

        } else {

            localStorage.removeItem("token");

            setIsAuthenticated(false);

        }

    }, [token]);

    const login = (jwtToken, userRole) => {

        setToken(jwtToken);

        setRole(userRole);
        localStorage.setItem("token", jwtToken);
        localStorage.setItem("role", userRole);

    };

    const logout = () => {

        setToken("");
        setRole("");
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("username");

    };

    return (

        <AuthContext.Provider
            value={{
                token,
                role,
                login,
                logout,
                isAuthenticated
            }}
        >

            {children}

        </AuthContext.Provider>

    );

};

export const useAuth = () => useContext(AuthContext);