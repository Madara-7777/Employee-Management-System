import React from "react";
import Button from "./Button";
import "./DashboardHeader.css";
import { useNavigate } from "react-router-dom";

const DashboardHeader = () => {
    const navigate = useNavigate();

  return (

    <div className="dashboard-header">

      <div>

        <h1>Employee Management Dashboard</h1>

        <p>
          Manage employees, attendance, leave,
          payroll and reports.
        </p>

      </div>

      <Button
  onClick={() => navigate("/employees")}
>
  + Add Employee
</Button>

    </div>

  );

};

export default DashboardHeader;
