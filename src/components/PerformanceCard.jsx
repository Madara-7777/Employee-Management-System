import React from "react";
import "./PerformanceCard.css";

const PerformanceCard = ({
  employees,
  attendance,
}) => {

  const today = new Date().toISOString().split("T")[0];

  const present = employees.filter(

    (employee) =>

      attendance?.[`${today}-${employee.id}`] === "Present"

  ).length;

  const percentage =

    employees.length === 0

      ? 0

      : Math.round((present / employees.length) * 100);

  const circleStyle = {

    background: `conic-gradient(
      #2563eb ${percentage * 3.6}deg,
      #e5e7eb 0deg
    )`,

  };

  return (

    <div className="performance-card">

      <h3>Performance</h3>

      <div
        className="performance-circle"
        style={circleStyle}
      >

        <div className="performance-inner">

          <h2>{percentage}%</h2>

          <span>Attendance</span>

        </div>

      </div>

      <div className="performance-details">

        <div>

          <span>Present</span>

          <strong>{present}</strong>

        </div>

        <div>

          <span>Total</span>

          <strong>{employees.length}</strong>

        </div>

      </div>

    </div>

  );

};

export default PerformanceCard;