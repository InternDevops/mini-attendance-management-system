import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

import {
    FaSearch,
    FaEdit,
    FaTrash,
    FaPlus
} from "react-icons/fa";

const EmployeeList = () => {

    const { role } = useAuth();

    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState("");

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {

        fetchEmployees();

    }, [page, search]);

    const fetchEmployees = async () => {

        try {

            const response = await api.get(

                `/employees/?search=${search}&page=${page}&limit=5`

            );

            setEmployees(response.data.employees);

            setTotalPages(response.data.total_pages);

        }

        catch (err) {

            console.log(err);

        }

    };

    const deleteEmployee = async (id) => {

        const confirmDelete = window.confirm(
            "Delete this employee?"
        );

        if (!confirmDelete) return;

        try {

            await api.delete(`/employees/${id}`);

            fetchEmployees();

        }

        catch (err) {

            alert(err.response?.data?.detail || "Delete Failed");

        }

    };

    return (

        <DashboardLayout>

            <div className="container-fluid">

                {/* Header */}

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <div>

                        <h2 className="fw-bold">

                            Employee Management

                        </h2>

                        <p className="text-muted">

                            Manage all employees

                        </p>

                    </div>

                    {role === "admin" && (

                        <Link
                            to="/employees/add"
                            className="btn btn-primary"
                        >

                            <FaPlus className="me-2" />

                            Add Employee

                        </Link>

                    )}

                </div>

                {/* Search */}

                <div className="card shadow-sm border-0 mb-4">

                    <div className="card-body">

                        <div className="input-group">

                            <span className="input-group-text">

                                <FaSearch />

                            </span>

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search by name or department..."
                                value={search}
                                onChange={(e) => {

                                    setSearch(e.target.value);

                                    setPage(1);

                                }}
                            />

                        </div>

                    </div>

                </div>

                {/* Table */}

                <div className="card shadow-sm border-0">

                    <div className="card-body">

                        <table className="table table-hover align-middle">

                            <thead className="table-light">

                                <tr>

                                    <th>ID</th>

                                    <th>Code</th>

                                    <th>Name</th>

                                    <th>Email</th>

                                    <th>Department</th>

                                    <th>Designation</th>

                                    <th>Status</th>

                                    {role === "admin" &&

                                        <th width="160">

                                            Actions

                                        </th>

                                    }

                                </tr>

                            </thead>

                            <tbody>

                                {employees.length === 0 ? (

                                    <tr>

                                        <td
                                            colSpan={
                                                role === "admin"
                                                    ? 8
                                                    : 7
                                            }
                                            className="text-center"
                                        >

                                            No Employees Found

                                        </td>

                                    </tr>

                                ) : (

                                    employees.map((emp) => (

                                        <tr key={emp.id}>

                                            <td>

                                                {emp.id}

                                            </td>

                                            <td>

                                                {emp.employee_code}

                                            </td>

                                            <td>

                                                {emp.name}

                                            </td>

                                            <td>

                                                {emp.email}

                                            </td>

                                            <td>

                                                {emp.department}

                                            </td>

                                            <td>

                                                {emp.designation}

                                            </td>

                                            <td>

                                                {emp.status === "Active" ? (

                                                    <span className="badge bg-success">

                                                        Active

                                                    </span>

                                                ) : (

                                                    <span className="badge bg-danger">

                                                        Inactive

                                                    </span>

                                                )}

                                            </td>

                                            {role === "admin" && (

                                                <td>

                                                    <Link
                                                        to={`/employees/edit/${emp.id}`}
                                                        className="btn btn-warning btn-sm me-2"
                                                    >

                                                        <FaEdit />

                                                    </Link>

                                                    <button
                                                        className="btn btn-danger btn-sm"
                                                        onClick={() =>
                                                            deleteEmployee(emp.id)
                                                        }
                                                    >

                                                        <FaTrash />

                                                    </button>

                                                </td>

                                            )}

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

                {/* Pagination */}

                <div className="d-flex justify-content-between align-items-center mt-4">

                    <button
                        className="btn btn-outline-secondary"
                        disabled={page === 1}
                        onClick={() => setPage(page - 1)}
                    >

                        Previous

                    </button>

                    <span className="fw-semibold">

                        Page {page} of {totalPages}

                    </span>

                    <button
                        className="btn btn-outline-secondary"
                        disabled={page === totalPages}
                        onClick={() => setPage(page + 1)}
                    >

                        Next

                    </button>

                </div>

            </div>

        </DashboardLayout>

    );

};

export default EmployeeList;