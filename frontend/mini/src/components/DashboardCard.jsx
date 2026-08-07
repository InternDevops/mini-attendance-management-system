import "./DashboardCard.css";

const DashboardCard = ({
    title,
    value,
    icon,
    color
}) => {

    return (

        <div
            className="dashboard-card"
            style={{
                borderLeft: `6px solid ${color}`
            }}
        >

            <div className="d-flex justify-content-between align-items-center">

                <div>

                    <h6>{title}</h6>

                    <h2>{value}</h2>

                </div>

                <div
                    style={{
                        fontSize: "42px",
                        color
                    }}
                >

                    {icon}

                </div>

            </div>

        </div>

    );

};

export default DashboardCard;