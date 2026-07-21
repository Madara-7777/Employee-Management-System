import React from "react";
import Card from "./Card";
import "./ReportSummary.css";

const ReportSummary = ({
  employees = [],
  attendance = {},
  leaveRequests = [],
  payrollData = [],
}) => {

  const today = new Date().toISOString().split("T")[0];

  const presentToday = employees.filter(

    (employee) =>

      attendance?.[`${today}-${employee.id}`] === "Present"

  ).length;

  const pendingLeaves = leaveRequests.filter(

    (leave) => leave.status === "Pending"

  ).length;

  const totalPayroll = payrollData.reduce(

    (total, employee) =>

      total + Number(employee.netSalary || 0),

    0

  );

  return (

    <div className="report-summary">

      <Card title="👥 Employees">

        <h2>{employees.length}</h2>

      </Card>

      <Card title="📅 Present Today">

        <h2>{presentToday}</h2>

      </Card>

      <Card title="📝 Pending Leaves">

        <h2>{pendingLeaves}</h2>

      </Card>

      <Card title="💰 Total Payroll">

        <h2>

          ₹{totalPayroll.toLocaleString()}

        </h2>

      </Card>

    </div>

  );

};

export default ReportSummary;