import React from "react";
import "./TodayTasks.css";

const TodayTasks = ({
  employees,
  attendance,
  leaveRequests,
}) => {

  const today = new Date().toISOString().split("T")[0];

  const absentToday = employees.filter(

    (employee) =>

      attendance?.[`${today}-${employee.id}`] === "Absent"

  ).length;

  const leaveToday = leaveRequests.filter(

    (leave) =>

      leave.status === "Approved" &&

      leave.fromDate <= today &&

      leave.toDate >= today

  ).length;

  const pendingLeave = leaveRequests.filter(

    (leave) => leave.status === "Pending"

  ).length;

  return (

    <div className="today-tasks">

      <h3>Today's Tasks</h3>

      <div className="task-item">

        <span>🏖 Employees On Leave</span>

        <strong>{leaveToday}</strong>

      </div>

      <div className="task-item">

        <span>❌ Employees Absent</span>

        <strong>{absentToday}</strong>

      </div>

      <div className="task-item">

        <span>📝 Pending Leave Requests</span>

        <strong>{pendingLeave}</strong>

      </div>

      <div className="task-item">

        <span>✅ Attendance Completed</span>

        <strong>

          {employees.length - absentToday}

        </strong>

      </div>

    </div>

  );

};

export default TodayTasks;
