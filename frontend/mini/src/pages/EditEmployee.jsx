import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";
import EmployeeForm from "../components/EmployeeForm";
import api from "../services/api";

const EditEmployee = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [employee, setEmployee] = useState(null);

    useEffect(() => {

        fetchEmployee();

    }, []);

    const fetchEmployee = async () => {

        try {

            const response = await api.get(`/employees/${id}`);

            setEmployee(response.data);

        }

        catch (err) {

            console.log(err);

        }

    };

    const handleSubmit = async (data) => {

        try {

            await api.put(`/employees/${id}`, data);

            alert("Employee Updated Successfully");

            navigate("/employees");

        }

        catch (err) {

            alert(err.response?.data?.detail || "Update Failed");

        }

    };

    if (!employee)
        return <h3>Loading...</h3>;

    return (

        <DashboardLayout>

            <h2>Edit Employee</h2>

            <EmployeeForm
                initialData={employee}
                onSubmit={handleSubmit}
                buttonText="Update Employee"
            />

        </DashboardLayout>

    );

};

export default EditEmployee;