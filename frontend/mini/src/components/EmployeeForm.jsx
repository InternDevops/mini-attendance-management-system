import { useState, useEffect } from "react";

const EmployeeForm = ({ initialData, onSubmit, buttonText }) => {

    const [formData, setFormData] = useState({
        employee_code: "",
        name: "",
        email: "",
        mobile_number: "",
        department: "",
        designation: "",
        status: "Active"
    });

    useEffect(() => {

        if (initialData) {
            setFormData(initialData);
        }

    }, [initialData]);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        onSubmit(formData);

    };

    return (

        <form onSubmit={handleSubmit}>

            <div className="row">

                <div className="col-md-6 mb-3">

                    <label>Employee Code</label>

                    <input
                        name="employee_code"
                        className="form-control"
                        value={formData.employee_code}
                        onChange={handleChange}
                        required
                    />

                </div>

                <div className="col-md-6 mb-3">

                    <label>Name</label>

                    <input
                        name="name"
                        className="form-control"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                </div>

                <div className="col-md-6 mb-3">

                    <label>Email</label>

                    <input
                        type="email"
                        name="email"
                        className="form-control"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                </div>

                <div className="col-md-6 mb-3">

                    <label>Mobile Number</label>

                    <input
                        name="mobile_number"
                        className="form-control"
                        value={formData.mobile_number}
                        onChange={handleChange}
                        required
                    />

                </div>

                <div className="col-md-6 mb-3">

                    <label>Department</label>

                    <input
                        name="department"
                        className="form-control"
                        value={formData.department}
                        onChange={handleChange}
                        required
                    />

                </div>

                <div className="col-md-6 mb-3">

                    <label>Designation</label>

                    <input
                        name="designation"
                        className="form-control"
                        value={formData.designation}
                        onChange={handleChange}
                        required
                    />

                </div>

                <div className="col-md-6 mb-3">

                    <label>Status</label>

                    <select
                        name="status"
                        className="form-select"
                        value={formData.status}
                        onChange={handleChange}
                    >

                        <option>Active</option>

                        <option>Inactive</option>

                    </select>

                </div>

            </div>

            <button className="btn btn-primary">

                {buttonText}

            </button>

        </form>

    );

};

export default EmployeeForm;