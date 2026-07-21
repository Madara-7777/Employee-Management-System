import React from "react";
import "./DashboardCards.css";

const DashboardCards = ({
  employees = [],
  attendance = {},
  leaveRequests = [],
  payroll = [],
}) => {

  const today = new Date().toISOString().split("T")[0];

  const presentToday = employees.filter(
    (employee) =>
      attendance?.[`${today}-${employee.id}`] === "Present"
  ).length;

  const pendingLeaves = leaveRequests.filter(
    (leave) => leave.status === "Pending"
  ).length;

  const totalPayroll = payroll.reduce(
    (total, employee) =>
      total + Number(employee.netSalary || 0),
    0
  );

  const cards = [

    {
      title: "Employees",
      icon: "👥",
      value: employees.length,
      color: "#2563EB",
    },

    {
      title: "Attendance Today",
      icon: "📅",
      value: presentToday,
      color: "#16A34A",
    },

    {
      title: "Pending Leave",
      icon: "📝",
      value: pendingLeaves,
      color: "#F59E0B",
    },

    {
      title: "Payroll",
      icon: "💰",
      value: `₹${totalPayroll.toLocaleString()}`,
      color: "#9333EA",
    },

  ];

  return (

    <div className="dashboard-cards">

      {cards.map((card, index) => (

        <div
          className="dashboard-card"
          key={index}
        >

          <div
            className="dashboard-card-icon"
            style={{
              backgroundColor: card.color,
            }}
          >

            {card.icon}

          </div>

          <div className="dashboard-card-content">

            <h4>{card.title}</h4>

            <h2>{card.value}</h2>

          </div>

        </div>

      ))}

    </div>

  );

};

export default DashboardCards;