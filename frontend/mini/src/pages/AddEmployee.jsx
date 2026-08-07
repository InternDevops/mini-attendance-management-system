import { useNavigate } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";

import EmployeeForm from "../components/EmployeeForm";

import api from "../services/api";

const AddEmployee = () => {

    const navigate = useNavigate();

    const handleSubmit = async (data) => {

        try {

            await api.post("/employees", data);

            alert("Employee Added Successfully");

            navigate("/employees");

        }

        catch (err) {

            alert(err.response?.data?.detail || "Failed to add employee");

        }

    };

    return (

        <DashboardLayout>

            <h2 className="mb-4">

                Add Employee

            </h2>

            <EmployeeForm

                buttonText="Save Employee"

                onSubmit={handleSubmit}

            />

        </DashboardLayout>

    );

};

export default AddEmployee;