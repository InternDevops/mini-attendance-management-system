import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import { FaHistory, FaCheckCircle } from "react-icons/fa";

const Attendance = () => {

    const [attendance, setAttendance] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [history, setHistory] = useState([]);
    const [historyEmployeeName, setHistoryEmployeeName] = useState("");
    const [summary, setSummary] = useState([]);
    const [loading, setLoading] = useState(true);
    const { role } = useAuth();
    const [formData, setFormData] = useState({

        employee_id: "",

        attendance_date: "",

        check_in_time: "",

        check_out_time: "",

        status: "Present"

    });

    useEffect(() => {
        loadInitialData();
    }, []);

    const loadInitialData = async () => {

        setLoading(true);

        await Promise.all([
            fetchAttendance(),
            fetchEmployees(),
            fetchSummary()
        ]);

        setLoading(false);

    };

    const fetchAttendance = async () => {

        try {

            const response = await api.get("/attendance");

            setAttendance(response.data);

        } catch (err) {

            console.error(err);

        }

    };

    const fetchEmployees = async () => {

        try {

            const response = await api.get("/employees");

            setEmployees(response.data.employees);

        } catch (err) {

            console.error(err);

        }

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.post("/attendance", formData);
            console.log("Attendance saved successfully");
            toast.success("Attendance marked successfully");

            fetchAttendance();
            fetchSummary();
            setFormData({
                employee_id: "",
                attendance_date: "",
                check_in_time: "",
                check_out_time: "",
                status: "Present"
            });

        } catch (err) {

            toast.error(err.response?.data?.detail || "Failed");

        }

    };

    const fetchHistory = async (employeeId, employeeName) => {

        try {

            const response = await api.get(
                `/attendance/history/${employeeId}`
            );

            setHistory(response.data);

            setHistoryEmployeeName(employeeName || "");

        }

        catch (err) {

            console.log(err);

        }

    };

    const fetchSummary = async () => {

        try {

            const response = await api.get(
                "/attendance/summary"
            );

            setSummary(response.data);

        }

        catch(err){

            console.log(err);

        }

    };

    const getSummaryColorClass = (status) => {

        if (status === "Present") return "fw-bold text-success";

        if (status === "Absent") return "fw-bold text-danger";

        if (status === "Half-Day") return "fw-bold text-warning";

        return "fw-bold text-info";

    };

    if (loading) {

        return (

            <DashboardLayout>

                <div className="text-center mt-5">

                    <div
                        className="spinner-border text-primary"
                        role="status"
                    >

                    </div>

                    <p className="mt-3 text-muted">

                        Loading Attendance...

                    </p>

                </div>

            </DashboardLayout>

        );

    }

    return (

        <DashboardLayout>

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold">
                        Attendance Management
                    </h2>

                    <p className="text-muted mb-0">
                        Manage employee attendance records
                    </p>

                </div>

            </div>
            {role === "admin" && (
                <div className="card shadow-sm border-0 mb-4">

                    <div className="card-body">

                        <h4 className="mb-4 fw-bold">

                            Mark Attendance

                        </h4>

                        <form onSubmit={handleSubmit}>

                        <div className="row g-3 align-items-end">

                            <div className="col-md-4">

                                <label className="form-label fw-semibold">

                                    Employee

                                </label>

                                <select
                                    className="form-select"
                                    value={formData.employee_id}
                                    required
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            employee_id: e.target.value
                                        })
                                    }
                                >
                                
                                    <option value="" disabled>
                                        Select Employee
                                    </option>
                                
                                    {employees.map(emp => (
                                    
                                        <option
                                            key={emp.id}
                                            value={emp.id}
                                        >
                                        
                                            {emp.name}
                                    
                                        </option>

                                    ))}

                                </select>
                                
                            </div>
                                
                            <div className="col-md-2">

                                <label className="form-label fw-semibold">

                                    Date

                                </label>
                                
                                <input
                                    type="date"
                                    className="form-control"
                                    required
                                    value={formData.attendance_date}
                                    onChange={(e)=>
                                        setFormData({
                                            ...formData,
                                            attendance_date:e.target.value
                                        })
                                    }
                                />

                            </div>
                                
                            <div className="col-md-2">

                                <label className="form-label fw-semibold">

                                    Check In

                                </label>
                                
                                <input
                                    type="time"
                                    className="form-control"
                                    required
                                    value={formData.check_in_time}
                                    onChange={(e)=>
                                        setFormData({
                                            ...formData,
                                            check_in_time:e.target.value
                                        })
                                    }
                                />

                            </div>
                                
                            <div className="col-md-2">

                                <label className="form-label fw-semibold">

                                    Check Out

                                </label>
                                
                                <input
                                    type="time"
                                    className="form-control"
                                    required
                                    value={formData.check_out_time}
                                    onChange={(e)=>
                                        setFormData({
                                            ...formData,
                                            check_out_time:e.target.value
                                        })
                                    }
                                />

                            </div>
                                
                            <div className="col-md-2">
                                
                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                >
                                    <FaCheckCircle className="me-2"/>
                                    Mark Attendance
                                </button>
                                
                            </div>
                                    
                        </div>
                                
                    </form>
                </div>            
                </div>
            )}
            <div className="card shadow-sm border-0">

                <div className="card-body">

                    <table className="table table-hover align-middle">

                        <thead className="table-dark">

                            <tr>

                                <th>Employee</th>
                                <th>Date</th>
                                <th>Check In</th>
                                <th>Check Out</th>
                                <th>Status</th>
                                <th>History</th>

                            </tr>

                        </thead>

                        <tbody>

                            {attendance.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="6"
                                        className="text-center text-muted py-4"
                                    >

                                        No Attendance Records Found

                                    </td>

                                </tr>

                            ) : (

                                attendance.map((record) => (
                            
                                    <tr key={record.id}>
                                
                                        <td>{record.employee_id}</td>
                            
                                        <td>{record.attendance_date}</td>
                            
                                        <td>{record.check_in_time || "--"}</td>
                            
                                        <td>{record.check_out_time || "--"}</td>
                            
                                        <td>
                                                                
                                            {record.status === "Present" && (
                                                <span className="badge bg-success">
                                                    Present
                                                </span>
                                            )}
                                    
                                            {record.status === "Absent" && (
                                                <span className="badge bg-danger">
                                                    Absent
                                                </span>
                                            )}
                                    
                                            {record.status === "Half-Day" && (
                                                <span className="badge bg-warning text-dark">
                                                    Half-Day
                                                </span>
                                            )}
                                    
                                            {record.status === "Leave" && (
                                                <span className="badge bg-primary">
                                                    Leave
                                                </span>
                                            )}
                                    
                                        </td>
                            
                                        <td>
                                            <button                                
                                            className="btn btn-outline-primary btn-sm"
                                            onClick={() => fetchHistory(record.employee_id, record.employee_name)}
                                            >
                                            <FaHistory className="me-1"/>
                                            History
                                            </button>
                                        </td>
                            
                                    </tr>

                                ))

                            )}

                        </tbody>
                
                    </table>

                </div>

            </div>    
                    
            <div className="row mt-5 g-4">
                            
            {summary.map((item,index)=>(
            
            <div
            
            key={index}
            
            className="col-md-3"
            
            >
            
            <div className="card shadow-sm border-0 h-100">

            <div className="card-body text-center">
            
            <h6 className="text-muted">

                {item.status}

            </h6>

            <h2 className={getSummaryColorClass(item.status)}>

                {item.count}

            </h2>

            </div>
            
            </div>
            
            </div>
            
            ))}
            
            </div>            

            {history.length > 0 && (

                <div className="mt-5">

                <h3 className="fw-bold mb-4">

                Attendance History

                <small className="text-muted d-block">

                    {historyEmployeeName
                        ? `Employee: ${historyEmployeeName}`
                        : "Employee Attendance Records"}

                </small>

                </h3>

                <div className="card shadow-sm border-0">

                <div className="card-body">

                <table className="table table-hover align-middle">

                <thead className="table-dark">

                <tr>

                <th>Date</th>

                <th>Check In</th>

                <th>Check Out</th>

                <th>Status</th>

                </tr>

                </thead>

                <tbody>

                {history.length === 0 ? (

                    <tr>

                        <td
                            colSpan="4"
                            className="text-center text-muted py-4"
                        >

                            No Attendance History

                        </td>

                    </tr>

                ) : (

                    history.map((item)=>(
                
                        <tr key={item.id}>
                
                        <td>{item.attendance_date}</td>
                
                        <td>{item.check_in_time || "--"}</td>
                
                        <td>{item.check_out_time || "--"}</td>
                
                        <td>

                            {item.status === "Present" && (
                    
                                <span className="badge bg-success">
                        
                                    Present
                    
                                </span>

                            )}

                            {item.status === "Absent" && (
                    
                                <span className="badge bg-danger">
                        
                                    Absent
                    
                                </span>

                            )}

                            {item.status === "Half-Day" && (
                    
                                <span className="badge bg-warning text-dark">
                        
                                    Half-Day
                    
                                </span>

                            )}

                            {item.status === "Leave" && (
                    
                                <span className="badge bg-primary">
                        
                                    Leave
                    
                                </span>

                            )}

                        </td>
                
                        </tr>

                    ))

                )}

                </tbody>

                </table>
                </div>

                </div>
                </div>

                )}

        </DashboardLayout>

    );

};

export default Attendance;