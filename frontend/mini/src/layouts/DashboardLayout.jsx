import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const DashboardLayout = ({ children }) => {

    return (

        <div>

            <Sidebar />

            <div
                style={{
                    marginLeft: "250px",
                    minHeight: "100vh",
                    background: "#F8FAFC"
                }}
            >

                <Navbar />

                <div className="container-fluid p-4">

                    {children}

                </div>

            </div>

        </div>

    );

};

export default DashboardLayout;