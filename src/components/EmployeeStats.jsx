import React from "react";
import "./EmployeeStats.css";

const EmployeeStats = ({ employees }) => {

  const totalSalary = employees.reduce(
    (sum, emp) => sum + Number(emp.salary),
    0
  );

  const averageSalary =
    employees.length > 0
      ? Math.round(totalSalary / employees.length)
      : 0;

  const salaries = employees.map(emp => Number(emp.salary));

  const highestSalary =
    salaries.length > 0 ? Math.max(...salaries) : 0;

  const lowestSalary =
    salaries.length > 0 ? Math.min(...salaries) : 0;

  return (

    <div className="stats-grid">

      <div className="stat-card">
        <h4>Total Employees</h4>
        <h2>{employees.length}</h2>
      </div>

      <div className="stat-card">
        <h4>Total Salary</h4>
        <h2>₹{totalSalary}</h2>
      </div>

      <div className="stat-card">
        <h4>Average Salary</h4>
        <h2>₹{averageSalary}</h2>
      </div>

      <div className="stat-card">
        <h4>Highest Salary</h4>
        <h2>₹{highestSalary}</h2>
      </div>

      <div className="stat-card">
        <h4>Lowest Salary</h4>
        <h2>₹{lowestSalary}</h2>
      </div>

    </div>

  );

};

export default EmployeeStats;