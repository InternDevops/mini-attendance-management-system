import { useEffect, useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";

import api from "../services/api";

import DashboardCard from "../components/DashboardCard";

import {
    FaUsers,
    FaUserCheck,
    FaClipboardCheck,
    FaUserTimes
} from "react-icons/fa";

import { Pie } from "react-chartjs-2";

const Dashboard = () => {

    const [stats, setStats] = useState(null);

    useEffect(() => {

        fetchDashboard();

    }, []);

    const fetchDashboard = async () => {

        try {

            const response = await api.get("/dashboard");

            setStats(response.data);

        }

        catch (err) {

            console.log(err);

        }

    };

    if (!stats) {

        return (

            <DashboardLayout>

                <div className="text-center mt-5">

                    <div className="spinner-border text-primary"></div>

                </div>

            </DashboardLayout>

        );

    }

    const pieData = {

        labels: stats.department_counts.map(
            item => item.department
        ),

        datasets: [

            {

                data: stats.department_counts.map(
                    item => item.employee_count
                ),

                backgroundColor: [

                    "#2563EB",
                    "#16A34A",
                    "#F59E0B",
                    "#DC2626",
                    "#8B5CF6",
                    "#06B6D4",
                    "#F97316",
                    "#14B8A6"

                ],

                borderWidth: 1

            }

        ]

    };

    return (

        <DashboardLayout>

            <div className="container-fluid py-4">

                <h2 className="mb-4 fw-bold">

                    Dashboard

                </h2>

                {/* Dashboard Cards */}

                <div className="row g-4">

                    <div className="col-lg-3 col-md-6">

                        <DashboardCard

                            title="Total Employees"

                            value={stats.total_employees}

                            icon={<FaUsers />}

                            color="#2563EB"

                        />

                    </div>

                    <div className="col-lg-3 col-md-6">

                        <DashboardCard

                            title="Active Employees"

                            value={stats.active_employees}

                            icon={<FaUserCheck />}

                            color="#16A34A"

                        />

                    </div>

                    <div className="col-lg-3 col-md-6">

                        <DashboardCard

                            title="Present Today"

                            value={stats.present_today}

                            icon={<FaClipboardCheck />}

                            color="#F59E0B"

                        />

                    </div>

                    <div className="col-lg-3 col-md-6">

                        <DashboardCard

                            title="Absent Today"

                            value={stats.absent_today}

                            icon={<FaUserTimes />}

                            color="#DC2626"

                        />

                    </div>

                </div>

                {/* Department Chart */}

                <div className="row mt-5">

                    <div className="col-lg-6">

                        <div className="card shadow-sm border-0">

                            <div className="card-body">

                                <h4 className="mb-4">

                                    Department Distribution

                                </h4>

                                <Pie data={pieData} />

                            </div>

                        </div>

                    </div>

                    {/* Department Cards */}

                    <div className="col-lg-6">

                        <div className="card shadow-sm border-0">

                            <div className="card-body">

                                <h4 className="mb-4">

                                    Department-wise Employee Count

                                </h4>

                                <div className="row">

                                    {stats.department_counts.map((department) => (

                                        <div
                                            className="col-md-6 mb-3"
                                            key={department.department}
                                        >

                                            <div className="border rounded p-3 text-center h-100">

                                                <h5>

                                                    {department.department}

                                                </h5>

                                                <h2 className="text-primary">

                                                    {department.employee_count}

                                                </h2>

                                                <small className="text-muted">

                                                    Employees

                                                </small>

                                            </div>

                                        </div>

                                    ))}

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </DashboardLayout>

    );

};

export default Dashboard;