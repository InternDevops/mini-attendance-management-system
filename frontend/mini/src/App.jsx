import { Routes, Route } from "react-router-dom";
import EditEmployee from "./pages/EditEmployee";
import Login from "./pages/Login";
import AddEmployee from "./pages/AddEmployee";
import Dashboard from "./pages/Dashboard";
import EmployeeList from "./pages/EmployeeList";
import ProtectedRoute from "./components/ProtectedRoute";
import Attendance from "./pages/Attendance";


function App() {

    return (

        <Routes>

            <Route
                path="/"
                element={<Login />}
            />

            <Route

                path="/dashboard"

                element={

                    <ProtectedRoute>

                        <Dashboard />

                    </ProtectedRoute>

                }

            />
            <Route

                path="/employees"

                element={
                
                    <ProtectedRoute>
                    
                        <EmployeeList />
                
                    </ProtectedRoute>

                }
            
            />
            <Route
                path="/employees/add"
                element={
                    <ProtectedRoute>
                        <AddEmployee />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/employees/edit/:id"
                element={
                    <ProtectedRoute>
                        <EditEmployee />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/attendance"
                element={
                    <ProtectedRoute>
                        <Attendance />
                    </ProtectedRoute>
                }
            />

        </Routes>

    );

}

export default App;